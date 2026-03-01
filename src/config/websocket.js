const WebSocket = require('ws');
const logger = require('../logger/logger');

let wss = null;
const clients = new Set();

function initWebSocket(server) {
    wss = new WebSocket.Server({ server });

    wss.on('connection', (ws) => {
        clients.add(ws);
        logger.info('WS client connected');

        ws.on('close', () => {
            clients.delete(ws);
            logger.info('WS client disconnected');
        });

        ws.on('error', (err) => {
            logger.error('WS error', err);
        });
    });

    logger.info('WebSocket server ready');
}

function broadcast(message) {
    if (!wss) return;
    const data = typeof message === 'string' ? message : JSON.stringify(message);
    for (const client of clients) {
        if (client.readyState === WebSocket.OPEN) {
            client.send(data);
        }
    }
}

module.exports = { initWebSocket, broadcast };
