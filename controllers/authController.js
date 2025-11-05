const jwt = require('jsonwebtoken');
const User = require('../models/User');

const createToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );
};

exports.register = async (req, res) => {
  try {
    const { username, email, password, role } = req.body;
    const newUser = new User({ username, email, password, role: role || 'user' });
    await newUser.save();
    console.log("✅ Registered:", email);
    res.redirect('/auth/login');
  } catch (err) {
    console.error("❌ Registration error:", err.message);
    res.status(400).send('Registration error');
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("🔍 Login attempt:", email);

    const user = await User.findOne({ email });
    if (!user) {
      console.log("❌ User not found:", email);
      return res.status(401).send('Invalid credentials');
    }

    console.log("Entered password:", password);
    console.log("Stored hash:", user.password);

    // ✅ Ensure async compare works
    const isMatch = await user.comparePassword(password);
    console.log("Password match:", isMatch);

    if (!isMatch) {
      console.log("❌ Wrong password for:", email);
      return res.status(401).send('Invalid credentials');
    }

    const token = createToken(user);
    res.cookie(process.env.COOKIE_NAME || 'token', token, {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24 * 7 // 7 days
    });

    console.log("✅ Login successful:", email);
    res.redirect('/products');
  } catch (err) {
    console.error("❌ Login error:", err.message);
    res.status(400).send('Login error');
  }
};

exports.logout = (req, res) => {
  res.clearCookie(process.env.COOKIE_NAME || 'token');
  console.log("🚪 Logged out");
  res.redirect('/auth/login');
};