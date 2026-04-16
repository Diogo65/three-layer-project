import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../services/product.service';

import { ToastrService } from 'ngx-toastr';

import { Product } from '../models/product';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-excluir',
  templateUrl: './delete.component.html'
})
export class DeleteComponent  {

  images: string = environment.imagesUrl;
  product: Product;

  constructor(private produtoService: ProductService,
    private route: ActivatedRoute,
    private router: Router,
    private toastr: ToastrService) {

    this.product = this.route.snapshot.data['product'];
  }

  public deleteProduct() {
    this.produtoService.deleteProduct(this.product.id)
      .subscribe(
      event => { this.successDelete(event) },
      ()     => { this.fail() }
      );
  }

  public successDelete(evento: any) {

    const toast = this.toastr.success('Produto excluido com Sucesso!', 'Good bye :D');
    if (toast) {
      toast.onHidden.subscribe(() => {
        this.router.navigate(['/products/list-all']);
      });
    }
  }

  public fail() {
    this.toastr.error('Houve um erro no processamento!', 'Ops! :(');
  }
}

