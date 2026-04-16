import { Component } from '@angular/core';
import { Supplier } from '../models/supplier';

import { ActivatedRoute, Router } from '@angular/router';
import { SupplierService } from '../services/supplier.service';
import { ToastrService } from 'ngx-toastr';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-excluir',
  templateUrl: './delete.component.html'
})
export class DeleteComponent {

  supplier: Supplier = new Supplier();
  addressMap;
  errors: any[] = [];

  constructor(
    private supplierService: SupplierService,
    private route: ActivatedRoute,
    private router: Router,
    private toastr: ToastrService,
    private sanitizer: DomSanitizer) {

    this.supplier = this.route.snapshot.data['fornecedor'];
    this.addressMap = this.sanitizer.bypassSecurityTrustResourceUrl("https://www.google.com/maps/embed/v1/place?q=" + this.FullAddress() + "&key=AIzaSyAP0WKpL7uTRHGKWyakgQXbW6FUhrrA5pE");
  }

  public FullAddress(): string {
    return this.supplier.address.street + ", " + this.supplier.address.number + " - " + this.supplier.address.neighborhood + ", " + this.supplier.address.city + " - " + this.supplier.address.state;
  }

  deleteEvent() {
    this.supplierService.deleteSupplier(this.supplier.id)
      .subscribe(
        supplier => { this.SuccessDelete(supplier) },
        error => { this.fail(error) }
      );
  }

  SuccessDelete(event: any) {

    const toast = this.toastr.success('Fornecedor excluido com Sucesso!', 'Good bye :D');
    if (toast) {
      toast.onHidden.subscribe(() => {
        this.router.navigate(['/suppliers/list-all']);
      });
    }
  }

  fail(fail) {
    this.errors = fail.error.errors;
    this.toastr.error('Houve um erro no processamento!', 'Ops! :(');
  }
}
