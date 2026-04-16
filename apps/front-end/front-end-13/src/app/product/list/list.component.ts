import { Component, OnInit } from '@angular/core';
import { Product } from '../models/product';
import { ProductService } from '../services/product.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-lista',
  templateUrl: './list.component.html'
})
export class ListComponent implements OnInit {

  images: string = environment.imagesUrl;

  public products: Product[];
  errorMessage: string;

  constructor(private produtoService: ProductService) { }

  ngOnInit(): void {
    this.produtoService.getAll()
      .subscribe(
        products => this.products = products,
        error => this.errorMessage);
  }
}
