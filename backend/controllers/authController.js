const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const sendEmail = require('../utils/emailService');

const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    
    // Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'User already exists and is verified. Please log in.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Embed all user data inside a temporary 1-hour JWT token INSTEAD of modifying DB!
    const tempPayload = { name, email, password: hashedPassword, role: role || 'student' };
    const verificationToken = jwt.sign(tempPayload, process.env.JWT_SECRET, { expiresIn: '1h' });
    
    // Send verification email
    const verifyUrl = `${process.env.FRONTEND_URL}/verify-email/${verificationToken}`;
    const message = `Welcome to Smart Placement! Please verify your email by clicking link: ${verifyUrl}`;
    
    await sendEmail({
      to: email,
      subject: 'Complete Your Registration - Smart Placement Portal',
      text: message,
      html: `
        <h2>Verify Your Email</h2>
        <p>You have started the registration process. To finalize your account and access the portal, please click the button below:</p>
        <a href="${verifyUrl}" style="background-color: #1D4ED8; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">Verify Email</a>
        <br><br>
        <p>If you cannot click the button, copy and paste this link: <br>${verifyUrl}</p>
        <p><i>Link expires in 1 hour.</i></p>
      `
    });

    res.status(201).json({ message: 'Verification email sent! Please check your inbox (and spam folder) to complete registration.' });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const verifyEmail = async (req, res) => {
  try {
    const { token } = req.params;

    // Decode the JWT to fetch user data
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return res.status(400).json({ message: 'Invalid or expired registration link. Please register again.' });
    }

    const { name, email, password, role } = decoded;

    // Double check if they accidentally double-clicked or already verified
    let existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(200).json({ message: 'Email is already verified. You can now log in.' });
    }

    // Now FINALLY store them in DB!
    await User.create({
      name,
      email,
      password,
      role,
      isVerified: true 
    });

    res.status(200).json({ message: 'Account successfully verified and created! You can now login.' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'No verified account found. If you recently registered, please click the verification link sent to your email! (Your account is not saved until verified).' });
    }

    // This condition isn't strictly necessary anymore since we only DB-store verified people, 
    // but just as a safety net if there's legacy users
    if (!user.isVerified) {
        return res.status(403).json({ message: 'Account exists but is not verified manually by an admin.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid login credentials' });

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: '30d'
    });

    res.status(200).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
}

module.exports = { registerUser, verifyEmail, loginUser, getUserProfile };
