import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Menu } from 'src/app/models/menu.model';
import { ProductManuService } from 'src/app/services/product-manu.service';

@Component({
  selector: 'app-manu-list',
  templateUrl: './manu-list.component.html',
  styleUrls: ['./manu-list.component.scss'],
})
export class ManuListComponent implements OnInit {
  manuList!: Menu[];
  id!: string | null;

  constructor(private router: Router, private service: ProductManuService) {}

  ngOnInit(): void {
    this.loadMenu();
  }

  loadMenu() {
    this.service.getAllMenu().subscribe((value) => (this.manuList = value));
  }

  deleteMenu(id: any) {
    if (confirm('Are you sure you want to delete this menu?')) {
      this.service.deleteMenu(id).subscribe(() => this.loadMenu());
    }
  }
}
