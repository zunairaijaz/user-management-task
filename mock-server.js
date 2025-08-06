import { ApolloServer, gql } from 'apollo-server';

const typeDefs = gql`
  type User {
    id: ID!
    name: String!
    email: String!
    role: String!
    status: String!
    createdAt: String!
  }

  input UserInput {
    name: String!
    email: String!
    role: String!
    status: String!
  }

  type Query {
    users: [User!]!
  }

  type Mutation {
    addUser(input: UserInput!): User!
    updateUser(id: ID!, input: UserInput!): User!
    deleteUser(id: ID!): Boolean!
  }
`;

let users = [];

const resolvers = {
  Query: {
    users: () => users,
  },
  Mutation: {
    addUser: (_, { input }) => {
      const newUser = { id: Date.now().toString(), createdAt: new Date().toISOString(), ...input };
      users.push(newUser);
      return newUser;
    },
    updateUser: (_, { id, input }) => {
      const index = users.findIndex(u => u.id === id);
      if (index === -1) throw new Error('User not found');
      users[index] = { ...users[index], ...input };
      return users[index];
    },
    deleteUser: (_, { id }) => {
      const index = users.findIndex(u => u.id === id);
      if (index === -1) return false;
      users.splice(index, 1);
      return true;
    },
  },
};

const server = new ApolloServer({ typeDefs, resolvers });

server.listen({ port: 4000 }).then(({ url }) => {
  console.log(`🚀 Mock GraphQL server running at ${url}`);
});
