import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewComponent } from './new/new.component';
import { FormsModule, ReactiveFormsModule }   from '@angular/forms';
import { SupplierRoutingModule } from './supplier.route';
import { SupplierAppComponent } from './supplier.app.component';
import { ListComponent } from './list/list.component';
import { SupplierService } from './services/supplier.service';

import { TextMaskModule } from 'angular2-text-mask';
import { NgxSpinnerModule } from "ngx-spinner";

import { EditComponent } from './edit/edit.component';
import { DeleteComponent } from './delete/delete.component';
import { DetailsComponent } from './details/details.component';
import { SupplierResolve } from './services/supplier.resolve';
import { SupplierGuard } from './services/supplier.guard';
import { ProductsListComponent } from './products/products-list.component';

@NgModule({
  declarations: [
    SupplierAppComponent,
    NewComponent,
    ListComponent,
    EditComponent,
    DeleteComponent,
    DetailsComponent,
    ProductsListComponent
  ],
  imports: [
    CommonModule,
    SupplierRoutingModule,
    FormsModule,
    ReactiveFormsModule,    
    TextMaskModule,
    NgxSpinnerModule
  ],
  providers: [
    SupplierService,
    SupplierResolve,
    SupplierGuard
  ]
})
export class SupplierModule { }
