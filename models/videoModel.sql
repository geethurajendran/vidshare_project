CREATE DATABASE vidshare_db;

USE vidshare_db;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  password VARCHAR(255)
);

CREATE TABLE videos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  title VARCHAR(255),
  description TEXT,
  video_path VARCHAR(255),
  upload_date DATETIME,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
