import User from "../models/usermodel.js";
import bcrypt from "bcryptjs";
import cloudinary from "../config/cloudinary.js";
import getDataUri from "../utils/datauri.js";



export const register = async (req, res) => {
  try {
    const { fullName, email, phoneNumber, password, role } = req.body;

    // Validation
    if (!fullName || !email || !phoneNumber || !password || !role) {
      return res.status(400).json({
        message: "All fields are required",
        success: false,
      });
    }

    // Check existing user
    const user = await User.findOne({ email });

    if (user) {
      return res.status(400).json({
        message: "User already exists",
        success: false,
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    await User.create({
      fullName,
      email,
      phoneNumber,
      password: hashedPassword,
      role,
    });

    return res.status(201).json({
      message: "Account created successfully",
      success: true,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server Error",
      success: false,
    });
  }
};

import jwt from "jsonwebtoken";

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and Password are required",
        success: false,
      });
    }

    // Check user
    console.log("Email from request:", email);
    const user = await User.findOne({ email });
    console.log("User found:", user);

    if (!user) {
      return res.status(400).json({
        message: "Invalid email or password",
        success: false,
      });
    }

    // Compare password
    const isPasswordMatch = await bcrypt.compare(password, user.password);
    console.log("Password match:", isPasswordMatch);

    if (!isPasswordMatch) {
      return res.status(400).json({
        message: "Invalid email or password",
        success: false,
      });
    }

    // Generate JWT Token
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    return res.status(200).cookie("token",token,{
        maxAge: 24 * 60 * 60 * 1000,
        httpOnly: true,
    })
     .json({
      message: "Login Successful",
      success: true,
      token,
      user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

 export const logout = async (req, res) => {
  return res
    .cookie("token", "", {
      maxAge: 0,
      httpOnly: true,
    })
    .status(200)
    .json({
      message: "Logged out successfully",
      success: true,
    });
};



export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
        success: false,
      });
    }

    return res.status(200).json({
      success: true,
      user,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server Error",
      success: false,
    });
  }
};

export const updateProfile = async (req, res) => {
  try {
   const file = req.file;

if (file) {
  const fileUri = getDataUri(file);

const userId = req.id;
let user = await User.findById(userId);

if (!user) {
  return res.status(404).json({
    message: "User not found",
    success: false,
  });
}

  const cloudResponse = await cloudinary.uploader.upload(
    fileUri.content,
    {
      resource_type: "raw",
      folder: "job-portal/resumes",
    }
  );

  user.profile.resume = cloudResponse.secure_url;
  user.profile.resumeOriginalName = file.originalname;
}

    const { fullName, email, phoneNumber, bio, skills } = req.body;

    const userId = req.id;

    let user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
        success: false,
      });
    }

    // Update fields only if provided
    if (fullName) user.fullName = fullName;
    if (email) user.email = email;
    if (phoneNumber) user.phoneNumber = phoneNumber;

    if (bio) {
      user.profile.bio = bio;
    }

    if (skills) {
      user.profile.skills = skills.split(",");
    }

    await user.save();

    user = await User.findById(userId).select("-password");

    return res.status(200).json({
      message: "Profile updated successfully",
      success: true,
      user,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server Error",
      success: false,
    });
  }
};