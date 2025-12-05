const express = require('express');
const session = require('express-session');
const app = express();
const PORT = 3000;

// Setting EJS as the view engine
app.set('view engine', 'ejs');

// Middleware to parse request bodies
app.use(express.urlencoded({ extended: true }));

// Session configuration
app.use(session({
    secret: 'yourSecretKey',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false, maxAge: 60000 } // Set secure to false for HTTP
}));

// Route to serve the login page
app.get('/login', (req, res) => {
    res.render('login');
});

// Handling the login logic
app.post('/login', (req, res) => {
    // Simulating user authentication and assuming a user object
    const user = { _id: 1, name: 'John Doe' }; // Simulated user object
    req.session.userId = user._id;
    req.session.isLoggedIn = true;
    res.redirect('/dashboard');
});

// Protected dashboard route
app.get('/dashboard', (req, res) => {
    if (req.session.isLoggedIn) {
        res.render('dashboard', { userId: req.session.userId });
    } else {
        res.redirect('/login');
    }
});

// Logout route
app.get('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            return res.redirect('/dashboard');
        }
        res.clearCookie('connect.sid');
        res.redirect('/login');
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});