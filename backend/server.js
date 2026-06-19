// --- 1. IMPORT TOOLS (ES Module style) ---
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

// --- 2. IMPORT OUR MODELS AND AUTH MIDDLEWARE ---
import User from "./models/user.js";
import Feedback from "./models/feedback.js";
import auth from "./auth.js";

// --- Setup __dirname for ES modules ---
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// --- Load environment variables ---
dotenv.config();

// --- 3. INITIALIZE APP & MIDDLEWARE ---
const app = express();
const PORT = process.env.PORT || 5000;
console.log("🔍 Using PORT from .env:", process.env.PORT);
console.log("🔍 Final PORT:", PORT);

// --- ✅ FIXED CORS for Bytexl + local development ---
app.use(
  cors({
    origin: [
      "https://gewtidttnxtirnaa-3001.bytexl.net", // your frontend
      "http://localhost:3001",                    // local fallback
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

// --- Standard middlewares ---
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// --- Debug log to confirm connection from frontend ---
app.use((req, res, next) => {
  console.log("➡️ Incoming Request:", req.method, req.url);
  next();
});

// --- 4. CONNECT TO DATABASE ---
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected successfully."))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// --- 5. SETUP PHOTO UPLOADER ---
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
});

// --- 6. API ROUTES ---

// ========================================
// 🔐 AUTHENTICATION ROUTES
// ========================================

// SIGNUP/REGISTER API
app.post("/api/auth/signup", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return res.status(400).json({
        message:
          existingUser.email === email
            ? "Email already registered"
            : "Username already taken",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      username,
      email,
      password: hashedPassword,
    });

    await newUser.save();

    const token = jwt.sign(
      { id: newUser._id, username: newUser.username },
      process.env.JWT_SECRET || "your_super_secret_key_12345",
      { expiresIn: "7d" }
    );

    res.status(201).json({
      message: "Account created successfully!",
      token,
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
      },
    });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ message: "Server error during signup" });
  }
});

// LOGIN API
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: user._id, username: user.username },
      process.env.JWT_SECRET || "your_super_secret_key_12345",
      { expiresIn: "7d" }
    );

    res.status(200).json({
      message: "Login successful!",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error during login" });
  }
});

// FORGOT PASSWORD API
app.post("/api/auth/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(404)
        .json({ message: "No account found with this email" });
    }

    res.status(200).json({
      message: `Password reset link sent to ${email}`,
      info: "Check your email for reset instructions",
    });
  } catch (error) {
    console.error("Forgot password error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// ========================================
// 💬 FEEDBACK ROUTES
// ========================================

// SUBMIT FEEDBACK (Protected)
app.post("/api/feedback", auth, upload.single("photo"), async (req, res) => {
  try {
    const { rating, tags, comment } = req.body;
    if (!rating) {
      return res.status(400).json({ message: "Rating is required" });
    }

    const photoUrl = req.file ? `/uploads/${req.file.filename}` : null;

    const newFeedback = new Feedback({
      rating: Number(rating),
      tags: tags
        ? typeof tags === "string"
          ? JSON.parse(tags)
          : tags
        : [],
      comment: comment || "",
      photoUrl,
      user: req.user.id,
    });

    await newFeedback.save();

    res.status(201).json({
      message: "Feedback submitted successfully!",
      feedback: newFeedback,
    });
  } catch (error) {
    console.error("Feedback submission error:", error);
    res.status(400).json({
      message: "Error submitting feedback",
      error: error.message,
    });
  }
});

// GET ALL FEEDBACK (Public)
app.get("/api/feedback", async (req, res) => {
  try {
    const feedbacks = await Feedback.find()
      .sort({ createdAt: -1 })
      .populate("user", "username email");

    res.status(200).json({
      count: feedbacks.length,
      feedbacks,
    });
  } catch (error) {
    console.error("Fetch feedback error:", error);
    res.status(500).json({ message: "Error fetching feedback" });
  }
});

// GET USER FEEDBACK (Protected)
app.get("/api/feedback/my", auth, async (req, res) => {
  try {
    const feedbacks = await Feedback.find({ user: req.user.id }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      count: feedbacks.length,
      feedbacks,
    });
  } catch (error) {
    console.error("Fetch user feedback error:", error);
    res.status(500).json({ message: "Error fetching your feedback" });
  }
});

// ========================================
// 🏠 HOME ROUTE
// ========================================
app.get("/", (req, res) => {
  res.json({
    message: "🍲 Recipe Share API is running!",
    endpoints: {
      auth: {
        signup: "POST /api/auth/signup",
        login: "POST /api/auth/login",
        forgotPassword: "POST /api/auth/forgot-password",
      },
      feedback: {
        submit: "POST /api/feedback (requires auth)",
        getAll: "GET /api/feedback",
        getMine: "GET /api/feedback/my (requires auth)",
      },
    },
  });
});

// --- 7. START SERVER ---
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📁 Upload folder: ${path.join(__dirname, "uploads")}`);
});
