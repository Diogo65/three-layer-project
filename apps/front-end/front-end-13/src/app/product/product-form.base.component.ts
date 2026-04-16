import { Supplier, Product } from './models/product';
import { FormGroup } from '@angular/forms';
import { ElementRef } from '@angular/core';

import { FormBaseComponent } from '../base-components/form-base.component';

export abstract class ProductBaseComponent extends FormBaseComponent {
    
    product: Product;
    suppliers: Supplier[];
    errors: any[] = [];
    productForm: FormGroup;

    constructor() {
        super();

        this.validationMessages = {
            supplierId: {
                required: 'Escolha um fornecedor',
            },
            name: {
                required: 'Informe o Nome',
                minlength: 'Mínimo de 2 caracteres',
                maxlength: 'Máximo de 200 caracteres'
            },
            description: {
                required: 'Informe a Descrição',
                minlength: 'Mínimo de 2 caracteres',
                maxlength: 'Máximo de 1000 caracteres'
            },
            image: {
                required: 'Informe a Imagem',
            },
            value: {
                required: 'Informe o Valor',
            }
        }

        super.configureValidationBaseMessages(this.validationMessages);
    }

    protected configureFormValidation(formInputElements: ElementRef[]) {
        super.configureFormBaseValidation(formInputElements, this.productForm);
    }
}