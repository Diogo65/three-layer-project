import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AccountAppComponent } from './account.app.component';
import { RegisterComponent } from './register/register.component';
import { LoginComponent } from './login/login.component';
import { AccountGuard } from './services/account.guard';

const contaRouterConfig: Routes = [
    {
        path: '', component: AccountAppComponent,
        children: [
            // canDeactivate é utilizado para impedir que o usuário saia da página de cadastro se houver mudanças não salvas no formulário, exibindo um alerta de confirmação. canActivate é utilizado para impedir que usuários autenticados acessem as páginas de cadastro e login, redirecionando-os para a página inicial caso tentem acessar essas rotas.
            // canActivate é utilizado para impedir que usuários autenticados acessem as páginas de cadastro e login, redirecionando-os para a página inicial caso tentem acessar essas rotas. canDeactivate é utilizado para impedir que o usuário saia da página de cadastro se houver mudanças não salvas no formulário, exibindo um alerta de confirmação.
            { path: 'register', component: RegisterComponent, canActivate: [AccountGuard], canDeactivate: [AccountGuard] },
            { path: 'login', component: LoginComponent, canActivate: [AccountGuard] }
        ]
    }
];

@NgModule({
    imports: [
        RouterModule.forChild(contaRouterConfig)
    ],
    exports: [RouterModule]
})
export class AccountRoutingModule { }