import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Employee, EmployeesResponse } from '../models/employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private mockEmployees: Employee[] = [
    {
      id: 1,
      name: 'Shawn Stone',
      position: 'UI/UX Designer',
      department: 'Design',
      avatar: 'assets/avatars/shawn.jpg',
      status: 'online',
      stats: { working: 0, tasks: 16, completed: 6 },
      email: 'shawn@company.com',
      joinDate: new Date('2023-01-15')
    },
    {
      id: 2,
      name: 'Randy Delgado',
      position: 'UI/UX Designer',
      department: 'Design',
      avatar: 'assets/avatars/randy.jpg',
      status: 'away',
      stats: { working: 1, tasks: 20, completed: 2 },
      email: 'randy@company.com',
      joinDate: new Date('2022-08-20')
    },
    {
      id: 3,
      name: 'Emily Tyler',
      position: 'Copywriter',
      department: 'Marketing',
      avatar: 'assets/avatars/emily.jpg',
      status: 'online',
      stats: { working: 0, tasks: 20, completed: 2 },
      email: 'emily@company.com',
      joinDate: new Date('2023-03-10')
    },
    {
      id: 4,
      name: 'Louis Castro',
      position: 'Copywriter',
      department: 'Marketing',
      avatar: 'assets/avatars/louis.jpg',
      status: 'online',
      stats: { working: 1, tasks: 20, completed: 2 },
      email: 'louis@company.com',
      joinDate: new Date('2022-11-05')
    },
    {
      id: 5,
      name: 'Millie Harvey',
      position: 'Android Developer',
      department: 'Development',
      avatar: 'assets/avatars/millie.jpg',
      status: 'away',
      stats: { working: 1, tasks: 14, completed: 3 },
      email: 'millie@company.com',
      joinDate: new Date('2023-02-28')
    },
    {
      id: 6,
      name: 'Ethel Weber',
      position: 'Copywriter',
      department: 'Marketing',
      avatar: 'assets/avatars/ethel.jpg',
      status: 'online',
      stats: { working: 0, tasks: 8, completed: 6 },
      email: 'ethel@company.com',
      joinDate: new Date('2022-12-12')
    },
    {
      id: 7,
      name: 'Charlie Palmer',
      position: 'Copywriter',
      department: 'Marketing',
      avatar: 'assets/avatars/charlie.jpg',
      status: 'online',
      stats: { working: 1, tasks: 20, completed: 2 },
      email: 'charlie@company.com',
      joinDate: new Date('2023-04-18')
    },
    {
      id: 8,
      name: 'Pearl Sims',
      position: 'Project Manager',
      department: 'Management',
      avatar: 'assets/avatars/pearl.jpg',
      status: 'online',
      stats: { working: 0, tasks: 4, completed: 6 },
      email: 'pearl@company.com',
      joinDate: new Date('2022-09-30')
    }
  ];

  getEmployees(page: number = 1, limit: number = 8, search?: string): Observable<EmployeesResponse> {
    let filteredEmployees = this.mockEmployees;

    if (search) {
      filteredEmployees = this.mockEmployees.filter(emp => 
        emp.name.toLowerCase().includes(search.toLowerCase()) ||
        emp.position.toLowerCase().includes(search.toLowerCase()) ||
        emp.department.toLowerCase().includes(search.toLowerCase())
      );
    }

    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedEmployees = filteredEmployees.slice(startIndex, endIndex);

    return of({
      employees: paginatedEmployees,
      total: filteredEmployees.length,
      currentPage: page,
      totalPages: Math.ceil(filteredEmployees.length / limit)
    });
  }

  getEmployeeById(id: number): Observable<Employee | undefined> {
    return of(this.mockEmployees.find(emp => emp.id === id));
  }
}
