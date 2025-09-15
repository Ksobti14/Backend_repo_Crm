require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const passport = require('passport');
const cors = require('cors');

// Routes
const authRoutes = require('./routes/auth');
const customerRoutes = require('./routes/customers');
const orderRoutes = require('./routes/orders');
const campaignRoutes = require('./routes/campaign'); // updated filename
const deliveryRoutes = require('./routes/delivery');  // new delivery receipt
const vendorMock = require('./vendor');
const { ensureAuth } = require('./middleware/authMiddleware');
const aiRoutes = require("./routes/ai");
require('./config/authPassport');

const app = express();
const PORT = process.env.PORT || 5000;

// Allow frontend to send cookies
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

// Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session (before passport.session)
app.use(session({
  secret: process.env.SESSION_SECRET || "super_secret_key",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: false,   // true only with HTTPS
    sameSite: "lax",
    maxAge: 1000 * 60 * 60 * 24
  }
}));

// Passport
app.use(passport.initialize());
app.use(passport.session());

// Routes
app.use('/auth', authRoutes);
app.use('/api/customers', ensureAuth, customerRoutes);
app.use('/api/orders', ensureAuth, orderRoutes);
app.use('/api/campaigns', ensureAuth, campaignRoutes);
app.use('/vendor', vendorMock);
app.use('/api/delivery', ensureAuth, deliveryRoutes); // ✅ Delivery receipt API
app.use("/api/ai", aiRoutes);
// Connect DB & start server
async function start() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error('Failed to start server', err);
  }
}

start();
