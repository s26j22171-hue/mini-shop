import express from "express";
import UserModel from "../models/user.js";


//route handler to organize API endpoints
const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { userName, email, password, phoneno } = req.body;
    const existingUser = await UserModel.findOne({email})
    if(existingUser){
      return res.status(400).json({
        message:"User already exists!"
      })
    }
    const user = new UserModel({
      userName,
      email,
      password,
      phoneno,
    });

    await user.save();

    res.json({
      message: "User registered successfully",
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error saving user",
    });
  }
});

export default router;
