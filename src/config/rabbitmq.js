const amqp = require('amqplib');
const logger = require('../logger/logger');
require('dotenv').config();

let channel = null;

async function connect() {
    try {
        const conn = await amqp.connect(process.env.RABBITMQ_URL || 'amqp://localhost');

        conn.on('error', (err) => {
            logger.error('RabbitMQ error', err);
        });

        conn.on('close', () => {
            logger.warn('RabbitMQ closed, reconnecting in 5s...');
            setTimeout(connect, 5000);
        });

        channel = await conn.createChannel();
        logger.info('RabbitMQ connected');
    } catch (err) {
        logger.error('RabbitMQ failed to connect, retrying in 5s...', err);
        setTimeout(connect, 5000);
    }
}

connect();

module.exports = {
    getChannel: () => channel,
};
