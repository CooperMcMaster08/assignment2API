
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;
const INSTRUCTOR_PASSWORD = process.env.INSTRUCTOR_PASSWORD;

// Allow the server to receive JSON
app.use(express.json());

app.get("/health", (req, res) => {
    res.status(200).type("text/plain").send("ok");
});

// POST endpoint
app.post("/instructor", (req, res) => {

    const { instructor, password } = req.body || {};
    const normalizedInstructor =
        typeof instructor === "string" ? instructor.trim() : "";

    // Check the submitted information
    if (
        normalizedInstructor === "Will" &&
        typeof password === "string" &&
        INSTRUCTOR_PASSWORD &&
        password === INSTRUCTOR_PASSWORD
    ) {

        // Respond with your exact full name
        res.status(200).type("text/plain").send("Cooper McMaster");

    } else {

        // Incorrect information
        res.status(401).send("Incorrect instructor or password");

    }

});

// Start the server
if (!INSTRUCTOR_PASSWORD) {
    console.error("INSTRUCTOR_PASSWORD environment variable is required");
    process.exit(1);
}

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
