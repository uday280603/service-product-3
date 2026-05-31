import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ProductDashboardComponent } from './shared/component/product-dashboard/product-dashboard.component';
import { ProductTableComponent } from './shared/component/product-table/product-table.component';
import { ProductFormComponent } from './shared/component/product-form/product-form.component';
import { GetconfirmComponent } from './shared/component/getconfirm/getconfirm.component';
import { FormsModule } from '@angular/forms';
import { MaterialModule } from './shared/module/material.module';

@NgModule({
  declarations: [
    AppComponent,
    ProductDashboardComponent,
    ProductTableComponent,
    ProductFormComponent,
    GetconfirmComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
    MaterialModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
