export interface User {
  id: string;
  username: string;
  email: string;
  createdAt: string;
}

export interface AuthPayload {
  token: string;
  user: User;
}

export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  gender: string;
  salary: number;
  department: string;
  position: string;
  profilePicture?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest {
  username: string;
  email: string;
  password: string;
}

export interface AddEmployeeRequest {
  firstName: string;
  lastName: string;
  email: string;
  gender: string;
  salary: number;
  department: string;
  position: string;
  profilePicture?: string;
}

export interface UpdateEmployeeRequest {
  id: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  gender?: string;
  salary?: number;
  department?: string;
  position?: string;
  profilePicture?: string;
}
