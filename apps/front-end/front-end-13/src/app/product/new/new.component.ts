import { Component, OnInit, ViewChildren, ElementRef } from '@angular/core';
import { FormBuilder, Validators, FormControlName } from '@angular/forms';
import { Router } from '@angular/router';

import { Observable, fromEvent, merge } from 'rxjs';

import { ToastrService } from 'ngx-toastr';
import { ImageCroppedEvent, ImageTransform, Dimensions } from 'ngx-image-cropper';

import { ProductService } from '../services/product.service';
import { CurrencyUtils } from 'src/app/utils/currency-utils';
import { ProductBaseComponent } from '../product-form.base.component';
import { Product } from '../models/product';


@Component({
  selector: 'app-novo',
  templateUrl: './new.component.html'
})
export class NewComponent extends ProductBaseComponent implements OnInit {

  @ViewChildren(FormControlName, { read: ElementRef }) formInputElements: ElementRef[];

  // propriedades para o cropper
  // npm install ngx-image-cropper
  imageChangedEvent: any = '';
  croppedImage: any = '';
  canvasRotation = 0;
  rotation = 0;
  scale = 1;
  showCropper = false;
  containWithinAspectRatio = false;
  transform: ImageTransform = {};
  imageURL: string;
  imageName: string;

  imageBase64: any; 

  constructor(private fb: FormBuilder,
    private produtoService: ProductService,
    private router: Router,
    private toastr: ToastrService) { super(); }

  ngOnInit(): void {

    this.produtoService.getSuppliers()
      .subscribe(
        suppliers => this.suppliers = suppliers);

    this.productForm = this.fb.group({
      supplierId: ['', [Validators.required]],
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(200)]],
      description: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(1000)]],
      imageUpload: '',
      image: '',
      value: ['', [Validators.required]],
      active: [true]
    });
  }

  ngAfterViewInit(): void {
    super.configureFormValidation(this.formInputElements);
  }

  addProduct() {
    if (this.productForm.dirty && this.productForm.valid) {
      this.product = Object.assign({}, this.product, this.productForm.value);

      const supplierId = this.productForm.get('supplierId')?.value;
      const supplier = this.suppliers?.find(s => s.id === supplierId);
      this.product.supplierName = supplier?.name;

      // Upload usando o plugin crooped base64 ---------------------------
      this.product.image = this.imageName;
      this.product.value = CurrencyUtils.StringToDecimal(this.product.value);
      this.product.imageUpload = this.croppedImage.split(',')[1];
      this.produtoService.registerProduct(this.product)
        .subscribe({
          next: (sucesso: any) => { this.ProcessSuccess(sucesso) },
          error: (falha: any) => { this.processFailure(falha) }
        });

      this.changesNotSaved = false;
    }
  }

  ProcessSuccess(response: any) {
    this.productForm.reset();
    this.errors = [];

    let toast = this.toastr.success('Produto cadastrado com sucesso!', 'Sucesso!');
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

  //#region Upload de Imagem com Cropper -----------------------
  fileChangeEvent(event: any): void {
    this.imageChangedEvent = event;
    this.imageName = event.currentTarget.files[0].name;
  }
  imageCropped(event: ImageCroppedEvent) { // npm install ngx-image-cropper
    this.croppedImage = event.base64;
  }
  imageLoaded() { // npm install ngx-image-cropper
    this.showCropper = true;
  }
  cropperReady(sourceImageDimensions: Dimensions) { // npm install ngx-image-cropper
    console.log('Cropper ready', sourceImageDimensions);
  }
  loadImageFailed() {
    this.errors.push('O formato do arquivo ' + this.imageName + ' não é aceito.');
  }
}

