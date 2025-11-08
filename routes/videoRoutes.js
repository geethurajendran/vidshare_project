const express = require('express');
const multer = require('multer');
const path = require('path');
const { uploadVideo, getVideos, streamVideo } = require('../controllers/videoController');

const router = express.Router();

const storage = multer.diskStorage({
  destination: './uploads/videos/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

router.post('/upload', upload.single('video'), uploadVideo);
router.get('/', getVideos);
router.get('/stream/:filename', streamVideo);

module.exports = router;
