import { Injectable } from '@angular/core';
import { Resolve, ActivatedRouteSnapshot } from '@angular/router';
import { Supplier } from '../models/supplier';
import { SupplierService } from './supplier.service';

@Injectable()
export class SupplierResolve implements Resolve<Supplier> {

    constructor(private supplierService: SupplierService) { }

    resolve(route: ActivatedRouteSnapshot) {
        return this.supplierService.getById(route.params['id']);
    }
}