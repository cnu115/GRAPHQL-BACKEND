import { gql } from "apollo-server";

const typeDefs = gql`
    type User {
        _id: ID!
        name: String!
        email: String!
        age: Int
        token: String
    }
    type UserPagination{
        data: [User!]!
        total: Int!
        page: Int!
        limit: Int!
    }
    type DeleteUserResponse {
        success: Boolean!
        message: String!
        user: User
    }
    type Query {
        getAllUsers(page: Int!, limit: Int!, search: String!): UserPagination!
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

        deleteUser(id: String!): DeleteUserResponse!
    }

    input CreateUserInput {
        name: String!
        email: String!
        age: Int
    }
`

export default typeDefs;