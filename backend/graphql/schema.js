const { gql } = require('apollo-server-express');

const typeDefs = gql`
  type User {
    id: ID!
    username: String!
    email: String!
    createdAt: String!
  }

  type Employee {
    id: ID!
    firstName: String!
    lastName: String!
    email: String!
    gender: String!
    salary: Float!
    department: String!
    position: String!
    profilePicture: String
    createdAt: String!
    updatedAt: String!
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type Query {
    getAllEmployees: [Employee!]!
    getEmployeeById(id: ID!): Employee
    searchEmployees(department: String, position: String): [Employee!]!
  }

  type Mutation {
    signup(username: String!, email: String!, password: String!): AuthPayload!
    login(email: String!, password: String!): AuthPayload!
    addEmployee(
      firstName: String!
      lastName: String!
      email: String!
      gender: String!
      salary: Float!
      department: String!
      position: String!
      profilePicture: String
    ): Employee!
    updateEmployee(
      id: ID!
      firstName: String
      lastName: String
      email: String
      gender: String
      salary: Float
      department: String
      position: String
      profilePicture: String
    ): Employee
    deleteEmployee(id: ID!): Boolean!
  }
`;

module.exports = typeDefs;
