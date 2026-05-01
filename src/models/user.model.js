import mongoose, {Schema} from "mongoose";
import bcrypt from "bcryptjs";


const userSchema = new Schema({
    username: {
        type: String,
        minLength: 3,
        maxLength: 50,
        unique: true,
        required: true,
        trim: true,
        lowercase: true
    },
    email: {
        type: String,
        unique: true,
        required: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        minLength: 4,
        maxLength: 50,
        unique: true,
        required: true,
        trim: true,
        select: false
    }
}, {timestamps: true});

userSchema.pre('save', async function(next) {
     if(!this.isModified(password)) return next();
    this.password = await bcrypt.hash(this.password, 12);
    next();
});

userSchema.methods.comparePasswords = async function(enteredPassword) {
   return await  bcrypt.compare(enteredPassword, this.password);
} 


export const User = mongoose.model('User',userSchema);

