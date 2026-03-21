import { User } from "./config/Users.schema";
import { Context, UserType } from "./types";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import throwError from "./utils/errors";

const resolvers = {

    Query: {
        getAllUsers: async (_: unknown, args: any, ctx: any): Promise<UserType[]> => {
            const { user } = ctx;
            if(!user){
                throwError('Not authenticated', "UNAUTHORIZED")
            }
            return await User.find();
        },
        getUser: async (_: unknown, args: { id: string }, ctx: Context): Promise<UserType | null> => {
            return await User.findById(args.id);
        }
    },

    Mutation: {
        createUser: async (_: unknown, { name, email, age, password }: { name: string, email: string, age: number, password: string }): Promise<UserType> => {

            const hashPassword = await bcrypt.hash(password, 10)

            const user = await new User({
                name,
                email,
                age,
                password: hashPassword
            }).save();

            return {
                _id: user._id.toString(),
                name: user.name!,
                email: user.email!,
                age: user.age!,
            };
        },
        login: async (_: unknown, { email, password }: { email: string, password: string }, ctx: any): Promise<UserType> => {

            const user = await User.findOne({ email }) as UserType;
            if (!user || !user.password) {
                throwError('Invalid Credentials', "UNAUTHORIZED")

            }
            const hashPassword = user.password || "";
            const isMatch = await bcrypt.compare(password, hashPassword);
            if (!isMatch) {
                throwError('Invalid Credentials', "UNAUTHORIZED")

            }
            const token = await jwt.sign({
                id: user?._id!,
            }, "neverShareThePassword", { expiresIn: '1h' })
            return ({
                _id: user?._id,
                email: user?.email!,
                name: user?.name!,
                age: user?.age!,
                token: token
            })

        }
    }
}

export default resolvers;