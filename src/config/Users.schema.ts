import mongoose, { Schema } from "mongoose";
import validator from 'validator';

const UserSchema = new Schema({
    name: String,
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        validate: (value: string) => validator.isEmail(value)
    },
    age: Number,
    password: String
});


export const User = mongoose.model('User', UserSchema);