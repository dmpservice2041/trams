const organizationService = require('../services/organization.service');
const logger = require('../logger/logger');

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function createOrganization(req, res) {
    try {
        const data = req.body;

        if (!data.organization_name || !data.hq_location || !data.focus || !data.locations_serves_in) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const org = await organizationService.createOrganization(data);
        return res.status(201).json(org);
    } catch (err) {
        logger.error('createOrganization failed', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
}

async function getAllOrganizations(req, res) {
    try {
        const orgs = await organizationService.getAllOrganizations();
        return res.status(200).json(orgs);
    } catch (err) {
        logger.error('getAllOrganizations failed', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
}

async function getOrganizationById(req, res) {
    try {
        const { id } = req.params;

        if (!UUID_REGEX.test(id)) {
            return res.status(400).json({ error: 'Invalid ID format' });
        }

        const org = await organizationService.getOrganizationById(id);
        if (!org) return res.status(404).json({ error: 'Not found' });

        return res.status(200).json(org);
    } catch (err) {
        logger.error('getOrganizationById failed', err);
        return res.status(500).json({ error: 'Internal server error' });
    }
}

module.exports = { createOrganization, getAllOrganizations, getOrganizationById };
