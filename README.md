# BeatHub Backend

## Overview

BeatHub Backend is a Node.js project that models the core database structure of a music streaming platform. It uses MongoDB with Mongoose to define relationships between Artists, Albums, Songs, Users, and Playlists.

The project also includes a seed script that populates the database with sample data to demonstrate how the models are connected.

---

## Technologies Used

- Node.js
- MongoDB
- Mongoose
- dotenv

---

## Project Structure

```
beathub-backend
│
├── models
│   ├── Artist.js
│   ├── Album.js
│   ├── Song.js
│   ├── User.js
│   └── Playlist.js
│
├── scripts
│   └── seed.js
│
├── docs
│   └── DESIGN.md
│
├── package.json
├── .env
└── README.md
```

---

## Setup Instructions

### 1. Clone the Repository

```
git clone https://github.com/YOUR_USERNAME/beathub-backend.git
```

### 2. Go to the Project Folder

```
cd beathub-backend
```

### 3. Install Dependencies

```
npm install
```

### 4. Create a `.env` File

Inside the root folder create a `.env` file and add your MongoDB connection string.

Example:

```
MONGO_URI=your_mongodb_connection_string
```

---

## Running the Seed Script

To populate the database with sample data, run the following command:

```
node scripts/seed.js
```

This will create sample documents including:

- One Artist
- One Album linked to the Artist
- One Song linked to the Album and Artist
- One User
- One Playlist containing the Song

---

## Author

Sanvisripuli
kalvium squad 128
Btech cse wip


## live demo link 
https://beathub-backend-1-z7p1.onrender.com

- JWT Authentication
- Role Based Access Control (RBAC)
- Pagination
- Rate Limiting
- Docker Containerization
- MongoDB Atlas
- Cloud Deployment (Render)
Deployment verified on Render.