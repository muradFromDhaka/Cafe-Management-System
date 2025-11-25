import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

interface Order {
  id: string;
  customerName: string;
  customerAvatar: string;
  items: string;
  amount: number;
  time: string;
  status: 'pending' | 'preparing' | 'ready' | 'completed';
}

interface PopularItem {
  name: string;
  image: string;
  sales: number;
  revenue: number;
  percentage: number;
  trend: 'up' | 'down' | 'stable';
}

interface StaffMember {
  name: string;
  role: string;
  avatar: string;
  status: 'online' | 'offline' | 'break';
  orders: number;
  startTime: string;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  currentTime: Date = new Date();
  
  recentOrders: Order[] = [
    {
      id: '0012',
      customerName: 'John Doe',
      customerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face',
      items: '2x Cappuccino, 1x Croissant',
      amount: 12.50,
      time: '10:25 AM',
      status: 'preparing'
    },
    {
      id: '0011',
      customerName: 'Jane Smith',
      customerAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=60&h=60&fit=crop&crop=face',
      items: '1x Latte, 1x Sandwich',
      amount: 8.75,
      time: '10:15 AM',
      status: 'ready'
    },
    {
      id: '0010',
      customerName: 'Mike Johnson',
      customerAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&crop=face',
      items: '3x Espresso, 2x Cookies',
      amount: 9.25,
      time: '10:05 AM',
      status: 'completed'
    }
  ];

  popularItems: PopularItem[] = [
    {
      name: 'Cappuccino',
      image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=80&h=80&fit=crop',
      sales: 28,
      revenue: 126.00,
      percentage: 22,
      trend: 'up'
    },
    {
      name: 'Croissant',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=80&h=80&fit=crop',
      sales: 22,
      revenue: 55.00,
      percentage: 18,
      trend: 'up'
    },
    {
      name: 'Latte',
      image: 'https://images.unsplash.com/photo-1561047029-3000c68339ca?w=80&h=80&fit=crop',
      sales: 18,
      revenue: 85.50,
      percentage: 15,
      trend: 'stable'
    }
  ];

  staffMembers: StaffMember[] = [
    {
      name: 'John Smith',
      role: 'Barista',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face',
      status: 'online',
      orders: 15,
      startTime: '6:00 AM'
    },
    {
      name: 'Sarah Johnson',
      role: 'Cashier',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=60&h=60&fit=crop&crop=face',
      status: 'online',
      orders: 12,
      startTime: '7:00 AM'
    },
    {
      name: 'Mike Wilson',
      role: 'Chef',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&crop=face',
      status: 'break',
      orders: 8,
      startTime: '8:00 AM'
    }
  ];

  constructor(private router: Router) {}

  ngOnInit() {
    this.updateCurrentTime();
  }

  // Statistics Methods
  getTodayOrders(): number {
    return 42;
  }

  getTodayRevenue(): number {
    return 1247.50;
  }

  getCurrentCustomers(): number {
    return 18;
  }

  getPendingOrders(): number {
    return 3;
  }

  getOnlineStaff(): number {
    return this.staffMembers.filter(staff => staff.status === 'online').length;
  }

  getTotalSales(): number {
    return this.popularItems.reduce((total, item) => total + item.sales, 0);
  }

  getTopSeller(): string {
    return this.popularItems[0].name;
  }

  // Action Methods
  createNewOrder() {
    this.router.navigate(['/orders']);
    console.log('Creating new order...');
  }

  navigateToMenu() {
    this.router.navigate(['/menu']);
  }

  viewReports() {
    console.log('Viewing reports...');
  }

  viewStaffSchedule() {
    this.router.navigate(['/staff']);
  }

  onTimeFilterChange(event: any) {
    console.log('Time filter changed:', event.target.value);
  }

  refreshData() {
    console.log('Refreshing data...');
    this.currentTime = new Date();
  }

  quickAction(action: string) {
    console.log('Quick action:', action);
  }

  contactStaff(staff: StaffMember) {
    console.log('Contacting staff:', staff.name);
  }

  emergencyContact() {
    console.log('Emergency contact requested');
    alert('Emergency support team has been notified!');
  }

  getTrendIcon(trend: string): string {
    const icons = {
      up: 'https://img.icons8.com/color/24/000000/up-right-arrow.png',
      down: 'https://img.icons8.com/color/24/000000/down-right-arrow.png',
      stable: 'https://img.icons8.com/color/24/000000/right-arrow.png'
    };
    return icons[trend as keyof typeof icons];
  }

  private updateCurrentTime() {
    setInterval(() => {
      this.currentTime = new Date();
    }, 60000);
  }
}