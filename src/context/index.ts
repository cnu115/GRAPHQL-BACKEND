import jwt from 'jsonwebtoken';
import { MyJwtPayload } from '../types';

const getUserFromToken = async (bearer_token: string): Promise<MyJwtPayload | null> => {
    try {
        const JWT_SECRET = process.env.JWT_SECRET
        
        if (!JWT_SECRET) {
            throw new Error("JWT_SECRET is not defined")
        }
        const token = bearer_token.split(' ')[1];
        console.log('JWT_SECRET', JWT_SECRET, token)
        const decoded = await jwt.verify(token, JWT_SECRET);
        console.log(decoded)
        if (typeof decoded === 'string') {
            return null;
        }

        return decoded as MyJwtPayload;
    } catch {
        return null;
    }
}

export default getUserFromToken;