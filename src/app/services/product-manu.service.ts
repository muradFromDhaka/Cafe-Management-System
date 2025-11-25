import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Menu } from '../models/menu.model';

@Injectable({
  providedIn: 'root'
})
export class ProductManuService {

  private baseUrl = 'http://localhost:3000/productMenu'; // your backend URL

  constructor(private http: HttpClient) { }

  // =============================
  // 1. Get all menu items
  // =============================
  getAllMenu(): Observable<Menu[]> {
    return this.http.get<Menu[]>(`${this.baseUrl}`);
  }


    // =============================
  // 5. Get menu item by ID (optional)
  // =============================
  getMenuById(id: any): Observable<Menu> {
    return this.http.get<Menu>(`${this.baseUrl}/${id}`);
  }

  // =============================
  // 2. Add new menu item
  // =============================
  addMenu(menuData: Menu): Observable<Menu> {
    return this.http.post<Menu>(`${this.baseUrl}`, menuData);
  }

  // =============================
  // 3. Update menu item
  // =============================
  updateMenu(id: any, menuData: Menu): Observable<Menu> {
    return this.http.put<Menu>(`${this.baseUrl}/${id}`, menuData);
  }

  // =============================
  // 4. Delete menu item
  // =============================
  deleteMenu(id: any): Observable<Menu> {
    return this.http.delete<Menu>(`${this.baseUrl}/${id}`);
  }


}
