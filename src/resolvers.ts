import { User } from "./config/Users.schema";
import { Context, UserPagination, UserType } from "./types";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import throwError from "./utils/errors";
import { GraphQLError } from "graphql";
import mongoose from "mongoose";

const resolvers = {

    Query: {
        getAllUsers: async (_: unknown, args: any, ctx: any): Promise<UserPagination> => {
            const { limit, page, search } = args;
            const skip = (page - 1) * limit;
            console.log('skip', skip)
            const { user } = ctx;
            if (!user) {
                throwError('Not authenticated', "UNAUTHORIZED")
            }
            const filter: any = {}
            if(search){
                filter.$or = [
                    {name: {$regex: search, $options: "i"}},
                    {email: {$regex: search, $options: "i"}}
                ]
            }
            const users = await User.find(filter).skip(skip).limit(limit).lean<UserType[]>();
            const total = await User.countDocuments(filter);
            return {
                total: total,
                data: users,
                page,
                limit
            }
        },
        getUser: async (_: unknown, args: { id: string }, ctx: Context): Promise<UserType | null> => {
            return await User.findById(args.id);
        }
    },

    Mutation: {
        createUser: async (_: unknown, { name, email, age, password }: { name: string, email: string, age: number, password: string }): Promise<UserType> => {

            const hashPassword = await bcrypt.hash(password, 10);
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
        },
        deleteUser: async (_: unknown, { id }: { id: string }, ctx: any): Promise<any> => {
            console.log('userid', id)
            if (!ctx.user) {
                throwError('Not authenticated', "UNAUTHORIZED")
            }
            if (!id) {
                throwError("User ID is required", "BAD_REQUEST");
            }
            if (!mongoose.Types.ObjectId.isValid(id)) {
                throw new GraphQLError("Invalid ID format", {
                    extensions: { code: "BAD_REQUEST" }
                });
            }

            const user = await User.findByIdAndDelete(id);
            console.log('user', user)
            if (!user) {
                throw new GraphQLError("User not found", {
                    extensions: { code: "NOT_FOUND" }
                });
            }
            return ({
                success: true,
                message: "User deleted successfully",
                user: {
                    _id: user._id,
                    email: user.email,
                    name: user.name,
                    age: user.age,
                }
            })
        }
    }
}

export default resolvers;