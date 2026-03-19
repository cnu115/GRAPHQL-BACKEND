import { gql } from "apollo-server";

const typeDefs = gql`
    type User {
        id: ID!
        name: String!
        email: String!
        age: Int
    }
    
    type Query {
        getAllUsers: [User]
        getUser(id: ID!): User
    }

    type Mutation {
        createUser(input: CreateUserInput): User!
    }

    input CreateUserInput {
        name: String!
        email: String!
        age: Int
    }
`

export default typeDefs;