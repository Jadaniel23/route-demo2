// ==========================================
// Subtask 2.1: Basic Server Setup
// ==========================================
const express = require('express');
const app = express();
const PORT = 3000;

// ==========================================
// Step 4: Middleware (The "Middle Man")
// Subtask 4.1: Logger Middleware
// Note: This is placed BEFORE the routes so it runs on every single request.
// ==========================================
app.use((req, res, next) => {
    console.log(`📝 Log: [${req.method}] request made to URL: ${req.url}`);
    next(); // This is crucial! It tells Express to move on to the next route.
});

// ==========================================
// Step 2: Basic Routes
// ==========================================

// Subtask 2.2: The "Hello World" Route
app.get('/', (req, res) => {
    res.send("Welcome to Route Handling!");
});

// Subtask 2.3: The "About" Route
app.get('/about', (req, res) => {
    res.send("<h1>About Us</h1>");
});

// ==========================================
// Step 3: Dynamic Routing
// ==========================================

// Subtask 3.1: Route Parameters (:id)
// The colon (:) tells Express that 'id' is a dynamic placeholder.
app.get('/products/:id', (req, res) => {
    const productId = req.params.id;
    res.send(`Viewing Product ID: ${productId}`);
});

// Subtask 3.2: Query Strings (Search)
// This catches URLs like /search?q=laptop
app.get('/search', (req, res) => {
    const searchTerm = req.query.q;
    
    // Quick safety check in case someone goes to /search without a '?q='
    if (!searchTerm) {
        return res.send("Please provide a search term (e.g., /search?q=something)");
    }
    
    res.send(`Searching for: ${searchTerm}`);
});

// ==========================================
// Step 5: Handling 404 (Not Found)
// Subtask 5.1: Catch-All Route
// Note: This MUST be the last route in the file!
// ==========================================
app.use((req, res) => {
    res.status(404).send("Page Not Found");
});

// ==========================================
// Start the Server
// ==========================================
app.listen(PORT, () => {
    console.log(`🚀 Server is listening on http://localhost:${PORT}`);
});