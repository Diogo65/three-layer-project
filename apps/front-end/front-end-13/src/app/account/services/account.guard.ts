import { Injectable } from '@angular/core';
import { CanDeactivate, CanActivate, Router } from '@angular/router';
import { RegisterComponent } from '../register/register.component';
import { LocalStorageUtils } from 'src/app/utils/localstorage';


@Injectable()
export class AccountGuard implements CanDeactivate<RegisterComponent>, CanActivate {
    
    localStorageUtils = new LocalStorageUtils();

    constructor(private router: Router){}
    
    canDeactivate(component: RegisterComponent) {
        // Se o formulário estiver sujo (modificado) e o usuário tentar sair da página, exibe um alerta de confirmação
        if(component.changesNotSaved) {
            return window.confirm('Tem certeza que deseja abandonar o preenchimento do formulario?');
        }  

        return true
    }

    canActivate() {
        // Se o usuário já estiver logado, redireciona para a página inicial
        if(this.localStorageUtils.getTokenUser()){
            this.router.navigate(['/home']);
        }

        return true;
    }
    
}