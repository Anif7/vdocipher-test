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

  // Read proxy origin from header or default to https://example.com
  const spoofOrigin = req.headers['x-proxy-origin'] || 'https://example.com';
  console.log(`[Proxy] Routing DRM request. Spoofing Origin as: ${spoofOrigin}`);

  const options = {
    hostname: 'license.vdocipher.com',
    port: 443,
    path: '/auth4',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(data),
      'vdo-sdk': 'VdoWeb/2.6.16',
      'Origin': spoofOrigin,
      'Referer': 'https://player.vdocipher.com/',
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:153.0) Gecko/20100101 Firefox/153.0'
    }
  };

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
