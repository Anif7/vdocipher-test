# Shaka Player DRM Origin Header Test App

This is a minimal local test application built with **Shaka Player** and **Express.js** to investigate whether the `Origin` header of a DRM license request can be spoofed or modified from browser-based JavaScript.

## Setup & Running the Application

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed.

### 2. Install Dependencies
In the root directory, run:
```bash
npm install
```

### 3. Start the Server
Start the Express server locally:
```bash
npm start
```
The server will start and listen strictly on local loopback:
```
Test application running at http://127.0.0.1:3000
```
*(Listening on `127.0.0.1` ensurescompliance with standard secure development practices).*

### 4. Run the Tests in Chrome
1. Open Google Chrome.
2. Press `F12` (or right-click -> Inspect) to open **DevTools**, and switch to the **Network** tab.
3. In the filter box of the Network tab, type `license` (or look for requests of type `xhr` / `fetch`).
4. Navigate to `http://127.0.0.1:3000` in Chrome.
5. Enter your DRM/VdoCipher parameters:
   - **Manifest URL** (DASH `.mpd` stream)
   - **License URL** (VdoCipher DRM license endpoint)
   - **Asset ID** & **Access Token** (if required by your configuration)
6. Select one of the **Test Cases**:
   - **Case 1 (Normal Flow):** Letting the browser control the `Origin` header.
   - **Case 2 (Spoof Whitelisted):** Attempt to set `Origin: https://example.com` in Shaka Player's request filter.
   - **Case 3 (Spoof Non-Whitelisted):** Attempt to set `Origin: https://test.com` in Shaka Player's request filter.
   - **Case 4 (Remove Origin):** Attempt to delete the `Origin` header programmatically.
7. Click **Run Test & Play**.
8. Inspect the outgoing license request in the DevTools Network panel.

---

## Technical Analysis & Conclusion

### 1. Can JavaScript/Shaka Player modify the browser-controlled `Origin` header?
**No.** Programmatic modification of the `Origin` header from client-side JavaScript is impossible.

### 2. What Origin does Chrome actually send?
Chrome always sends the origin of the hosting document page. Since the test application runs locally, Chrome will always force:
`Origin: http://127.0.0.1:3000`
(or `http://localhost:3000` depending on the address you typed).

Any custom values configured in Shaka Player's `request.headers['Origin']` are stripped or overridden by the browser's networking stack prior to request dispatch.

### 3. Can a custom Shaka Player running on localhost spoof `https://example.com`?
**No.** A custom Shaka Player running on localhost cannot bypass VdoCipher's domain restriction check. Because Chrome enforces the true origin, VdoCipher will receive `Origin: http://127.0.0.1:3000` and respond with `403 Domain not allowed`, causing license retrieval to fail.

### 4. Why does the browser prevent it?
This restriction is mandated by the W3C and WHATWG **Fetch Specification**. 

`Origin` and `Referer` are classified as **Forbidden Header Names**. A forbidden header name is any HTTP header name that cannot be modified programmatically by client-side APIs (such as `fetch` or `XMLHttpRequest`). 

The specification states:
> *These header names are controlled exclusively by the user agent to ensure security properties (such as preventing cross-site scripting/request forgery attacks and maintaining origin integrity) cannot be undermined by malicious page scripts.*

For DRM playback, Encrypted Media Extensions (EME) pass license challenge payloads to the browser's Content Decryption Module (CDM). The CDM dispatches requests via the browser's network layer. Because this process is triggered from web page script scope (or wrapped by the player's network engine), the browser user agent subjects it to the standard Fetch/CORS request constraints, forcing the hosting origin.
