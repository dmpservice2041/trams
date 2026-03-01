const { Pool } = require('pg');
const logger = require('../logger/logger');
require('dotenv').config();

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

pool.on('error', (err) => {
    logger.error('Idle db client error', err);
});

async function connect() {
    try {
        const client = await pool.connect();
        logger.info('PostgreSQL connected');
        client.release();
    } catch (err) {
        logger.error('PostgreSQL connection failed, retrying in 5s...', err);
        setTimeout(connect, 5000);
    }
}

connect();

module.exports = {
    pool,
    query: (text, params) => pool.query(text, params),
};
