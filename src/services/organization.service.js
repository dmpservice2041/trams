const { v4: uuidv4 } = require('uuid');
const db = require('../config/db');
const logger = require('../logger/logger');

async function createOrganization(data) {
    const {
        organization_name,
        hq_location,
        hq_lat = null,
        hq_long = null,
        focus,
        locations_serves_in
    } = data;

    const id = uuidv4();

    const result = await db.query(
        `INSERT INTO organization (id, organization_name, hq_location, hq_lat, hq_long, focus, locations_serves_in)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         RETURNING *`,
        [id, organization_name, hq_location, hq_lat, hq_long, focus, locations_serves_in]
    );

    logger.info(`Created org ${id}`);
    return result.rows[0];
}

async function getAllOrganizations() {
    const result = await db.query('SELECT * FROM organization ORDER BY created_at DESC');
    return result.rows;
}

async function getOrganizationById(id) {
    const result = await db.query('SELECT * FROM organization WHERE id = $1', [id]);
    return result.rows[0] || null;
}

module.exports = { createOrganization, getAllOrganizations, getOrganizationById };
