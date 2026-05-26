const express = require("express");
const router = express.Router();

const authenticate = require('../middleware/authenticate'); // OR your auth file
const authorize = require('../middleware/authorize');

const analyticsController = require("../controllers/analyticsController");

// Admin-only routes
router.get(
  "/top-artists",
  authenticate,
  authorize("admin"),
  analyticsController.topArtists
);

router.get(
  "/most-active-users",
  authenticate,
  authorize("admin"),
  analyticsController.mostActiveUsers
);

module.exports = router;