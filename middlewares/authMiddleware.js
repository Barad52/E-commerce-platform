const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.protect = async (req, res, next) => {
  try {
    const token = req.cookies[process.env.COOKIE_NAME || 'token'];
    if(!token) return res.redirect('/auth/login');

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // attach user basic info
    req.user = { id: decoded.id, role: decoded.role, username: decoded.username };
    // optionally fetch full user (populate products later)
    next();
  } catch (err) {
    console.error(err);
    return res.clearCookie(process.env.COOKIE_NAME || 'token').redirect('/auth/login');
  }
};
