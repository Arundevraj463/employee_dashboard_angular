import { Component, Output, EventEmitter, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [MatIconModule,CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  @Output() sidebarToggle = new EventEmitter<boolean>();
  
  isCollapsed: boolean = false;
  isMobileView: boolean = false;

  navigationItems = [
    { icon: 'dashboard', label: 'Dashboard', route: '/dashboard' },
    { icon: 'work', label: 'Projects', route: '/projects' },
    { icon: 'calendar_today', label: 'Calendar', route: '/calendar' },
    { icon: 'flight_takeoff', label: 'Vacations', route: '/vacations' },
    { icon: 'people', label: 'Employees', route: '/employees', active: true },
    { icon: 'message', label: 'Messenger', route: '/messenger' },
    { icon: 'info', label: 'Info Portal', route: '/info-portal' }
  ];

  constructor(private router: Router) {
    this.checkScreenSize();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any): void {
    this.checkScreenSize();
  }

  private checkScreenSize(): void {
    this.isMobileView = window.innerWidth <= 768;
    if (this.isMobileView) {
      this.isCollapsed = true;
    }
  }

  toggleSidebar(): void {
    this.isCollapsed = !this.isCollapsed;
    this.sidebarToggle.emit(this.isCollapsed);
  }

  navigateTo(route: string): void {
    // Update active state
    this.navigationItems.forEach(item => item.active = false);
    const selectedItem = this.navigationItems.find(item => item.route === route);
    if (selectedItem) {
      selectedItem.active = true;
    }

    this.router.navigate([route]);

    // Auto-collapse on mobile after navigation
    if (this.isMobileView) {
      this.isCollapsed = true;
    }
  }

  onSupportClick(): void {
    // TODO: Implement support functionality
    console.log('Support clicked');
  }

  onLogout(): void {
    // TODO: Implement logout functionality
    console.log('Logout clicked');
  }
}