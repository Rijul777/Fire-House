const express = require('express');
const session = require('express-session');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const db = require('./db2');
require('dotenv').config();

const app = express();

// Add CORS middleware
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    
    if (req.method === 'OPTIONS') {
        res.sendStatus(200);
    } else {
        next();
    }
});

app.use(express.static('public'));
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET || 'default-secret',
  resave: false,
  saveUninitialized: false
}));
app.use(passport.initialize());
app.use(passport.session());

// Fetch all attendance records
app.get('/api/attendance', (req, res) => {
  console.log('Fetching attendance records...');
  db.query('SELECT * FROM attendance ORDER BY date DESC', (err, results) => {
    if (err) {
      console.error("Error fetching records:", err);
      return res.status(500).json({ error: "Database error", details: err.message });
    }
    console.log(`Found ${results.length} attendance records`);
    res.json(results);
  });
});


// User serialization
passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((obj, done) => done(null, obj));

// Google Auth Strategy
passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: "/auth/google/callback"
}, (accessToken, refreshToken, profile, done) => {
  return done(null, profile);
}));

// Auth Routes
app.get('/auth/google',
  passport.authenticate('google', { scope: ['profile', 'email'] }));

app.get('/auth/google/callback',
  passport.authenticate('google', { failureRedirect: '/' }),
  (req, res) => res.redirect('/'));

// Logout
app.get('/logout', (req, res) => {
  req.logout(() => res.redirect('/'));
});

// API: Check if logged in
app.get('/user', (req, res) => {
  if (req.isAuthenticated()) res.json({ user: req.user });
  else res.status(401).json({ user: null });
});

// API: Mark Attendance
app.post('/mark', (req, res) => {
    console.log("Mark route hit:", req.body);
    
    const { membershipNumber, name } = req.body;
    const today = new Date().toISOString().split('T')[0];
    const timeNow = new Date().toLocaleTimeString('en-GB', { hour12: false });

    console.log('Processing attendance for:', { name, membershipNumber, today, timeNow });

    if (!membershipNumber || !name) {
        console.log('Missing required fields:', { name, membershipNumber });
        return res.status(400).json({ error: "Name or Membership Number missing!" });
    }

    const checkSql = `SELECT * FROM attendance WHERE membership_number = ? AND date = ?`;
    console.log('Checking existing attendance with SQL:', checkSql, [membershipNumber, today]);
    
    db.query(checkSql, [membershipNumber, today], (err, rows) => {
        if (err) {
            console.error("Error checking attendance:", err);
            return res.status(500).json({ error: "DB check error", details: err.message });
        }

        console.log(`Found ${rows.length} existing records for today`);

        if (rows.length > 0) {
            console.log('Attendance already marked for today');
            return res.status(400).json({ error: "Already marked today!" });
        }

        const insertSql = `INSERT INTO attendance (name, membership_number, date, time) VALUES (?, ?, ?, ?)`;
        console.log('Inserting new attendance with SQL:', insertSql, [name, membershipNumber, today, timeNow]);
        
        db.query(insertSql, [name, membershipNumber, today, timeNow], (err) => {
            if (err) {
                console.error("Error inserting attendance:", err);
                return res.status(500).json({ error: "DB insert error", details: err.message });
            }
            console.log('Attendance successfully inserted!');
            res.json({ message: "Attendance marked successfully!" });
        });
    });
});


// Server Start
app.listen(3000, () => console.log('Server running on http://localhost:3000'));
