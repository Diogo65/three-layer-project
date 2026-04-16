import { Component, Input } from '@angular/core';
import { Product } from 'src/app/product/models/product';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'lista-produto',
  templateUrl: './products-list.component.html'
})
export class ProductsListComponent {

  images: string = environment.imagesUrl;

  @Input()
  products: Product[];
}