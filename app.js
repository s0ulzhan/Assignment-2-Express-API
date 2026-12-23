const express = require("express");
const app = express();

const profileRoutes = require("./routes/profileRoutes");

// Middleware for JSON parsing
app.use(express.json());

// Temporary route to test 500 error
app.get("/test-error", (req, res, next) => {
    next(new Error("Test server error"));
});


// Main routes
app.use("/api/profiles", profileRoutes);

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Centralized error handling
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({
        message: "Internal Server Error"
    });
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
