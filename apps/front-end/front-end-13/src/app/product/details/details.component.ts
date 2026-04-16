import { Component } from '@angular/core';
import { Product } from '../models/product';
import { ActivatedRoute } from '@angular/router';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-detalhes',
  templateUrl: './details.component.html'
})
export class DetailsComponent {

  images: string = environment.imagesUrl;
  product: Product;

  constructor(private route: ActivatedRoute) {

    this.product = this.route.snapshot.data['product'];
  }

}
