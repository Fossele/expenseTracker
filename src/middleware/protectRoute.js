import jwt from 'jsonwebtoken';
import { User } from '../models/user.model.js';

export const protectedRoute = async(req, res, next) =>{
    try {
        const token = req.cookie.token;
    if(!token) return res.status(401).json({message: "Not authorised, no token found!"});
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password"); next();
    
    } catch (error) {
        res.status(500).json({message: "Not authorised, no token found!", error});
    }
    
}