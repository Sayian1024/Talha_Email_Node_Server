// src/routes/emailRoutes.js
const express = require('express');
const router = express.Router();
const { sendEmail } = require('../controllers/emailControllers');

router.post('/send', sendEmail);

module.exports = router;
