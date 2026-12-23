const express = require("express");
const router = express.Router();

const profileController = require("../controllers/profileController");
const validateProfile = require("../middleware/validateProfile");

// GET all profiles
router.get("/", profileController.getProfiles);

// GET profile by ID
router.get("/:id", profileController.getProfile);

// POST create profile
router.post("/", validateProfile, profileController.createProfile);

// PUT update profile
router.put("/:id", validateProfile, profileController.updateProfile);

// DELETE profile
router.delete("/:id", profileController.deleteProfile);

module.exports = router;
