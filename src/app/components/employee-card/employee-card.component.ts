import { Component, Input } from '@angular/core';
import { Employee } from '../../../models/employee';

@Component({
  selector: 'app-employee-card',
  standalone: true,
  imports: [],
  templateUrl: './employee-card.component.html',
  styleUrls: ['./employee-card.component.css']
})
export class EmployeeCardComponent {
  @Input() employee!: Employee;

  constructor() {}

  getStatusClass(): string {
    return `status-${this.employee.status}`;
  }

  getDepartmentColor(): string {
    const colors: { [key: string]: string } = {
      'Design': '#e3f2fd',
      'Marketing': '#fff3e0',
      'Development': '#e8f5e8',
      'Management': '#fce4ec'
    };
    return colors[this.employee.department] || '#f5f5f5';
  }

  getDepartmentTextColor(): string {
    const colors: { [key: string]: string } = {
      'Design': '#1976d2',
      'Marketing': '#f57c00',
      'Development': '#388e3c',
      'Management': '#c2185b'
    };
    return colors[this.employee.department] || '#666';
  }

  onCardClick(): void {
    // TODO: Navigate to employee details
    console.log('Employee card clicked:', this.employee.name);
  }
}