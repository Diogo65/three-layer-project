import { Component, OnInit, ViewChildren, ElementRef } from '@angular/core';
import { FormBuilder, Validators, FormControlName } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';

import { ToastrService } from 'ngx-toastr';

import { ProductService } from '../services/product.service';
import { environment } from 'src/environments/environment';
import { CurrencyUtils } from 'src/app/utils/currency-utils';
import { ProductBaseComponent } from '../product-form.base.component';
import { Product } from '../models/product';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-editar',
  templateUrl: './edit.component.html'
})
export class EditComponent extends ProductBaseComponent implements OnInit {

  images: string = environment.imagesUrl;

  @ViewChildren(FormControlName, { read: ElementRef }) formInputElements: ElementRef[];

  iamgeForm: any;
  imageBase64: any;
  imagePreview: any;
  imageName: string;

  //  caminho da imagem para renderizar no preview no html
  imageOriginalSrc: string;

  constructor(private fb: FormBuilder,
    private productService  : ProductService,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: ToastrService) {

    super();
    this.product = this.route.snapshot.data['product'];
    this.iamgeForm = new FormData();
  }

  ngOnInit(): void {

    this.productService.getSuppliers()
      .subscribe(
        suppliers => this.suppliers = suppliers);

    this.productForm = this.fb.group({
      supplierId: ['', [Validators.required]],
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(200)]],
      description: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(1000)]],
      image: [''],
      value: ['', [Validators.required]],
      active: [0]
    });

    this.productForm.patchValue({
      supplierId: this.product.supplierId,
      id: this.product.id,
      name: this.product.name,
      description: this.product.description,
      active: this.product.active,
      value: CurrencyUtils.DecimalToString(this.product.value)
    });

    // utilizar o [src] na imagem para evitar que se perca após post
    this.imageOriginalSrc = this.images + this.product.image;
  }

  ngAfterViewInit(): void {
    super.configureFormValidation(this.formInputElements);
  }

  editProduct() {
      if (this.productForm.dirty && this.productForm.valid) {
      this.product = Object.assign({}, this.product, this.productForm.value);

      if (this.imageBase64) {
        this.product.imageUpload = this.imageBase64;
        this.product.image = this.imageName;
      }

      this.product.value = CurrencyUtils.StringToDecimal(this.product.value);
      this.productHandle(this.product)
        .subscribe({
          next: (success: any) => { this.processSuccess(success) },
          error: (fail: any) => { this.processFailure(fail) }
        });

      this.changesNotSaved = false;
    }
  }

  processSuccess(response: any) {
    this.productForm.reset();
    this.errors = [];

    let toast = this.toastr.success('Produto editado com sucesso!', 'Sucesso!');
    if (toast) {
      toast.onHidden.subscribe(() => {
        this.router.navigate(['/products/list-all']);
      });
    }
  }

  processFailure(fail: any) {
    this.errors = fail.error.errors;
    this.toastr.error('Ocorreu um erro!', 'Opa :(');
  }

   //#region Upload de Imagem Simples--------------------------
   productHandle(product: Product): Observable<Product> {

    if (this.imageBase64) {
      this.product.imageUpload = this.imageBase64;
      this.product.image = this.imageName;
    }

    return this.productService.updateProduct(product);
  }

  //Upload imagem FormBuilder
  productHandleAlternative(product: Product): Observable<Product> {

    let formdata = new FormData();
    product.image = this.imageName;
    product.imageUpload = null;

    formdata.append('product', JSON.stringify(product));
    formdata.append('imageUpload', this.iamgeForm, this.imageName);

    return this.productService.updateAlternativeProduct(formdata, product.id);
  }

  upload(file: any) {
    this.imageName = file[0].name;

    var reader = new FileReader();
    reader.onload = this.readerHandle.bind(this);
    reader.readAsBinaryString(file[0]);
  }

  readerHandle(readerEvt: any) {
    var binaryString = readerEvt.target.result;
    this.imageBase64 = btoa(binaryString);
    this.imagePreview = "data:image/jpeg;base64," + this.imageBase64;
  }
}

