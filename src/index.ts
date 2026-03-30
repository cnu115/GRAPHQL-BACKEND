import { ApolloServer } from "apollo-server";
import express, { Request, Response } from 'express';
import typeDefs from './typeDefs';
import resolvers from "./resolvers";
import connectDB from "./config/db";
import dotenv from 'dotenv';
import getUserFromToken from "./context";

dotenv.config();
const app = express();
const graphQL_port = process.env.GRAPHQL_PORT || 4000;
const port = process.env.PORT || 4001;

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
            // console.log('user', user)
            return {
                user
            }
        }
    });

    server.listen({ port: graphQL_port }).then(({ url }) => {
        console.log(`server is ready at ${url}`);
    })
};

startServer();

app.get('/health', (req: Request, res: Response) => {
    res.status(200).send('ok')
});

app.get('/ready', async (req: Request, res: Response) => {
    try {
        await connectDB();
        res.status(200).json({
            status: 'READY'
        })
    } catch (error) {
        res.status(200).json({
            status: 'NOT_READY'
        })
    }
})
app.listen(port, () => {
    console.log(`application is running on ${port}`);
})
