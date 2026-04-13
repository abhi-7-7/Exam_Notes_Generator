import jwt from 'jsonwebtoken';

export const generateToken = async(user) => {   
    try{
        const token = jwt.sign(
            { userId: user },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );
        console.log("Generated JWT token:", token);
        return token;
        
        }catch(error){
        console.error("Error generating token:", error);
        throw error; // Rethrow the error to be handled by the caller
    }
}