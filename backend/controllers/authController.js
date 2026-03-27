import User from "../models/User.js"
import mongoose from "mongoose"
import jwt from "jsonwebtoken"


// Generate jwt web token
const generateToken = (id) =>{
    return jwt.sign({id}, process.env.JWT_SECRET, {expiresIn: "7d"});
}

// Register new user
// POST
// /api/auth/register
export const register = async (req, res, next) =>{

    try {
        const { username, email, password } = req.body;

        const userExist = await User.findOne({ email: email });
        if (userExist) {
            return res.status(400).json({
                success: false,
                message: userExist.email === email ? "Email id already exist" : "User name already taken"
            });
        }

        const newUser = await User.create({
            username,
            email,
            password
        })

        const token =  generateToken(newUser._id);

        res.status(201).json({
            success: true,
            data: {
                user: {
                    userId: newUser._id,
                    userName: newUser.name,
                    userEmail: newUser.email,
                    profileImage: newUser.profileimage,
                    createdAt: newUser.createdAt
                },
                token
            },
            message: "New user created successfully"
        })
    } catch (error) {
        next(error);
    }   
}

/// Login user
/// Post
/// /api/auth/login
export const login = async (req, res, next) => {

    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: !email ? "Email not given" : "password not given",
                statusCode: 400
            })
        }

        const loginUser = await User.findOne({ email: email }).select("+password");
        if (!loginUser) {
            return res.status(400).json({
                success: false,
                message: "User not found",
                statusCode: 400
            })
        }
        const isValidPassword = await loginUser.matchPassword(password);

        if (isValidPassword === false) {
            return res.status(401).json({
                success: false,
                message: "Password is incorrect",
                statusCode: 401
            })
        }

        const token = generateToken(loginUser._id);

        return res.status(200).json({
            success: true,
            data:{
                id: loginUser._id,
                username: loginUser.username,
                email: loginUser.email,
                profileimage: loginUser.profileimage
            },
            token,
            message: "logged in",
            statusCode: 200
        })
    } catch (error) {
        console.error("login auth error", error.message);
        next(error);
    }
    
}

/// Get user profile
/// GEt
/// /api/auth/profile
export const profile = async (req,res, next) =>{
    try {
        const user = await User.findById(req.user._id);

        res.status(200).json({
            success: true,
            data:{
                username: user.username,
                email: user.email,
                prfileimage: user.profileimage,
                createdat: user.createdAt,
                updatedat: user.updatedAt
            },
            message:"found user",
            statusCode: 200
        })
    } catch (error) {
        next(error);
    }
}

/// update profile
/// put
/// /api/auth/updateProfile
export const updateProfile = async (req, res, next) => {
    try {
        const {username, email, profileimage} = req.body;

        const user = await User.findById(req.user._id);
        if(username) user.username = username;
        if(email) user.email = email;
        if(profileimage) user.profileimage = profileimage;

        await user.save();
        res.status(200).json({
            success: true,
            data:{
                id: user._id,
                userName: user.username,
                email: user.email,
                profileImage: user.profileimage
            },
            message:"Profile updated succesfully"
        })
    } catch (error) {
        console.error("error in update profile", error.message);
    }
}

/// change password
/// put
/// /api/auth/changePassword
export const changePassword = async (req, res, next) =>{
    try {
        const { currentPassword, newPassword} = req.body;
        if(!currentPassword || !newPassword){
            return res.status(400).json({
                success: false,
                message:"Please provide current and new password",
                statusCode: 400
            })
        }

        const user = await User.findById(req.user._id).select('+password');

        const isValidPassword = await user.matchPassword(currentPassword);
        if(isValidPassword === false){
            return res.status(401).json({
                success: false,
                message:"Current password in incorrect",
                statusCode: 401
            })
        }
        user.password = newPassword;
        await user.save();
        res.status(200).json({
            success: true,
            message:"Password updated successfully",
            statusCode: 200
        });

    } catch (error) {
        next(error);
    }
}