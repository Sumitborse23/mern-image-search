const express = require('express');
const passport = require('passport');
const router = express.Router();
const authController = require('../controllers/authController');

const CLIENT_URL = 'http://localhost:5173/dashboard';
router.get('/google', passport.authenticate('google', { scope: ['profile'] }));
router.get(
  '/google/callback',
  passport.authenticate('google', { failureRedirect: '/' }),
  (req, res) => {
    res.redirect(CLIENT_URL);
  }
);

router.get('/github', passport.authenticate('github', { scope: ['user:email'] }));
router.get(
  '/github/callback',
  passport.authenticate('github', { failureRedirect: '/' }),
  (req, res) => {
    res.redirect(CLIENT_URL);
  }
);

router.get('/facebook', passport.authenticate('facebook', { scope: ['public_profile'] }));
router.get(
  '/facebook/callback',
  passport.authenticate('facebook', { failureRedirect: '/' }),
  (req, res) => {
    res.redirect(CLIENT_URL);
  }
);

router.get('/user', authController.getUser);
router.get('/logout', authController.logoutUser);

module.exports = router;
