const express = require('express');
const passport = require('passport');
const router = express.Router();

const FRONTEND_URL = "http://localhost:3000"; 
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get(
  '/google/callback',
  passport.authenticate('google', { failureRedirect: `${FRONTEND_URL}/login`, session: true }),
  (req, res) => {
    req.session.save(err => {
      if (err) console.error('Session save error:', err);
      res.redirect(`${FRONTEND_URL}/campaigns`);
    });
  }
);

// backend
router.get('/logout', (req, res) => {
  req.logout(() => {
    req.session.destroy(() => {
      res.clearCookie('connect.sid');
      res.json({ message: "Logged out" }); // return JSON, not redirect
    });
  });
});



router.get('/failure', (req, res) => {
  res.redirect(`${FRONTEND_URL}/login?error=auth_failed`);
});
router.get('/userauth', (req, res) => {
  if (!req.user) return res.status(401).json({ error: 'Unauthenticated' });

  res.json({
    id: req.user._id,
    name: req.user.name,
    email: req.user.email,
  });
});

module.exports = router;
