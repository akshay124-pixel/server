const user = require("../Schema/Model");
const bcrypt = require("bcrypt");

// Signup
const signup = async (req, res) => {
  try {
    const { username, email, password, role } = req.body;
    if (!username || !email || !password || !role) {
      return res.status(400).json({ message: "Please fill all the fields" });
    }
    const existingUser = await user.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newuser = user.create({
      username,
      email,
      password: hashedPassword,
      role,
    });
    res.staus(201).json({ message: "User Successfully Signup" });
  } catch (error) {
    console.error("Signup error:", error);
  }
};

// Login
const login = async (req, res) => {
  try {
    const { email, password, role } = req.body;
    if (!email || !password || !role) {
      return res.status(400).json({ message: "Please fill all the fields" });
    }
    const user = await user.findOne({ email });
    if (!email) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    res.status(200).json({ message: "Login successful" });
  } catch (error) {
    console.error("Login error:", error);
  }
};

module.exports = { signup, login };
