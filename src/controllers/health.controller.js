const db = require('../config/db');
const rabbitmq = require('../config/rabbitmq');
const logger = require('../logger/logger');

async function getHealthStatus(req, res) {
    const health = {
        status: 'OK',
        postgres: 'disconnected',
        rabbitmq: 'disconnected',
        websocket: 'running'
    };

    try {
        await db.query('SELECT 1');
        health.postgres = 'connected';
    } catch (err) {
        logger.error('Health: postgres check failed', err);
        health.status = 'ERROR';
    }

    try {
        const channel = rabbitmq.getChannel();
        if (channel) {
            health.rabbitmq = 'connected';
        } else {
            health.status = 'ERROR';
        }
    } catch (err) {
        logger.error('Health: rabbitmq check failed', err);
        health.status = 'ERROR';
    }

    res.status(health.status === 'OK' ? 200 : 503).json(health);
}

module.exports = { getHealthStatus };
