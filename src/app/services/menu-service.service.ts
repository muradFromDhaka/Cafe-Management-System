// import { Injectable } from '@angular/core';
// // model path ঠিক করতে হবে
// import { BehaviorSubject, Observable } from 'rxjs';
// import { MenuItem } from '../models/menu.model';

// @Injectable({
//   providedIn: 'root'
// })
// export class MenuService {

//   private menuItems: MenuItem[] = [
//     { id: 1, name: 'Espresso', description: 'Rich coffee', price: 3.5, category: 'coffee', image: '', available: true },
//     { id: 2, name: 'Cappuccino', description: 'Steamed milk', price: 4.5, category: 'coffee', image: '', available: true }
//   ];

//   private menuSubject: BehaviorSubject<MenuItem[]> = new BehaviorSubject<MenuItem[]>(this.menuItems);
//   menu$: Observable<MenuItem[]> = this.menuSubject.asObservable();

//   constructor() { }

//   /** CREATE */
//   addMenuItem(item: MenuItem) {
//     item.id = this.menuItems.length ? Math.max(...this.menuItems.map(i => i.id)) + 1 : 1;
//     this.menuItems.push(item);
//     this.menuSubject.next(this.menuItems);
//   }

//   /** READ */
//   getMenuItems(): MenuItem[] {
//     return [...this.menuItems];
//   }

//   getMenuItemById(id: number): MenuItem | undefined {
//     return this.menuItems.find(item => item.id === id);
//   }

//   /** UPDATE */
//   updateMenuItem(updatedItem: MenuItem) {
//     const index = this.menuItems.findIndex(item => item.id === updatedItem.id);
//     if (index !== -1) {
//       this.menuItems[index] = { ...updatedItem }; // safer copy
//       this.menuSubject.next(this.menuItems);
//     }
//   }

//   /** DELETE */
//   deleteMenuItem(id: number) {
//     this.menuItems = this.menuItems.filter(item => item.id !== id);
//     this.menuSubject.next(this.menuItems);
//   }
// }
