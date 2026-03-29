import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
    username:{
        type: String,
        required: [true, "Please provide a user name"],
        unique: true,
        trim: true,
        minlength: [3, "User name must be atleast 3 characters"]
    },
    email:{
        type: String,
        required: [true, "Please provide email address"],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"]
    },
    password:{
        type: String,
        required: [true, "Please enter password"],
        minlength: [6, "Password must me atleast 6 characters"],
        select: false
    },
    profileimage:{
        type: String,
        default: null
    }
},{
    timestamps: true
});

userSchema.pre('save', async function(next){
    if(!this.isModified('password')){
        return;
    }

    const passSalt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, passSalt);
});

userSchema.methods.matchPassword = async function(userPassword) {
    return await bcrypt.compare(userPassword, this.password)
};

const User = mongoose.model("User", userSchema);

export default User;