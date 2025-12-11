const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { postScore, getLeaderboard } = require('../controllers/scoreController');

router.get('/', getLeaderboard);
router.post('/', auth, postScore);

module.exports = router;
