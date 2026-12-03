
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register a new user
const register = async (req, res) => {
  try {
    const { name, password } = req.body;
const email = req.body.email?.trim().toLowerCase();

// Validate registration details
if (!name || !email || !password) {
  return res.status(400).json({
    message: "Please provide name, email, and password"
  });
}

if (password.length < 6) {
  return res.status(400).json({
    message: "Password must be at least 6 characters long"
  });
}
  

    // Check if the user already exists
    console.log("Step 1: Checking if user exists");

    const existingUser = await User.findOne({ email });

    console.log("Step 2: User check completed");

    if (existingUser) {
      return res.status(400).json({
        message: "Email already registered"
      });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create the user
    console.log("Step 3: Creating user");

    const user = await User.create({
      name,
      email,
      password: hashedPassword
    });

    console.log("Step 4: User created successfully");

    // Create a token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(201).json({
      message: "User registered successfully",
      token
    });

  } catch (error) {
    console.error("Registration error:", error);

    res.status(500).json({
      message: error.message
    });
  }
};

// Login an existing user
const login = async (req, res) => {
  try {
    const { password } = req.body;
const email = req.body.email?.trim().toLowerCase();

// Validate login details
if (!email || !password) {
  return res.status(400).json({
    message: "Please provide email and password"
  });
}

    // Find the user using normalized email
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    // Create a token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "Login successful",
      token
    });

  } catch (error) {
    console.error("Login error:", error);

    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = { register, login };
