import { Component, OnInit, ViewChildren, ElementRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormControlName, AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';

import { ToastrService } from 'ngx-toastr';

import { Supplier } from '../models/supplier';
import { SupplierService } from '../services/supplier.service';
import { CepConsulta } from '../models/adress';
import { StringUtils } from 'src/app/utils/string-utils';
import { FormBaseComponent } from 'src/app/base-components/form-base.component';

@Component({
  selector: 'app-novo',
  templateUrl: './new.component.html'
})
export class NewComponent extends FormBaseComponent implements OnInit {

  // O ViewChildren Acessar múltiplos elementos: Diferente do @ViewChild, que pega apenas o primeiro elemento encontrado, o @ViewChildren busca todos os elementos que correspondem a um seletor 
  @ViewChildren(FormControlName, { read: ElementRef }) formInputElements: ElementRef[];

  errors: any[] = [];
  supplierForm: FormGroup;
  supplier: Supplier = new Supplier();

  textDocument: string = 'CPF (requerido)';
  formResult: string = '';
  
  constructor(private fb: FormBuilder,
    private supplierService: SupplierService,
    private router: Router,
    private toastr: ToastrService) {

    super();

    this.validationMessages = {
      name: {
        required: 'Informe o Nome',
      },
      document: {
        required: 'Informe o Documento',
        cpf: 'CPF em formato inválido',
        cnpj: 'CNPJ em formato inválido'
      },
      street: {
        required: 'Informe o Logradouro',
      },
      number: {
        required: 'Informe o Número',
      },
      neighborhood: {
        required: 'Informe o Bairro',
      },
      cep: {
        required: 'Informe o CEP',
        cep: 'CEP em formato inválido'
      },
      city: {
        required: 'Informe a Cidade',
      },
      state: {
        required: 'Informe o Estado',
      }
    };

    super.configureValidationBaseMessages(this.validationMessages);
  }

  ngOnInit() {

    this.supplierForm = this.fb.group({
      name: ['', [Validators.required]],
      document: ['', [Validators.required]],
      active: ['', [Validators.required]],
      supplierType: ['', [Validators.required]],

      address: this.fb.group({
        street: ['', [Validators.required]],
        number: ['', [Validators.required]],
        complement: [''],
        neighborhood: ['', [Validators.required]],
        cep: ['', [Validators.required]],
        city: ['', [Validators.required]],
        state: ['', [Validators.required]]
      })
    });

    // Forçando o tipo fornecedor ser serializado como INT para o dropdown iniciar com a opção "Pessoa Física" selecionada
    this.supplierForm.patchValue({ supplierType: '1', active: true });
  }

  ngAfterViewInit(): void {

    this.supplierTypeForm().valueChanges // Observa as mudanças no campo tipoFornecedor para alterar as validações do campo documento dinamicamente
      .subscribe(() => {
        this.changeDocumentValidation();
        super.configureFormBaseValidation(this.formInputElements, this.supplierForm)
        super.validateForm(this.supplierForm);
      });

      super.configureFormBaseValidation(this.formInputElements, this.supplierForm)
  }
    
  changeDocumentValidation() {
    if (this.supplierTypeForm().value === "1") {
      this.document().clearValidators();
      this.document().setValidators([Validators.required]);
      this.textDocument = "CPF (requerido)";
    }
    else {
      this.document().clearValidators();
      this.document().setValidators([Validators.required]);
      this.textDocument = "CNPJ (requerido)";
    }
  }

  // Métodos de conveniência para acessar os campos do formulário
  supplierTypeForm(): AbstractControl {
    return this.supplierForm.get('supplierType');
  }

  document(): AbstractControl {
    return this.supplierForm.get('document');
  }

  searchZipCode(cep: string) {

    cep = StringUtils.onlyNumbers(cep);
    if (cep.length < 8) return;

    this.supplierService.consultZipCode(cep)
      .subscribe(
        cepRetorno => this.fillAddressConsult(cepRetorno),
        erro => this.errors.push(erro));
  }

  fillAddressConsult(cepConsulta: CepConsulta) {

    this.supplierForm.patchValue({
      address: {
        street: cepConsulta.logradouro,
        neighborhood: cepConsulta.bairro,
        cep: cepConsulta.cep,
        city: cepConsulta.localidade,
        state: cepConsulta.uf
      }
    });
  }

  addSupplier() {
    if (this.supplierForm.dirty && this.supplierForm.valid) {

      this.supplier = Object.assign({}, this.supplier, this.supplierForm.value);
      this.formResult = JSON.stringify(this.supplier);

      this.supplier.address.cep = StringUtils.onlyNumbers(this.supplier.address.cep);
      this.supplier.document = StringUtils.onlyNumbers(this.supplier.document);
      // forçando o tipo fornecedor ser serializado como INT
      this.supplier.supplierType = parseInt(this.supplier.supplierType.toString());

      this.supplierService.newSupplier(this.supplier)
        .subscribe(
          sucesso => { this.proccessSuccess(sucesso) },
          falha => { this.processFailure(falha) }
        );
    }
  }

  proccessSuccess(response: any) {
    this.supplierForm.reset();
    this.errors = [];

    this.changesNotSaved = false;

    let toast = this.toastr.success('Fornecedor cadastrado com sucesso!', 'Sucesso!');
    if (toast) {
      toast.onHidden.subscribe(() => {
        this.router.navigate(['/suppliers/list-all']);
      });
    }
  }

  processFailure(fail: any) {
    this.errors = fail.error.errors;
    this.toastr.error('Ocorreu um erro!', 'Opa :(');
  }
}