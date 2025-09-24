import { createServer } from 'node:http';
import { readFile } from 'node:fs';
import { extname } from 'node:path';
import { existsSync } from 'node:fs';

const server = createServer((req, res) => {
    const url = req.url;

    // Serve HTML
    if (url === '/') {
        readFile('index.html', (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Internal Server Error');
                return;
            }

            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
        });

        // Serve CSS
    } else if (url === '/style.css') {
        readFile('style.css', (err, data) => {
            if (err) {
                res.writeHead(404, { 'Content-Type': 'text/plain' });
                res.end('Stylesheet Not Found');
                return;
            }

            res.writeHead(200, { 'Content-Type': 'text/css' });
            res.end(data);
        });

        // Serve JS
    } else if (url === '/index.js') {
        readFile('index.js', (err, data) => {
            if (err) {
                res.writeHead(404, { 'Content-Type': 'text/plain' });
                res.end('JS Index Not Found');
                return;
            }

            res.writeHead(200, { 'Content-Type': 'application/javascript' });
            res.end(data);
        });

        // ✅ Serve static files in /assets
    } else if (url.startsWith('/assets/')) {
        const path = `.${url}`;
        if (!existsSync(path)) {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('Asset Not Found');
            return;
        }

        // Basic MIME type map
        const ext = extname(path).toLowerCase();
        const mimeTypes = {
            '.png': 'image/png',
            '.jpg': 'image/jpeg',
            '.jpeg': 'image/jpeg',
            '.svg': 'image/svg+xml',
            '.gif': 'image/gif',
            '.ttf': 'font/ttf',
            '.woff': 'font/woff',
            '.woff2': 'font/woff2',
        };

        const contentType = mimeTypes[ext] || 'application/octet-stream';

        readFile(path, (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Error loading file');
                return;
            }

            res.writeHead(200, { 'Content-Type': contentType });
            res.end(data);
        });

        // Fallback 404
    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not Found');
    }
});

server.listen(3000, '0.0.0.0', () => {
    console.log('Listening on http://0.0.0.0:3000');
});
