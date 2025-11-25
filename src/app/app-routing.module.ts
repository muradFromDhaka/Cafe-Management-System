import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { OrdersComponent } from './orders/orders.component';
import { InventoryComponent } from './inventory/inventory.component';
import { StaffComponent } from './staff/staff.component';
import { LoginComponent } from './login/login.component';
import { ManuComponent } from './productsManu/manu/manu.component';
import { ManuListComponent } from './productsManu/manu-list/manu-list.component';
import { ManuFormComponent } from './productsManu/manu-form/manu-form.component';
import { ManuViewComponent } from './productsManu/manu-view/manu-view.component';

const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'orders', component: OrdersComponent },
  { path: 'inventory', component: InventoryComponent },
  { path: 'staff', component: StaffComponent },
  { path: 'login', component: LoginComponent },

  {
    path: 'menu', component: ManuComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'list' },
      { path: 'list', component: ManuListComponent },
      { path: 'form', component: ManuFormComponent },
      { path: 'edit/:id', component: ManuFormComponent },
      { path: 'view/:id', component: ManuViewComponent },
    ]
  },

  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
