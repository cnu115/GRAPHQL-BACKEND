import { Context, CreateUserInput, User } from "./types";

let users: User[] = [
    { id: "1", name: "Alice", email: "alice@gmail.com", age: 25 },
    { id: "2", name: "Bob", email: "bob@gmail.com", age: 30 },
];
const resolvers = {

    Query: {
        getAllUsers: (): User[] => {
            return users;
        },
        getUser: (_: unknown, args: { id: string }, ctx: Context): User | undefined => {
            return users.find(u => u.id === args.id)
        }
    },

    Mutation: {
        createUser: (_: unknown, { input }: { input: CreateUserInput }): User => {
            const newUser: User = {
                id: String(users.length + 1),
                ...input
            }

            users.push(newUser);

            return newUser;
        }
    }
}

export default resolvers;