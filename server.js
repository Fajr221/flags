// Import required modules
const express = require("express");
const path = require("path");

// Create express app
const app = express();
const PORT = 3000;

// Serve static files from "public" folder
app.use(express.static(path.join(__dirname, "public")));

// ================= ROUTES =================

// Student page (home page)
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "student.html"));
});

// Teacher page
app.get("/teacher", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "teacher.html"));
});

// 404 page (optional but good practice)
app.use((req, res) => {
    res.status(404).send("<h1>404 - Page Not Found</h1>");
});

// ================= START SERVER =================

app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
});
