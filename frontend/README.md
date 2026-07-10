# 🎵 TuneFlow - Modern Music Player

A modern full-stack music player built using the MERN stack. TuneFlow allows users to upload, manage, and play their favorite songs with an elegant user interface, album artwork support, favorites management, recently played history, and seamless audio playback.

---

## 📌 Features

- 🎵 Upload MP3 songs
- 🖼 Automatic Album Cover Extraction (Embedded Artwork)
- ▶️ Play / Pause Music
- ⏮ Previous Song
- ⏭ Next Song
- 🔀 Shuffle Playback
- 🔁 Repeat Mode
- ❤️ Add / Remove Favorites
- 🕒 Recently Played History
- 🔍 Real-time Song Search
- 🗑 Delete Songs
- 📊 Music Library Statistics
- 🎧 Now Playing Screen
- 🔊 Volume Control
- 📱 Responsive Modern UI
- 💾 MongoDB Cloud Storage

---

# 🖼 Screenshots

> Add your screenshots here

- Home
- Library
- Now Playing
- Settings
- Favorites

---

# 🛠 Tech Stack

## Frontend

- React.js
- Tailwind CSS
- Axios
- HTML5 Audio API
- Lucide React Icons

---

## Backend

- Node.js
- Express.js
- Multer
- Sharp
- music-metadata

---

## Database

- MongoDB Atlas
- Mongoose

---

# 📂 Project Structure

```
TuneFlow/
│
├── client/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   │      ├── songs/
│   │      └── covers/
│   │
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/TuneFlow.git
```

```
cd TuneFlow
```

---

## Install Frontend

```bash
cd client
npm install
```

---

## Install Backend

```bash
cd server
npm install
```

---

# Environment Variables

Create a `.env` file inside the **server** folder.

```env
PORT=5050

MONGO_URI=your_mongodb_connection_string
```

---

# Run Backend

```bash
cd server
npm run dev
```

---

# Run Frontend

```bash
cd client
npm run dev
```

---

Frontend

```
http://localhost:5173
```

Backend

```
http://localhost:5050
```

---

# 📊 Application Workflow

```
                USER
                  │
                  ▼
            React Frontend
                  │
                  ▼
             Axios Request
                  │
                  ▼
            Express Server
                  │
                  ▼
            Express Router
                  │
                  ▼
            Song Controller
                  │
                  ▼
          Multer Middleware
       (Upload & Cover Extraction)
                  │
                  ▼
              MongoDB Atlas
                  │
                  ▼
            JSON Response
                  │
                  ▼
          React State Updated
                  │
                  ▼
      UI & Audio Player Updated
```

---

# 🎵 Song Upload Workflow

```
User
   │
   ▼
Select MP3
   │
   ▼
React File Upload
   │
   ▼
Axios POST Request
   │
   ▼
Express API
   │
   ▼
Multer Upload
   │
   ▼
Extract Album Artwork
   │
   ▼
Store Song Metadata
   │
   ▼
MongoDB Atlas
   │
   ▼
Return JSON
   │
   ▼
Library Updated
```

---

# ▶ Music Playback Workflow

```
User Clicks Song
        │
        ▼
Current Song Updated
        │
        ▼
Audio URL Generated
        │
        ▼
HTML5 Audio Player
        │
        ▼
Play Song
        │
        ▼
Update Player Controls
```

---

# 📁 Database Schema

## Song

| Field | Type |
|---------|------|
| title | String |
| artist | String |
| album | String |
| duration | Number |
| fileName | String |
| filePath | String |
| coverPath | String |
| fileSize | Number |

---

# 📡 API Endpoints

## Get Songs

```
GET /api/songs
```

---

## Upload Song

```
POST /api/songs/upload
```

---

## Delete Song

```
DELETE /api/songs/:id
```

---

# 🎯 Future Improvements

- Playlist Support
- User Authentication
- Music Streaming
- Lyrics Integration
- Equalizer
- Dark / Light Theme
- Drag & Drop Upload
- Online Music Search
- Recently Added Filter
- Mobile Application

---

# 👨‍💻 Author

**Darshan S**

BE Computer Science and Engineering

Dr. NGP Institute of Technology

---

# ⭐ Support

If you like this project,

Please ⭐ Star the repository.

---