import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SupplierAppComponent } from './supplier.app.component';
import { NewComponent } from './new/new.component';
import { ListComponent } from './list/list.component';
import { EditComponent } from './edit/edit.component';
import { DetailsComponent } from './details/details.component';
import { DeleteComponent } from './delete/delete.component';
import { SupplierResolve } from './services/supplier.resolve';
import { SupplierGuard } from './services/supplier.guard';

const supplierRouterConfig: Routes = [
    {
        path: '', component: SupplierAppComponent,
        children: [
            { path: 'list-all', component: ListComponent },
            {
                path: 'add-new', component: NewComponent,
                canDeactivate: [SupplierGuard],
                canActivate: [SupplierGuard],
                data: [{ claim: { name: 'Supplier', value: 'Add'}}] // A propriedade data é utilizada para armazenar informações adicionais sobre a rota, como as claims necessárias para acessar a rota. Neste caso, estamos definindo uma claim chamada 'supplier' com o valor 'add', que será verificada pelo FornececedorGuard para permitir ou negar o acesso à rota de adição de um novo fornecedor.
            },
            {
                path: 'edit/:id', component: EditComponent,
                canActivate: [SupplierGuard],
                data: [{ claim: { name: 'Supplier', value: 'Update' } }],
                resolve: { // Resolve é utilizado para pré-carregar os dados do fornecedor antes de carregar o componente de edição, garantindo que os dados estejam disponíveis assim que o componente for exibido
                    supplier: SupplierResolve
                }
            },
            {
                path: 'details/:id', component: DetailsComponent,
                resolve: {
                    supplier: SupplierResolve
                }
            },
            {
                path: 'delete/:id', component: DeleteComponent,
                canActivate: [SupplierGuard],
                data: [{ claim: { name: 'Supplier', value: 'Delete' } }],
                resolve: {
                    supplier: SupplierResolve
                }
            }
        ]
    }
];

@NgModule({
    imports: [
        RouterModule.forChild(supplierRouterConfig)
    ],
    exports: [RouterModule]
})
export class SupplierRoutingModule { }