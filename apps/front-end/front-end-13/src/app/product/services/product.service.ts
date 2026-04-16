import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";

import { Observable } from "rxjs";
import { catchError, map } from "rxjs/operators";

import { BaseService } from 'src/app/services/base.service';
import { Product, Supplier } from '../models/product';

@Injectable()
export class ProductService extends BaseService {

    constructor(private http: HttpClient) { super() }

    getAll(): Observable<Product[]> {
        return this.http
            .get<Product[]>(this.UrlServiceV1 + "products", super.getAuthHeaderJson())
            .pipe(catchError(super.serviceError));
    }

    getById(id: string): Observable<Product> {
        return this.http
            .get<Product>(this.UrlServiceV1 + "products/" + id, super.getAuthHeaderJson())
            .pipe(catchError(super.serviceError));
    }

    //Upload com cropped
    registerProduct(produto: Product): Observable<Product> {
        return this.http
            .post(this.UrlServiceV1 + "products", produto, super.getAuthHeaderJson())
            .pipe(
                map(super.extractData),
                catchError(super.serviceError));
    }

    // Upload imagem com formBuilder
    registerAlternativeProduct(produto: FormData): Observable<Product> {

        return this.http
            .post(this.UrlServiceV1 + 'products/add', produto, super.getHeaderFormData())
            .pipe(
                map(super.extractData),
                catchError(super.serviceError)
            );
    }

    updateProduct(produto: Product): Observable<Product> {
        return this.http
            .put(this.UrlServiceV1 + "products/" + produto.id, produto, super.getAuthHeaderJson())
            .pipe(
                map(super.extractData),
                catchError(super.serviceError));
    }

    updateAlternativeProduct(produtoFormData: FormData, id: string): Observable<Product> {
        return this.http
            .put(this.UrlServiceV1 + "products/" + id, produtoFormData, super.getAuthHeaderJson())
            .pipe(
                map(super.extractData),
                catchError(super.serviceError));
    }

    deleteProduct(id: string): Observable<Product> {
        return this.http
            .delete(this.UrlServiceV1 + "products/" + id, super.getAuthHeaderJson())
            .pipe(
                map(super.extractData),
                catchError(super.serviceError));
    }    

    getSuppliers(): Observable<Supplier[]> {
        return this.http
            .get<Supplier[]>(this.UrlServiceV1 + "suppliers")
            .pipe(catchError(super.serviceError));
    }
}
