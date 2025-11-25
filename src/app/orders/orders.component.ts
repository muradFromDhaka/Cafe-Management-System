import { Component, OnInit } from '@angular/core';

interface Order {
  id: number;
  customerName: string;
  items: string;
  total: number;
  status: 'pending' | 'preparing' | 'ready' | 'completed';
  orderTime: Date;
  tableNumber?: number;
}

interface StatusFilter {
  value: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.scss']
})
export class OrdersComponent implements OnInit {
  orders: Order[] = [];
  filteredOrders: Order[] = [];
  statusFilter: string = 'all';
  searchTerm: string = '';
  currentTime: Date = new Date();

  // Status filters with online icons
  statusFilters: StatusFilter[] = [
    { value: 'all', label: 'All', icon: 'https://img.icons8.com/ios/50/000000/stack-of-photos.png' },
    { value: 'pending', label: 'Pending', icon: 'https://img.icons8.com/color/48/000000/time.png' },
    { value: 'preparing', label: 'Preparing', icon: 'https://img.icons8.com/color/48/000000/chef.png' },
    { value: 'ready', label: 'Ready', icon: 'https://img.icons8.com/color/48/000000/checked.png' },
    { value: 'completed', label: 'Completed', icon: 'https://img.icons8.com/color/48/000000/ok.png' }
  ];

  ngOnInit() {
    this.loadOrders();
    this.updateCurrentTime();
  }

  loadOrders() {
    this.orders = [
      {
        id: 1001,
        customerName: 'John Doe',
        items: 'Cappuccino × 2, Croissant × 1',
        total: 12.50,
        status: 'completed',
        orderTime: new Date('2024-01-15T10:30:00'),
        tableNumber: 5
      },
      {
        id: 1002,
        customerName: 'Jane Smith',
        items: 'Latte × 1, Muffin × 1',
        total: 8.75,
        status: 'preparing',
        orderTime: new Date('2024-01-15T11:15:00'),
        tableNumber: 3
      },
      {
        id: 1003,
        customerName: 'Mike Johnson',
        items: 'Espresso × 1, Sandwich × 1',
        total: 9.25,
        status: 'pending',
        orderTime: new Date('2024-01-15T11:45:00')
      },
      {
        id: 1004,
        customerName: 'Sarah Wilson',
        items: 'Tea × 2, Cookie × 2',
        total: 7.50,
        status: 'ready',
        orderTime: new Date('2024-01-15T12:00:00'),
        tableNumber: 8
      },
      {
        id: 1005,
        customerName: 'David Brown',
        items: 'Cold Brew × 1, Cake × 1',
        total: 11.00,
        status: 'preparing',
        orderTime: new Date('2024-01-15T12:30:00'),
        tableNumber: 2
      }
    ];
    this.filteredOrders = [...this.orders];
  }

  filterOrders() {
    this.filteredOrders = this.orders.filter(order => {
      const matchesStatus = this.statusFilter === 'all' || order.status === this.statusFilter;
      const matchesSearch = order.customerName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                          order.items.toLowerCase().includes(this.searchTerm.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }

  setStatusFilter(status: string) {
    this.statusFilter = status;
    this.filterOrders();
  }

  onStatusChange(order: Order, newStatus: Order['status']) {
    order.status = newStatus;
    this.filterOrders();
  }

  getOrdersCount(): number {
    return this.orders.length;
  }

  getTotalRevenue(): number {
    return this.orders.reduce((sum, order) => sum + order.total, 0);
  }

  getPendingOrdersCount(): number {
    return this.orders.filter(o => o.status === 'pending').length;
  }

  getPreparingOrdersCount(): number {
    return this.orders.filter(o => o.status === 'preparing').length;
  }

  // Customer avatars from online source
  getCustomerAvatar(customerName: string): string {
    const avatars = [
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face'
    ];
    const index = customerName.length % avatars.length;
    return avatars[index];
  }

  // Item icons as emojis (no images needed)
  getItemIcons(items: string): string[] {
    const iconMap: { [key: string]: string } = {
      'cappuccino': '☕',
      'latte': '🥛',
      'espresso': '⚫',
      'croissant': '🥐',
      'muffin': '🧁',
      'sandwich': '🥪',
      'tea': '🍵',
      'cookie': '🍪',
      'cake': '🍰',
      'cold brew': '🧊',
      'coffee': '☕',
      'bread': '🍞'
    };

    return items.split(',')
      .map(item => item.trim().toLowerCase().split('×')[0].trim())
      .map(item => iconMap[item] || '📦')
      .slice(0, 3);
  }

  // Status icons from online source
  getStatusIcon(status: string): string {
    const iconMap = {
      pending: 'https://img.icons8.com/color/48/000000/time.png',
      preparing: 'https://img.icons8.com/color/48/000000/chef.png',
      ready: 'https://img.icons8.com/color/48/000000/checked.png',
      completed: 'https://img.icons8.com/color/48/000000/ok.png'
    };
    return iconMap[status as keyof typeof iconMap];
  }

  // Action methods
  viewOrderDetails(order: Order) {
    console.log('Viewing order details:', order);
    alert(`Order Details:\nID: ${order.id}\nCustomer: ${order.customerName}\nItems: ${order.items}\nTotal: $${order.total}\nStatus: ${order.status}`);
  }

  editOrder(order: Order) {
    console.log('Editing order:', order);
    const newItems = prompt('Edit order items:', order.items);
    if (newItems) {
      order.items = newItems;
    }
  }

  printReceipt(order: Order) {
    console.log('Printing receipt for order:', order);
    alert(`Printing receipt for Order #${order.id}`);
  }

  createNewOrder() {
    console.log('Creating new order');
    const newOrder: Order = {
      id: Math.max(...this.orders.map(o => o.id)) + 1,
      customerName: 'New Customer',
      items: 'Coffee × 1',
      total: 4.50,
      status: 'pending',
      orderTime: new Date()
    };
    this.orders.unshift(newOrder);
    this.filterOrders();
  }

  printAllOrders() {
    console.log('Printing all orders');
    alert('Printing all current orders...');
  }

  exportOrders() {
    console.log('Exporting orders data');
    const data = JSON.stringify(this.orders, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'orders-export.json';
    link.click();
    URL.revokeObjectURL(url);
  }

  // Footer action methods
  generateDailyReport() {
    console.log('Generating daily report');
    alert('Generating daily sales report...');
  }

  generateSalesReport() {
    console.log('Generating sales report');
    alert('Generating sales performance report...');
  }

  viewKitchenQueue() {
    console.log('Viewing kitchen queue');
    const preparingOrders = this.orders.filter(o => o.status === 'preparing');
    alert(`Kitchen Queue: ${preparingOrders.length} orders being prepared`);
  }

  openHelpCenter() {
    console.log('Opening help center');
    window.open('https://help.brewbites.com', '_blank');
  }

  openSystemGuide() {
    console.log('Opening system guide');
    alert('Opening system user guide...');
  }

  openFeedback() {
    console.log('Opening feedback');
    const feedback = prompt('Please provide your feedback:');
    if (feedback) {
      alert('Thank you for your feedback!');
    }
  }

  private updateCurrentTime() {
    setInterval(() => {
      this.currentTime = new Date();
    }, 60000); // Update every minute
  }
}