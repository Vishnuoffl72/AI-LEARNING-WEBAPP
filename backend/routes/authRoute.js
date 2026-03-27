import express from 'express';
import { body } from 'express-validator'
import{ register, login, profile, updateProfile, changePassword } from '../controllers/authController.js'
import  protect  from '../middleware/auth.js'

const router = express.Router();

const registerValidation = [
    body('username').trim().isLength({min: 3}).withMessage("Please provide valid user name"),
    body('email').isEmail().normalizeEmail().withMessage("Please provide valid email"),
    body('password').isLength({min:3}).withMessage("Password must atlease 3 characters") 
]

const loginValidation = [
    body('email').isEmail().normalizeEmail().withMessage("Please provide valid email"),
    body('password').notEmpty().withMessage("Password is required")
]

router.post('/register', registerValidation, register);
router.post('/login', loginValidation, login);

router.get('/profile', protect, profile);
router.put('/updateProfile', protect, updateProfile);
router.put('/changePassword', protect, changePassword);

export default router;