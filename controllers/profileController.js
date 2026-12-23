const Profile = require("../models/profileModel");

// GET all profiles
const getProfiles = (req, res) => {
    res.status(200).json(Profile.getAllProfiles());
};

// GET profile by ID
const getProfile = (req, res) => {
    const profile = Profile.getProfileById(req.params.id);

    if (!profile) {
        return res.status(404).json({
            message: "Profile not found"
        });
    }

    res.status(200).json(profile);
};

// POST create profile
const createProfile = (req, res) => {
    const newProfile = Profile.createProfile(req.body);

    res.status(201).json({
        message: "Profile created successfully",
        profile: newProfile
    });
};

// PUT update profile
const updateProfile = (req, res) => {
    const updatedProfile = Profile.updateProfile(
        req.params.id,
        req.body
    );

    if (!updatedProfile) {
        return res.status(404).json({
            message: "Profile not found"
        });
    }

    res.status(200).json({
        message: "Profile updated successfully",
        profile: updatedProfile
    });
};

// DELETE profile
const deleteProfile = (req, res) => {
    const deletedProfile = Profile.deleteProfile(req.params.id);

    if (!deletedProfile) {
        return res.status(404).json({
            message: "Profile not found"
        });
    }

    res.status(200).json({
        message: "Profile deleted successfully",
        profile: deletedProfile
    });
};

module.exports = {
    getProfiles,
    getProfile,
    createProfile,
    updateProfile,
    deleteProfile
};
