// src/models/User.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

//user schema defines how user looks in database
//it is a form that every user must follow

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true,
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,  // No two users can have same email
        lowercase: true,
        
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        
        select: false  // Don't return password by default in queries
    },
    role: {
        type: String,
        enum: ['student', 'instructor', 'admin'],
        default: 'student'
    },
    profile: {
        avatar: { type: String, default: '' },
        bio: { type: String, default: '' },
        phone: { type: String, default: '' }
    },
    enrolledCourses: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course'
    }],
    createdAt: {
        type: Date,
        default: Date.now
    }
});


//hash password before saving user to database
//this runs automatically when you create/update user

userSchema.pre('save', async function() {
    // Only hash if password was modified
    if (!this.isModified('password')) return next();
    
    // Hash password with 16 rounds (more rounds = more secure but slower)
    this.password = await bcrypt.hash(this.password, 16);
    
});


//mehod to compare passsords
//use this when user login
userSchema.methods.comparePassword= async function(candidatePassword) {

return await bcrypt.compare(candidatePassword, this.password);

};
module.exports = mongoose.model('User', userSchema);