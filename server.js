const express = require('express');
const path = require('path');
const https = require('https');
const app = express();
const PORT = 3000;
const HOST = '127.0.0.1'; // MUST listen on localhost/127.0.0.1 for security

// Serve static assets from public/ directory
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json({ limit: '5mb' }));

app.post('/api/license-proxy', (req, res) => {
  const payload = req.body;
  const data = JSON.stringify(payload);

  // Always send https://example.com as the Origin to VdoCipher.
  // We intentionally IGNORE any forwarded header so the local origin
  // (http://127.0.0.1:3000) can never leak through to the license server.
  const spoofOrigin = 'https://example.com';
  console.log(`[Proxy] Routing DRM request. Sending Origin to VdoCipher as: ${spoofOrigin}`);

  const options = {
    hostname: 'license.vdocipher.com',
    port: 443,
    path: '/auth4',
    method: 'POST',
    // Header set matches a real VdoCipher player license request captured from the browser.
    // Origin is spoofed here (server-side) because browsers block JS from setting it.
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:153.0) Gecko/20100101 Firefox/153.0',
      'Accept': '*/*',
      'Accept-Language': 'en-US,en;q=0.9',
      'Accept-Encoding': 'gzip, deflate, br, zstd',
      'Referer': 'https://player.vdocipher.com/',
      'cmcd-object': 'ot=k',
      'cmcd-request': 'mtp=1000,su',
      'cmcd-session': 'cid="66efe3b57d6f4542b9114a99e76e6886",sf=d,sid="e8a3989f7b374ba290a4d426bd382939"',
      'Content-Type': 'application/json',
      'vdo-sdk': 'VdoWeb/2.6.16',
      'Origin': spoofOrigin,
      'Content-Length': Buffer.byteLength(data),
      'Pragma': 'no-cache',
      'Cache-Control': 'no-cache'
    }
  };

  console.log('[Proxy] Outgoing headers to license.vdocipher.com:');
  console.log(JSON.stringify(options.headers, null, 2));

  const proxyReq = https.request(options, (proxyRes) => {
    let responseData = '';
    res.status(proxyRes.statusCode);

    if (proxyRes.headers['content-type']) {
      res.setHeader('content-type', proxyRes.headers['content-type']);
    }

    proxyRes.on('data', (chunk) => {
      responseData += chunk;
    });

    proxyRes.on('end', () => {
      res.send(responseData);
    });
  });

  proxyReq.on('error', (e) => {
    console.error(`[Proxy Error] ${e.message}`);
    res.status(500).json({ error: e.message });
  });

  proxyReq.write(data);
  proxyReq.end();
});

app.listen(PORT, HOST, () => {
  console.log(`Test application running at http://${HOST}:${PORT}`);
});
