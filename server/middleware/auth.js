// File: server/middleware/auth.js

// This middleware checks if the user is authenticated
exports.ensureAuth = (req, res, next) => {
  if (req.isAuthenticated()) {
    // req.isAuthenticated() is a Passport.js method
    return next();
  } else {
    // If not authenticated, send an unauthorized error
    res.status(401).json({
      success: false,
      message: 'Not authorized. Please log in.',
    });
  }
};