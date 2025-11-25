import { Component } from '@angular/core';

interface Staff {
  id: number;
  name: string;
  role: string;
}

interface RoleFilter {
  label: string;
  value: string;
  icon: string;
}

@Component({
  selector: 'app-staff',
  templateUrl: './staff.component.html',
  styleUrls: ['./staff.component.scss']
})
export class StaffComponent {
  staffList: Staff[] = [
    { id: 1, name: 'Rahim', role: 'Barista' },
    { id: 2, name: 'Karim', role: 'Chef' },
    { id: 3, name: 'Sonia', role: 'Manager' }
  ];

  filteredStaff: Staff[] = [];
  searchTerm: string = '';
  roleFilter: string = 'all';
  currentTime: Date = new Date();

  roleFilters: RoleFilter[] = [
    { label: 'All Staff', value: 'all', icon: 'https://img.icons8.com/color/24/000000/conference.png' },
    { label: 'Baristas', value: 'Barista', icon: 'https://img.icons8.com/color/24/000000/barista.png' },
    { label: 'Chefs', value: 'Chef', icon: 'https://img.icons8.com/color/24/000000/chef.png' },
    { label: 'Managers', value: 'Manager', icon: 'https://img.icons8.com/color/24/000000/manager.png' },
    { label: 'Waiters', value: 'Waiter', icon: 'https://img.icons8.com/color/24/000000/waiter.png' }
  ];

  ngOnInit() {
    this.filterStaff();
    this.updateCurrentTime();
  }

  // Filtering methods
  filterStaff() {
    this.filteredStaff = this.staffList.filter(staff => {
      const matchesSearch = this.searchTerm === '' || 
        staff.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        staff.role.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      const matchesRole = this.roleFilter === 'all' || staff.role === this.roleFilter;
      
      return matchesSearch && matchesRole;
    });
  }

  setRoleFilter(role: string) {
    this.roleFilter = role;
    this.filterStaff();
  }

  // Statistics methods
  getRoleCount(role: string): number {
    return this.staffList.filter(staff => staff.role === role).length;
  }

  getOnDutyCount(): number {
    // Mock data - in real app, this would check actual schedules
    return Math.floor(this.staffList.length * 0.6); // 60% on duty
  }

  // UI Helper methods
  getStaffAvatar(name: string): string {
    const avatars = [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face'
    ];
    const index = name.length % avatars.length;
    return avatars[index];
  }

  getStaffStatus(staffId: number): string {
    // Mock status - in real app, this would check actual schedule
    const statuses = ['online', 'offline', 'break'];
    return statuses[staffId % statuses.length];
  }

  getCurrentShift(staffId: number): string {
    const shifts = ['Morning (6AM-2PM)', 'Afternoon (2PM-10PM)', 'Night (10PM-6AM)'];
    return shifts[staffId % shifts.length];
  }

  getStaffContact(staffId: number): string {
    return `+1 (555) ${100 + staffId}-${1000 + staffId}`;
  }

  getPerformanceRating(staffId: number): number {
    // Mock performance rating
    return 3 + (staffId % 3); // Returns 3, 4, or 5
  }

  getStarArray(rating: number): number[] {
    return [1, 2, 3, 4, 5];
  }

  getHoursWorked(staffId: number): number {
    // Mock hours worked
    return 35 + (staffId * 2);
  }

  // Action methods
  addStaff() {
    const newId = this.staffList.length + 1;
    this.staffList.push({ id: newId, name: `New Staff ${newId}`, role: 'Waiter' });
    this.filterStaff();
  }

  editStaff(staff: Staff) {
    const newName = prompt('Enter staff name:', staff.name);
    const newRole = prompt('Enter staff role:', staff.role);
    
    if (newName && newRole) {
      staff.name = newName;
      staff.role = newRole;
    }
  }

  viewSchedule(staff: Staff) {
    console.log('View schedule for:', staff.name);
    // Implement schedule view
  }

  showMoreActions(staff: Staff) {
    console.log('More actions for:', staff.name);
    // Implement more actions menu
  }

  // Quick Actions
  manageSchedule() {
    console.log('Managing staff schedule...');
    // Implement schedule management
  }

  processPayroll() {
    console.log('Processing payroll...');
    // Implement payroll processing
  }

  generateReports() {
    console.log('Generating staff reports...');
    // Implement report generation
  }

  // Footer Actions
  viewAllSchedules() {
    console.log('Viewing all schedules...');
  }

  viewTimeSheets() {
    console.log('Viewing time sheets...');
  }

  viewPerformance() {
    console.log('Viewing performance reviews...');
  }

  openHRPortal() {
    console.log('Opening HR portal...');
  }

  openTraining() {
    console.log('Opening training portal...');
  }

  openHelp() {
    console.log('Opening help center...');
  }

  private updateCurrentTime() {
    setInterval(() => {
      this.currentTime = new Date();
    }, 60000);
  }
}