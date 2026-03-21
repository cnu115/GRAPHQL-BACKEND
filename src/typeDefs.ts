import { gql } from "apollo-server";

const typeDefs = gql`
    type User {
        _id: ID!
        name: String!
        email: String!
        age: Int
        token: String
    }
    
    type Query {
        getAllUsers: [User]
        getUser(id: ID!): User
    }

    type Mutation {
        login(email: String!, password: String!): User!,
        createUser(
            name: String!,
            email: String!,
            age: Int!,
            password: String!
        ): User!
    }

    input CreateUserInput {
        name: String!
        email: String!
        age: Int
    }
`

export default typeDefs;