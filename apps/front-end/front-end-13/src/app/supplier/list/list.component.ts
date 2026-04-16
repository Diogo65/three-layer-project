import { Component, OnInit } from '@angular/core';
import { SupplierService } from '../services/supplier.service';
import { Supplier } from '../models/supplier';

@Component({
  selector: 'app-lista',
  templateUrl: './list.component.html'
})
export class ListComponent implements OnInit {

  public suppliers: Supplier[];
  errorMessage: string;

  constructor(private supplierService: SupplierService) { }

  ngOnInit(): void {
    this.supplierService.getAll()
      .subscribe(
        suppliers => this.suppliers = suppliers,
        error => this.errorMessage);
  }
}
