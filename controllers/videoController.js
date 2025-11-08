const db = require('../config/db');
const path = require('path');

exports.uploadVideo = (req, res) => {
  const { title, description, user_id } = req.body;
  const video_path = req.file ? req.file.path : null;

  if (!video_path) return res.status(400).json({ message: "No video uploaded" });

  const sql = `INSERT INTO videos (user_id, title, description, video_path, upload_date)
               VALUES (?, ?, ?, ?, NOW())`;
  db.query(sql, [user_id, title, description, video_path], (err, result) => {
    if (err) return res.status(500).json({ message: "Database error", error: err });
    res.status(201).json({ message: "Video uploaded successfully", videoId: result.insertId });
  });
};

exports.getVideos = (req, res) => {
  const sql = 'SELECT * FROM videos ORDER BY upload_date DESC';
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Error fetching videos", error: err });
    res.status(200).json(results);
  });
};

exports.streamVideo = (req, res) => {
  const videoPath = path.join(__dirname, '../uploads/videos', req.params.filename);
  res.sendFile(videoPath);
};
