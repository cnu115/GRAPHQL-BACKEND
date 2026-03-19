import { ApolloServer } from "apollo-server";
import typeDefs from './typeDefs';
import resolvers from "./resolvers";
import { Context } from "./types";
const server = new ApolloServer({
    typeDefs,
    resolvers,
    context: ({req}): Context => {
        const token = req.headers.authorization ?? '';
        return {
            token
        }
    }
});

server.listen({port: 4000}).then(({url}) => {
    console.log(`server is ready at ${url}`);
})