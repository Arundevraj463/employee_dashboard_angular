export interface Employee {
  id: number;
  name: string;
  position: string;
  department: string;
  avatar: string;
  status: 'online' | 'offline' | 'away';
  stats: {
    working: number;
    tasks: number;
    completed: number;
  };
  email: string;
  joinDate: Date;
}

export interface EmployeesResponse {
  employees: Employee[];
  total: number;
  currentPage: number;
  totalPages: number;
}