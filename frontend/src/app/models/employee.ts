export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  gender: string;
  salary: number;
  department: string;
  position: string;
  profilePicture?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface EmployeeInput {
  firstName: string;
  lastName: string;
  email: string;
  gender: string;
  salary: number;
  department: string;
  position: string;
  profilePicture?: string | null;
}
