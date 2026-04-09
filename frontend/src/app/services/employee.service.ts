import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { Observable, map } from 'rxjs';
import {
  ADD_EMPLOYEE_MUTATION,
  DELETE_EMPLOYEE_MUTATION,
  GET_ALL_EMPLOYEES_QUERY,
  GET_EMPLOYEE_BY_ID_QUERY,
  SEARCH_EMPLOYEES_QUERY,
  UPDATE_EMPLOYEE_MUTATION
} from '../graphql/queries';
import { Employee, EmployeeInput } from '../models/employee';

interface EmployeesResponse {
  getAllEmployees: Employee[];
}

interface EmployeeResponse {
  getEmployeeById: Employee;
}

interface SearchResponse {
  searchEmployees: Employee[];
}

interface MutationResponse {
  addEmployee?: Employee;
  updateEmployee?: Employee;
  deleteEmployee?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  constructor(private readonly apollo: Apollo) {}

  getAllEmployees(): Observable<Employee[]> {
    return this.apollo.query<EmployeesResponse>({
      query: GET_ALL_EMPLOYEES_QUERY,
      fetchPolicy: 'network-only'
    }).pipe(map((result) => result.data.getAllEmployees ?? []));
  }

  getEmployeeById(id: string): Observable<Employee | null> {
    return this.apollo.query<EmployeeResponse>({
      query: GET_EMPLOYEE_BY_ID_QUERY,
      variables: { id },
      fetchPolicy: 'network-only'
    }).pipe(map((result) => result.data.getEmployeeById ?? null));
  }

  searchEmployees(department?: string, position?: string): Observable<Employee[]> {
    return this.apollo.query<SearchResponse>({
      query: SEARCH_EMPLOYEES_QUERY,
      variables: {
        department: department || null,
        position: position || null
      },
      fetchPolicy: 'network-only'
    }).pipe(map((result) => result.data.searchEmployees ?? []));
  }

  addEmployee(employee: EmployeeInput): Observable<Employee> {
    return this.apollo.mutate<MutationResponse>({
      mutation: ADD_EMPLOYEE_MUTATION,
      variables: {
        ...employee,
        salary: Number(employee.salary)
      },
      refetchQueries: [{ query: GET_ALL_EMPLOYEES_QUERY }],
      awaitRefetchQueries: true
    }).pipe(map((result) => result.data?.addEmployee as Employee));
  }

  updateEmployee(id: string, employee: Partial<EmployeeInput>): Observable<Employee> {
    return this.apollo.mutate<MutationResponse>({
      mutation: UPDATE_EMPLOYEE_MUTATION,
      variables: {
        id,
        ...employee,
        salary: employee.salary != null ? Number(employee.salary) : undefined
      },
      refetchQueries: [
        { query: GET_ALL_EMPLOYEES_QUERY },
        { query: GET_EMPLOYEE_BY_ID_QUERY, variables: { id } }
      ],
      awaitRefetchQueries: true
    }).pipe(map((result) => result.data?.updateEmployee as Employee));
  }

  deleteEmployee(id: string): Observable<boolean> {
    return this.apollo.mutate<MutationResponse>({
      mutation: DELETE_EMPLOYEE_MUTATION,
      variables: { id },
      refetchQueries: [{ query: GET_ALL_EMPLOYEES_QUERY }],
      awaitRefetchQueries: true
    }).pipe(map((result) => !!result.data?.deleteEmployee));
  }
}
