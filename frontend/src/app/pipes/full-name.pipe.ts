import { Pipe, PipeTransform } from '@angular/core';
import { Employee } from '../models/employee';

@Pipe({
  name: 'fullName'
})
export class FullNamePipe implements PipeTransform {
  transform(employee: Partial<Employee> | null | undefined): string {
    if (!employee) {
      return '';
    }

    return `${employee.firstName || ''} ${employee.lastName || ''}`.trim();
  }
}
