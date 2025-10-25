import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    MatDividerModule
  ],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  @Output() sidebarToggle = new EventEmitter<void>();

  currentUser = {
    name: 'Evan Yates',
    avatar: 'assets/images/current-user.jpg',
    notifications: 3
  };

  constructor() {}

  toggleSidebar(): void {
    this.sidebarToggle.emit();
  }

  onNotificationClick(): void {
    console.log('Notifications clicked');
    // TODO: Implement notifications dropdown
  }

  onProfileClick(): void {
    console.log('Profile clicked');
  }

  onLogout(): void {
    console.log('Logout clicked');
    // TODO: Implement logout logic
  }
}