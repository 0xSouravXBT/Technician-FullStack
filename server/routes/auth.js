const router = require("express").Router();
const User = require("../models/User");

// Register
router.post("/register", async (req, res) => {
  console.log('POST /api/auth/register', req.body);
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const newUser = new User({
      name,
      email,
      password,
    });

    const savedUser = await newUser.save();

    // remove password before sending back
    const userToReturn = savedUser.toObject();
    delete userToReturn.password;
    res.status(201).json(userToReturn);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
});

// Login
router.post("/login", async (req, res) => {
  console.log('POST /api/auth/login', req.body);
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.password !== password) {
      return res.status(400).json({ message: "Incorrect password" });
    }

    // strip password from user object
    const userToReturn = user.toObject();
    delete userToReturn.password;
    res.status(200).json({ message: "Login successful", user: userToReturn });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
});

module.exports = router;