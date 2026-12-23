// AUTH FUNCTIONALITIES

//CREATE USER
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const signup = async (req, res) => {
    try {
        const { fullName, email, password } = req.body;

        //Check required fiedls 
        if (!fullName || !email || !password) {
            return res.status(400).json({ message: "Please fill in all required fields." });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must be at least 6 characters."
            });
        }

        const normalizedEmail = email?.trim().toLowerCase();

        //Check if user already exists
        const existingUser = await User.findOne({ email: normalizedEmail });

        if (existingUser) {
            return res.status(400).json({ message: "Email already exists." });
        }

        //Hash password
        const salt  = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        //Create new user
        const newUser = new User({
            fullName,
            email: normalizedEmail,
            password: hashedPassword,
        profilePic: `https://avatar.iran.liara.run/public/${Math.floor(Math.random() * 100) + 1}.png` || ""
        });

        await newUser.save();

        res.status(201).json({ message: "User created successfully." });
    } catch (error) {
        console.error("Signup Error", error);
        res.status(500).json({ message: "Internal Server error." });
    }
}

//LOGIN USER

export const login = async (req, res) => {

    const { email, password } = req.body;

    try {
        if (!email || !password) {
            return res.status(400).json({ message: "Please fill in all required fields." });
        }

        const normalizedEmail = email?.trim().toLowerCase();

        //Check if user already exists
        const existingUser = await User.findOne({ email: normalizedEmail });

        if (!existingUser) {
            return res.status(400).json({ message: "Invalid credentials." });}
        
        const isPasswordCorrect = await bcrypt.compare(
            password,
            existingUser.password  
        );

        if (!isPasswordCorrect) {
            return res.status(400).json({ message: "Invalid credentials." });
        } 
        //saving the jwt token
        
        const token = jwt.sign(
                { userId: existingUser._id },
                process.env.JWT_SECRET,
                { expiresIn: "7d" }
                );
        
        res.cookie("jwt", token, {
            maxAge: 7 * 24 * 60 * 60 * 1000,
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
        });
        

       return res.status(200).json({
            message: "Login successful.",
            user: {
                userId: existingUser._id,
                fullName: existingUser.fullName,
                email: existingUser.email,
                isOnboarded: existingUser.isOnboarded
            }
        });
    } catch (error) {
    console.error("Login Error", error);
    res.status(500).json({ message: "Internal Server error." });
   } 

} 

export const getMe = async (req, res) => {
    res.status(200).json({ user: req.user });
}

export const logout = (req, res) => {
    res.clearCookie("jwt", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict"
})

return res.status(200).json({ message: "Logout successful." });
};

//ADDING ONBOARDING FUNCTIONALITY

export const completeOnboarding = async (req, res) => {
    //Onboarding logic here
    try{

        const {fullName,
        bio,
        nativeLanguage,
        learningLanguage,
        location,
        profilePic,} = req.body;

        if(!fullName || !bio || !nativeLanguage || !learningLanguage || !location){
            return res.status(400).json({message: "Please fill in all required fields."});
        }

        const userId = req.user._id;
        
        const updateData = {
                fullName,
                bio,
                nativeLanguage,
                learningLanguage,
                location,
                isOnboarded: true
            };

        if (profilePic !== undefined) {
                updateData.profilePic = profilePic;
            }

        const updatedUser = await User.findByIdAndUpdate(
                userId,
                updateData,
                { new: true, runValidators: true }
            ).select("-password");

        if (!updatedUser) {
            return res.status(404).json({message: "User not found."});
        }

        res.status(200).json({message: "Onboarding completed successfully.", user: updatedUser});

    }catch(error){
        console.error("Onboarding Error", error);
        res.status(500).json({message: "Internal Server error."});
    }
}