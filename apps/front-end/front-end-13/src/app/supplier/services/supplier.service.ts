import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";

import { Observable } from "rxjs";
import { catchError, map } from "rxjs/operators";

import { BaseService } from 'src/app/services/base.service';
import { Supplier } from '../models/supplier';
import { CepConsulta, Address } from '../models/adress';

@Injectable()
export class SupplierService extends BaseService {

    supplier: Supplier = new Supplier();

    constructor(private http: HttpClient) { super() }

    getAll(): Observable<Supplier[]> {
        return this.http
            .get<Supplier[]>(this.UrlServiceV1 + "suppliers")
            .pipe(catchError(super.serviceError));
    }

    getById(id: string): Observable<Supplier> {
        return this.http
            .get<Supplier>(this.UrlServiceV1 + "suppliers/" + id, super.getAuthHeaderJson())
            .pipe(catchError(super.serviceError));
    }

    newSupplier(fornecedor: Supplier): Observable<Supplier> {
        return this.http
            .post(this.UrlServiceV1 + "suppliers", fornecedor, this.getAuthHeaderJson())
            .pipe(
                map(super.extractData),
                catchError(super.serviceError));
    }

    updateSupllier(fornecedor: Supplier): Observable<Supplier> {
        return this.http
            .put(this.UrlServiceV1 + "suppliers/" + fornecedor.id, fornecedor, super.getAuthHeaderJson())
            .pipe(
                map(super.extractData),
                catchError(super.serviceError));
    }

    deleteSupplier(id: string): Observable<Supplier> {
        return this.http
            .delete(this.UrlServiceV1 + "suppliers/" + id, super.getAuthHeaderJson())
            .pipe(
                map(super.extractData),
                catchError(super.serviceError));
    }

    updateAddress(address: Address): Observable<Address> {
        return this.http
            .put(this.UrlServiceV1 + "suppliers/address/" + address.id, address, super.getAuthHeaderJson())
            .pipe(
                map(super.extractData),
                catchError(super.serviceError));
    }

    consultZipCode(cep: string): Observable<CepConsulta> {
        return this.http
            .get<CepConsulta>(`https://viacep.com.br/ws/${cep}/json/`)
            .pipe(catchError(super.serviceError))
    }
}
