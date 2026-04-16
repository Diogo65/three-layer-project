import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { TextMaskModule } from 'angular2-text-mask';
import { NgxSpinnerModule } from "ngx-spinner";
import { ImageCropperModule } from 'ngx-image-cropper';

import { ProductRoutingModule } from './product.route';
import { ProductAppComponent } from './product.app.component';
import { ListComponent } from './list/list.component';
import { NewComponent } from './new/new.component';
import { EditComponent } from './edit/edit.component';
import { DeleteComponent } from './delete/delete.component';
import { DetailsComponent } from './details/details.component';
import { ProductService } from './services/product.service';
import { ProductResolve } from './services/product.resolve';
import { ProductGuard } from './services/product.guard';

@NgModule({
  declarations: [
    ProductAppComponent,
    ListComponent,
    NewComponent,
    EditComponent,
    DeleteComponent,
    DetailsComponent
  ],
  imports: [
    CommonModule,
    ProductRoutingModule,
    TextMaskModule,
    NgxSpinnerModule,
    FormsModule,
    ReactiveFormsModule,
    ImageCropperModule
  ],
  providers: [
    ProductService,
    ProductResolve,
    ProductGuard
  ]
})
export class ProductModule { }
