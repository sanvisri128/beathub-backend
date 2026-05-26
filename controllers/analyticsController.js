exports.topArtists = (req, res) => {
  res.json({
    success: true,
    data: [
      { _id: "Taylor Swift", totalSongs: 15 },
      { _id: "Drake", totalSongs: 12 }
    ]
  });
};

exports.mostActiveUsers = (req, res) => {
  res.json({
    success: true,
    data: [
      { _id: "User1", activity: 100 },
      { _id: "User2", activity: 80 }
    ]
  });
};