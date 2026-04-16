import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router, CanDeactivate } from '@angular/router';
import { NewComponent } from '../new/new.component';
import { BaseGuard } from 'src/app/services/base.guard';

@Injectable()
export class SupplierGuard extends BaseGuard implements CanActivate, CanDeactivate<NewComponent> {

    constructor(protected override router: Router) { super(router); }

    canDeactivate(component: NewComponent) {
        if(component.changesNotSaved) {
            return window.confirm('Tem certeza que deseja abandonar o preenchimento do formulario?');
        }        
        return true
    }

    canActivate(routeAc: ActivatedRouteSnapshot) {
        return super.validateClaims(routeAc);
    }  
}