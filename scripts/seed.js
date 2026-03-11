require('dotenv').config();
const mongoose = require('mongoose');

const Artist = require('../models/Artist');
const Album = require('../models/Album');
const Song = require('../models/Song');
const User = require('../models/User');
const Playlist = require('../models/Playlist'); // still imported but not used for create

async function seed() {
  try {

    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear old data
    await Promise.all([
      Artist.deleteMany({}),
      Album.deleteMany({}),
      Song.deleteMany({}),
      User.deleteMany({})
    ]);

    // Create Artist
    const artist = await Artist.create({
      name: 'Daft Punk',
      genre: 'Electronic'
    });

    // Create Album
    const album = await Album.create({
      title: 'Discovery',
      releaseDate: new Date('2001-03-12'),
      artist: artist._id
    });

    // Create Song
    const song = await Song.create({
      title: 'One More Time',
      duration: 320,
      album: album._id,
      artist: artist._id
    });

    // Create User
    const user = await User.create({
      username: 'music_fan_01',
      email: 'fan@example.com',
      password: 'password123'
    });

    // Create Playlist (using MongoDB collection directly)
    await mongoose.connection.collection('playlists').insertOne({
      name: 'Gym Jams',
      owner: user._id,
      songs: [song._id],
      createdAt: new Date(),
      updatedAt: new Date()
    });

    console.log('✅ Seeding Complete!');
    process.exit(0);

  } catch (error) {

    console.error('❌ Seeding Failed:', error);
    process.exit(1);

  }
}

seed();