import { ApolloServer } from "apollo-server";
import jwt from 'jsonwebtoken';
import typeDefs from './typeDefs';
import resolvers from "./resolvers";
import { Context } from "./types";
import connectDB from "./config/db";
import dotenv from 'dotenv';
import getUserFromToken from "./context";

dotenv.config();

const startServer = async () => {
    await connectDB();
    const server = new ApolloServer({
        typeDefs,
        resolvers,
        formatError: (err) => {
            return {
                message: err.message,
                code: err.extensions?.code || "INTERNAL_SERVER_ERROR"
            }
        },
        context: async ({ req }) => {
            let token = req.headers.authorization ?? '';
            const user = await getUserFromToken(token);
            console.log('user', user)
            return {
                user
            }
        }
    });

    server.listen({ port: 4000 }).then(({ url }) => {
        console.log(`server is ready at ${url}`);
    })
};

startServer();
