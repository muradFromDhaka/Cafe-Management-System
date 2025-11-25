import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';  // <-- ngModel জন্য FormsModule

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { OrdersComponent } from './orders/orders.component';
import { NavbarComponent } from './shared/navbar/navbar.component';
import { InventoryComponent } from './inventory/inventory.component';
import { StaffComponent } from './staff/staff.component';
import { LoginComponent } from './login/login.component';
import { ManuViewComponent } from './productsManu/manu-view/manu-view.component';
import { ManuListComponent } from './productsManu/manu-list/manu-list.component';
import { ManuFormComponent } from './productsManu/manu-form/manu-form.component';
import { ManuComponent } from './productsManu/manu/manu.component';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    OrdersComponent,
    NavbarComponent,
    InventoryComponent,
    StaffComponent,
    LoginComponent,
    ManuViewComponent,
    ManuListComponent,
    ManuFormComponent,
    ManuComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,       // <-- ngModel এর জন্য add করা হয়েছে
    AppRoutingModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
