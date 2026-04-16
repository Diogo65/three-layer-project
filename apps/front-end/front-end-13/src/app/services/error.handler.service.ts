import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';

import { Observable, throwError } from "rxjs";
import { catchError } from "rxjs/operators";

import { LocalStorageUtils } from '../utils/localstorage';
import { Router } from '@angular/router';


@Injectable()
export class ErrorInterceptor implements HttpInterceptor {

    constructor(private router: Router) { }

    localStorageUtil = new LocalStorageUtils();

    // Intercepta as requisições HTTP e trata os erros
    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

        return next.handle(req).pipe(catchError(error => {
            // Se o erro for um HttpErrorResponse, trata os erros

            if (error instanceof HttpErrorResponse) {

                // queryParams busca a rota atual, para ao fazer login voltar para a tela que estava antes
                if (error.status === 401) {
                    this.localStorageUtil.clearLocalUserData();
                    this.router.navigate(['/account/login'], { queryParams: { returnUrl: this.router.url }});
                }
                if (error.status === 403) {
                    this.router.navigate(['/access-denied']);
                }
            }

            return throwError(error);
        }));
    }

}