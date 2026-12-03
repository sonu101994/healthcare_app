/* 
*user model 
*stores patient and admin user information
*/

import mongoose from "mongoose";
import bcrypt from 'bcrypt';

const userSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        password: {
            type: String,
            required: true,
            minlength: 8,
        },
        firstname: {
            type: String,
            required: true,
            trim: true,
        },
        lastname: {
            type: String,
            required: true,
            trim: true,
        },
        phone: {
            type: String,
            trim: true,
        },

        role: {
            type: String,
            enum: ['patient', 'admin'],
            default: 'patient',
        },
        dateOfBirth: {
            type: Date,
        },
        gender: {
            type: String,
            enum: ['male', 'female', 'other', 'prefer_not_to_say'],
        },

        isEmailVerified: {
            type: Boolean,
            default: false,
        },

        emailVerificationToken: {
            type: String,
        },
        passwordResetToken: {
            type: String,
        },
        passwordResetExpires: {
            type: Date,
        },
        profilePicture: {
            type: String,
        },
        insuranceProvider: {
            type: String,
        },
        preferredLanguage: {
            type: String,
            default: 'en',
        },
        lastLogin: {
            type: Date,
            default: Date.now,
        },
    },

    {
        timestamps: true,
    }

);

// hash password before saving user

userSchema.pre('save',async function (next) {
    if (!this.isModified('password')) {
        return next();
    }

    try {
        const salt =await bcrypt.genSalt(12);
        this.password=await bcrypt.hash(this.password,salt);
        next();
    } catch (error) {
        next(error);
    }
})

// method to compare password
userSchema.methods.comparePassword=async function (candidatePassword) {
    return  bcrypt.compare(candidatePassword,this.password)
}

const userModel=mongoose.model("user",userSchema);

export default userSchema;

