const express = require("express");
const app = express();

const profileRoutes = require("./routes/profileRoutes");

// Middleware for JSON parsing
app.use(express.json());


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

    // Handle invalid JSON
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            message: "Invalid JSON format"
        });
    }

    // Handle other server errors
    res.status(500).json({
        message: "Internal Server Error"
    });
});


// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
