import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ProductAppComponent } from './product.app.component';
import { ListComponent } from './list/list.component';
import { NewComponent } from './new/new.component';
import { EditComponent } from './edit/edit.component';
import { DetailsComponent } from './details/details.component';
import { DeleteComponent } from './delete/delete.component';
import { ProductResolve } from './services/product.resolve';
import { ProductGuard } from './services/product.guard';

const produtoRouterConfig: Routes = [
    {
        path: '', component: ProductAppComponent,
        children: [
            { path: 'list-all', component: ListComponent },
            {
                path: 'add-new', component: NewComponent,
                canDeactivate: [ProductGuard],
                canActivate: [ProductGuard],
                data: [{ claim: { name: 'Product', value: 'Add' } }],
            },
            {
                path: 'edit/:id', component: EditComponent,
                canActivate: [ProductGuard],
                data: [{ claim: { name: 'Product', value: 'Update' } }],
                resolve: {
                    product: ProductResolve
                }
            },
            {
                path: 'details/:id', component: DetailsComponent,
                resolve: {
                    product: ProductResolve
                }
            },
            {
                path: 'delete/:id', component: DeleteComponent,
                canActivate: [ProductGuard],
                data: [{ claim: { name: 'Product', value: 'Delete' } }],
                resolve: {
                    product: ProductResolve
                }
            },
        ]
    }
];

@NgModule({
    imports: [
        RouterModule.forChild(produtoRouterConfig)
    ],
    exports: [RouterModule]
})
export class ProductRoutingModule { }