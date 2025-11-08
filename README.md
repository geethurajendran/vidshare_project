# 🎥 VidShare - Node.js + MySQL Video Upload App

A simple backend project built with **Node.js**, **Express**, and **MySQL** to upload, store, and stream videos.

## 🚀 Features
- Upload video files (using Multer)
- Store metadata in MySQL
- Retrieve and stream uploaded videos
- Simple RESTful API

## 🧰 Tech Stack
Node.js | Express.js | MySQL | Multer | JWT (optional)

## 📦 Installation
```bash
git clone https://github.com/yourusername/vidshare.git
cd vidshare
npm install
```

## ⚙️ Setup
1. Create a MySQL database using `models/videoModel.sql`
2. Configure your `.env` file with DB credentials
3. Start the server:
   ```bash
   npm run dev
   ```

## 📡 API Endpoints
| Method | Endpoint | Description |
|--------|-----------|-------------|
| POST | `/api/videos/upload` | Upload a new video |
| GET | `/api/videos` | Get all uploaded videos |
| GET | `/api/videos/stream/:filename` | Stream a specific video |

---

💡 **Showcase this project on LinkedIn**:
> “Just completed building VidShare – a Node.js + MySQL backend that handles video uploads, storage, and streaming! 🚀 Built using Express, Multer, and MySQL to demonstrate backend file management skills.” 
