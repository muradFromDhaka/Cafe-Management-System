import { Component } from '@angular/core';

interface StockItem {
  name: string;
  quantity: number;
}

@Component({
  selector: 'app-inventory',
  templateUrl: './inventory.component.html',
  styleUrls: ['./inventory.component.scss']
})
export class InventoryComponent {
  inventory: StockItem[] = [
    { name: 'Coffee Beans', quantity: 50 },
    { name: 'Milk', quantity: 20 },
    { name: 'Sugar', quantity: 30 }
  ];

  currentTime: Date = new Date();

  // Statistics Methods
  getTotalQuantity(): number {
    return this.inventory.reduce((total, item) => total + item.quantity, 0);
  }

  getLowStockCount(): number {
    return this.inventory.filter(item => item.quantity < 25).length;
  }

  getGoodStockCount(): number {
    return this.inventory.filter(item => item.quantity >= 25).length;
  }

  getCriticalStockCount(): number {
    return this.inventory.filter(item => item.quantity < 10).length;
  }

  getAverageStock(): number {
    return this.inventory.length > 0 ? Math.round(this.getTotalQuantity() / this.inventory.length) : 0;
  }

  // UI Helper Methods
  getItemImage(itemName: string): string {
    const images: { [key: string]: string } = {
      'Coffee Beans': 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?w=150&h=150&fit=crop',
      'Milk': 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=150&h=150&fit=crop',
      'Sugar': 'https://images.unsplash.com/photo-1585355861585-3016ef2d469d?w=150&h=150&fit=crop',
      'New Item': 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=150&h=150&fit=crop'
    };
    return images[itemName] || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=150&h=150&fit=crop';
  }

  getStockStatus(quantity: number): string {
    if (quantity >= 25) return 'good';
    if (quantity >= 10) return 'low';
    return 'critical';
  }

  getStatusIcon(quantity: number): string {
    const status = this.getStockStatus(quantity);
    const icons: { [key: string]: string } = {
      'good': 'https://img.icons8.com/color/24/000000/ok.png',
      'low': 'https://img.icons8.com/color/24/000000/low-connection.png',
      'critical': 'https://img.icons8.com/color/24/000000/high-priority.png'
    };
    return icons[status];
  }

  getStockPercentage(quantity: number): number {
    const maxStock = 50; // Assuming 50 as max for percentage calculation
    return Math.min((quantity / maxStock) * 100, 100);
  }

  getStockLevelText(quantity: number): string {
    if (quantity >= 40) return 'Excellent';
    if (quantity >= 25) return 'Good';
    if (quantity >= 15) return 'Low';
    return 'Critical';
  }

  // Action Methods
  addItem() {
    this.inventory.push({ name: 'New Item', quantity: 10 });
  }

  increaseQuantity(item: StockItem) {
    item.quantity += 1;
  }

  decreaseQuantity(item: StockItem) {
    if (item.quantity > 0) {
      item.quantity = Math.max(0, item.quantity - 1);
    }
  }

  editItem(item: StockItem) {
    const newName = prompt('Enter new item name:', item.name);
    if (newName) {
      item.name = newName;
    }
  }

  deleteItem(item: StockItem) {
    if (confirm(`Are you sure you want to delete ${item.name}?`)) {
      this.inventory = this.inventory.filter(i => i !== item);
    }
  }

  // Quick Actions
  restockAll() {
    this.inventory.forEach(item => {
      item.quantity += 10;
    });
  }

  exportInventory() {
    console.log('Exporting inventory data...');
    // Implement export functionality
  }

  generateReport() {
    console.log('Generating inventory report...');
    // Implement report generation
  }

  // Footer Actions
  viewStockHistory() {
    console.log('Viewing stock history...');
  }

  viewSuppliers() {
    console.log('Viewing suppliers...');
  }

  viewCategories() {
    console.log('Viewing categories...');
  }

  openPrivacyPolicy() {
    console.log('Opening privacy policy...');
  }

  openTerms() {
    console.log('Opening terms of service...');
  }

  constructor() {
    // Update time every minute
    setInterval(() => {
      this.currentTime = new Date();
    }, 60000);
  }
}