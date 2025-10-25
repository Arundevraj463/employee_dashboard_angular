import { Component, OnInit } from '@angular/core';
import { Employee } from '../../../models/employee';
import { EmployeeService } from '../../../services/employee.service';
import { EmployeeCardComponent } from '../employee-card/employee-card.component';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { PaginationComponent } from '../pagination/pagination.component';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [EmployeeCardComponent,MatIconModule,CommonModule,PaginationComponent],
  templateUrl: './employees.component.html',
  styleUrls: ['./employees.component.css']
})
export class EmployeesComponent implements OnInit {
  employees: Employee[] = [];
  filteredEmployees: Employee[] = [];
  totalEmployees: number = 28;
  currentPage: number = 1;
  itemsPerPage: number = 8;
  activeView: 'list' | 'activity' = 'activity';
  searchQuery: string = '';
  isLoading: boolean = false;

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.isLoading = true;
    this.employeeService.getEmployees(this.currentPage, this.itemsPerPage, this.searchQuery)
      .subscribe({
        next: (response) => {
          this.employees = response.employees;
          this.filteredEmployees = response.employees;
          this.totalEmployees = response.total;
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error loading employees:', error);
          this.isLoading = false;
        }
      });
  }

  setView(view: 'list' | 'activity'): void {
    this.activeView = view;
  }

  onSearch(query: string): void {
    this.searchQuery = query;
    this.currentPage = 1; // Reset to first page when searching
    this.loadEmployees();
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.loadEmployees();
  }

  onAddEmployee(): void {
    // TODO: Implement add employee functionality
    console.log('Add employee clicked');
  }

  onFilterToggle(): void {
    // TODO: Implement filter functionality
    console.log('Filter toggle clicked');
  }

  trackByEmployee(index: number, employee: Employee): number {
    return employee.id;
  }
}