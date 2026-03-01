require('dotenv').config();
const http = require('http');
const app = require('./app');
const logger = require('./logger/logger');
const ws = require('./config/websocket');

require('./config/db');
require('./config/rabbitmq');

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);

ws.initWebSocket(server);

server.listen(PORT, () => {
    logger.info(`Server running on port ${PORT}`);
});
