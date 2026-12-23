//User Schema

import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    fullName: {type: String,
         required: true},

    email: {type: String, 
        required: true, 
        unique: true},

    password: {type: String, 
        required: true,
      minlength: 6},
    
    profilePic: {
        type: String,
        default: () => `https://avatar.iran.liara.run/public/${Math.floor(Math.random() * 100) + 1}.png`
    },

    //ADDING MORE FIELDS AS WE MOVE ONTO ONBOARDING AND OTHER FEATURES
    bio: {
    type: String,
    default: ""
    },

    nativeLanguage: {
        type: String,
        default: ""
    },

    learningLanguage: {
        type: String,
        default: ""
    },

    location: {
        type: String,
        default: ""
    },

    isOnboarded: {
        type: Boolean,
        default: false
    },

    //ADDING FRIEND RELATIIONSHIP FEATURES
    friends:  [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],

    friendRequests: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],
    
    sentFriendRequests: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],
    
    
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

export default User;