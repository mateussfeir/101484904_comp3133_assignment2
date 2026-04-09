import { gql } from 'apollo-angular';

export const LOGIN_MUTATION = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user {
        id
        username
        email
        createdAt
      }
    }
  }
`;

export const SIGNUP_MUTATION = gql`
  mutation Signup($username: String!, $email: String!, $password: String!) {
    signup(username: $username, email: $email, password: $password) {
      token
      user {
        id
        username
        email
        createdAt
      }
    }
  }
`;

export const GET_ALL_EMPLOYEES_QUERY = gql`
  query GetAllEmployees {
    getAllEmployees {
      id
      firstName
      lastName
      email
      gender
      salary
      department
      position
      profilePicture
      createdAt
      updatedAt
    }
  }
`;

export const GET_EMPLOYEE_BY_ID_QUERY = gql`
  query GetEmployeeById($id: ID!) {
    getEmployeeById(id: $id) {
      id
      firstName
      lastName
      email
      gender
      salary
      department
      position
      profilePicture
      createdAt
      updatedAt
    }
  }
`;

export const SEARCH_EMPLOYEES_QUERY = gql`
  query SearchEmployees($department: String, $position: String) {
    searchEmployees(department: $department, position: $position) {
      id
      firstName
      lastName
      email
      gender
      salary
      department
      position
      profilePicture
      createdAt
      updatedAt
    }
  }
`;

export const ADD_EMPLOYEE_MUTATION = gql`
  mutation AddEmployee(
    $firstName: String!
    $lastName: String!
    $email: String!
    $gender: String!
    $salary: Float!
    $department: String!
    $position: String!
    $profilePicture: String
  ) {
    addEmployee(
      firstName: $firstName
      lastName: $lastName
      email: $email
      gender: $gender
      salary: $salary
      department: $department
      position: $position
      profilePicture: $profilePicture
    ) {
      id
      firstName
      lastName
      email
      gender
      salary
      department
      position
      profilePicture
      createdAt
      updatedAt
    }
  }
`;

export const UPDATE_EMPLOYEE_MUTATION = gql`
  mutation UpdateEmployee(
    $id: ID!
    $firstName: String
    $lastName: String
    $email: String
    $gender: String
    $salary: Float
    $department: String
    $position: String
    $profilePicture: String
  ) {
    updateEmployee(
      id: $id
      firstName: $firstName
      lastName: $lastName
      email: $email
      gender: $gender
      salary: $salary
      department: $department
      position: $position
      profilePicture: $profilePicture
    ) {
      id
      firstName
      lastName
      email
      gender
      salary
      department
      position
      profilePicture
      createdAt
      updatedAt
    }
  }
`;

export const DELETE_EMPLOYEE_MUTATION = gql`
  mutation DeleteEmployee($id: ID!) {
    deleteEmployee(id: $id)
  }
`;
