const validateProfile = (req, res, next) => {
    const { name, email, title, biography } = req.body;

    // Check required fields
    if (!name || !email || !title || !biography) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    // Check email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        return res.status(400).json({
            message: "Invalid email format"
        });
    }

    // Continue to controller
    next();
};

module.exports = validateProfile;
