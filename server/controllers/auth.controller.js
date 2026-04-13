import UserModel from "../models/user.model.js";
import { generateToken } from "../utils/token.js";

export const googleAuthController = async (req, res) => {
    try {
        const { name, email } = req.body;
        let user = await UserModel.findOne({ email });
        if (!user) {
            user = await new UserModel({ name, email });
            await user.save();
        }
        let token = await generateToken(user._id);

        res.cookie('token', token, {
            httpOnly: true,
            secure: false,
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000 
        })
        return res.status(200).json({ message: "Authentication successful" });
    } catch (error) {
        console.error("Error in Google Auth Controller:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

export const logout = async (req, res) => {
    try {
        await res.clearCookie('token');
        return res.status(200).json({ message: "Logout successful" });
    }catch(error){
        console.error("Error in Logout Controller:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}