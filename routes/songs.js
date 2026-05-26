const express = require('express');
const router = express.Router();

const { getSongsCursor, addSong } = require('../controllers/song');

router.get('/songs', getSongsCursor);
router.post('/songs', addSong);

module.exports = router;