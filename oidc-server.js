const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 3003;

const server = http.createServer((req, res) => {
    // Enable CORS for local dev flexiblity
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    // Log all requests
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);

    if (req.method === 'GET' && (req.url === '/' || req.url === '/index.html' || req.url === '/oidc-generator.html')) {
        // Serve the HTML file
        fs.readFile(path.join(__dirname, 'oidc-generator.html'), (err, content) => {
            if (err) {
                res.writeHead(500);
                res.end('Error loading oidc-generator.html');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(content);
            }
        });
    } else if (req.method === 'POST' && req.url === '/api/proxy-token') {
        // Handle Token Exchange Proxy
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            try {
                const requestData = JSON.parse(body);
                const tokenEndpoint = requestData.url;
                const formData = requestData.body;

                console.log(`Proxying request to: ${tokenEndpoint}`);

                // Prepare the body for the upstream request
                const postData = new URLSearchParams(formData).toString();
                const targetUrl = new URL(tokenEndpoint);

                const options = {
                    hostname: targetUrl.hostname,
                    port: 443,
                    path: targetUrl.pathname + targetUrl.search,
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                        'Content-Length': Buffer.byteLength(postData)
                    }
                };

                const proxyReq = https.request(options, (proxyRes) => {
                    let responseBody = '';
                    proxyRes.on('data', chunk => responseBody += chunk);
                    proxyRes.on('end', () => {
                        res.writeHead(proxyRes.statusCode, proxyRes.headers);
                        res.end(responseBody);
                    });
                });

                proxyReq.on('error', (e) => {
                    console.error(`Problem with request: ${e.message}`);
                    res.writeHead(500, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ error: e.message }));
                });

                // Write data to request body
                proxyReq.write(postData);
                proxyReq.end();

            } catch (error) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Invalid JSON body' }));
            }
        });
    } else {
        res.writeHead(404);
        res.end('Not Found');
    }
});

server.on('error', (e) => {
    if (e.code === 'EADDRINUSE') {
        console.error(`ERROR: Port ${PORT} is already in use!`);
        console.error('Please stop other processes using this port or modify the PORT variable in oidc-server.js');
    } else {
        console.error('Server error:', e);
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
    console.log('Use this to bypass CORS issues with Entra ID.');
});

// Prevent process from exiting on unhandled errors
process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
});
