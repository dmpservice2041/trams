const express = require('express');
const router = express.Router();
const organizationController = require('../controllers/organization.controller');
const healthController = require('../controllers/health.controller');

// Health endpoint
router.get('/health', healthController.getHealthStatus);

// Organization endpoints
router.post('/organization', organizationController.createOrganization);
router.get('/organization', organizationController.getAllOrganizations);
router.get('/organization/:id', organizationController.getOrganizationById);

module.exports = router;
