module.exports = [
  {
    $group: {
      _id: "$user",
      playlistCount: { $sum: 1 }
    }
  },
  {
    $sort: { playlistCount: -1 }
  },
  {
    $limit: 5
  }
];