const express = require('express');
const router = express.Router();

const authRoutes = require('./auth.routes');
const platformRoutes = require('./platform.routes');

router.use('/auth', authRoutes);
router.use('/', platformRoutes);

// Phase 3+: users, profiles, skills, companies, jobs, applications,
// saved-jobs, posts, comments, connections, conversations, messages,
// notifications, subscriptions, payments, admin — added in later phases.

router.get('/health', (req, res) => res.json({ success: true, message: 'CareerSetu API is running' }));

module.exports = router;
