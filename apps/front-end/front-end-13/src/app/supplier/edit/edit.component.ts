import { Component, OnInit, ViewChildren, ElementRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormControlName, AbstractControl } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';

import { ToastrService } from 'ngx-toastr';
import { NgbModalConfig, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxSpinnerService } from 'ngx-spinner';

import { StringUtils } from 'src/app/utils/string-utils';
import { Supplier } from '../models/supplier';
import { Address, CepConsulta } from '../models/adress';
import { SupplierService } from '../services/supplier.service';
import { FormBaseComponent } from 'src/app/base-components/form-base.component';

@Component({
  selector: 'app-editar',
  templateUrl: './edit.component.html'
})
export class EditComponent extends FormBaseComponent implements OnInit {

  @ViewChildren(FormControlName, { read: ElementRef }) formInputElements: ElementRef[];

  errors: any[] = [];
  errorsAddress: any[] = [];
  supplierForm: FormGroup;
  addressForm: FormGroup;

  supplier: Supplier = new Supplier();
  address: Address = new Address();

  textDocument: string = '';
  supplierType: number;

  constructor(private fb: FormBuilder,
    private supplierService: SupplierService,
    private router: Router,
    private toastr: ToastrService,
    private route: ActivatedRoute,
    config: NgbModalConfig, 
    private modalService: NgbModal,
    private spinner: NgxSpinnerService) {

    super();

    config.backdrop = 'static';
    config.keyboard = false;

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
        cep: 'CEP em formato inválido',
      },
      city: {
        required: 'Informe a Cidade',
      },
      state: {
        required: 'Informe o Estado',
      }
    };

    super.configureValidationBaseMessages(this.validationMessages);

    // O snapshot é utilizado para acessar os dados resolvidos pelo FornecedorResolve, que pré-carrega os dados do fornecedor antes de carregar o componente de edição. Isso garante que os dados do fornecedor estejam disponíveis assim que o componente for exibido, evitando a necessidade de fazer uma nova requisição para obter os dados do fornecedor após o componente ser carregado.
    this.supplier = this.route.snapshot.data['fornecedor'];
    this.supplierType = this.supplier.supplierType;
  }

  ngOnInit() {

    // Spinner de carregamento
    this.spinner.show();

    this.supplierForm = this.fb.group({
      id: '',
      name: ['', [Validators.required]],
      document: '',
      active: ['', [Validators.required]],
      supplierType: ['', [Validators.required]]
    });

    this.addressForm = this.fb.group({
      id: '',
      street: ['', [Validators.required]],
      number: ['', [Validators.required]],
      complement: [''],
      neighborhood: ['', [Validators.required]],
      cep: ['', [Validators.required]],
      city: ['', [Validators.required]],
      state: ['', [Validators.required]],
      supplierId: ''
    });

    this.fillForm();

    setTimeout(() => {
      this.spinner.hide();
    }, 1000);
  }

  fillForm() {

    this.supplierForm.patchValue({
      id: this.supplier.id,
      name: this.supplier.name,
      active: this.supplier.active,
      supplierType: this.supplier.supplierType.toString(),
      document: this.supplier.document
    });

    if (this.supplierTypeForm().value === "1") {
      this.document().setValidators([Validators.required]);
    }
    else {
      this.document().setValidators([Validators.required]);
    }

    this.addressForm.patchValue({
      id: this.supplier.address.id,
      street: this.supplier.address.street,
      number: this.supplier.address.number,
      complement: this.supplier.address.complement,
      neighborhood: this.supplier.address.neighborhood,
      cep: this.supplier.address.cep,
      city: this.supplier.address.city,
      state: this.supplier.address.state
    });
  }

  ngAfterViewInit() {
    this.supplierTypeForm().valueChanges.subscribe(() => {
      this.changeDocumentValidation();
      super.configureFormBaseValidation(this.formInputElements, this.supplierForm)
      super.validateForm(this.supplierForm)
    });

    super.configureFormBaseValidation(this.formInputElements, this.supplierForm);
  }

  changeDocumentValidation() {

    if (this.supplierTypeForm().value === "1") {
      this.document().clearValidators();
      this.document().setValidators([Validators.required]);
    }

    else {
      this.document().clearValidators();
      this.document().setValidators([Validators.required]);
    }
  }

  document(): AbstractControl {
    return this.supplierForm.get('document');
  }

  supplierTypeForm(): AbstractControl {
    return this.supplierForm.get('supplierType');
  }

  searchZipCode(cep: string) {

    cep = StringUtils.onlyNumbers(cep);
    if (cep.length < 8) return;

    this.supplierService.consultZipCode(cep)
      .subscribe({
        next: cepResponse => this.fillAddressConsult(cepResponse),
        error: erro => this.errors.push(erro)
      });
  }

  fillAddressConsult(cepConsulta: CepConsulta) {

    this.addressForm.patchValue({
      street: cepConsulta.logradouro,
      neighborhood: cepConsulta.bairro,
      cep: cepConsulta.cep,
      city: cepConsulta.localidade,
      state: cepConsulta.uf
    });
  }

  editSupplier() {
    if (this.supplierForm.dirty && this.supplierForm.valid) {

      this.supplier = Object.assign({}, this.supplier, this.supplierForm.value);
      this.supplier.document = StringUtils.onlyNumbers(this.supplier.document);

      /* Workaround para evitar cast de string para int no back-end */
      this.supplier.supplierType = parseInt(this.supplier.supplierType.toString());

      this.supplierService.updateSupllier(this.supplier)
        .subscribe({
         next: sucesso => { this.proccessSuccess(sucesso) },
         error: falha => { this.processFailure(falha) }
        });
    }
  }

  proccessSuccess(response: any) {
    this.errors = [];

    let toast = this.toastr.success('Fornecedor atualizado com sucesso!', 'Sucesso!');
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

  editAddress() {
    if (this.addressForm.dirty && this.addressForm.valid) {

      this.address = Object.assign({}, this.address, this.addressForm.value);

      this.address.cep = StringUtils.onlyNumbers(this.address.cep);
      this.address.supplierId = this.supplier.id;

      this.supplierService.updateAddress(this.address)
        .subscribe({
         next: () => this.proccessSuccessEndereco(this.address),
         error: falha => { this.processFailureEndereco(falha) }
        });
    }
  }

  proccessSuccessEndereco(address: Address) {
    this.errors = [];

    this.toastr.success('Endereço atualizado com sucesso!', 'Sucesso!');
    this.supplier.address = address
    this.modalService.dismissAll();
  }

  processFailureEndereco(fail: any) {
    this.errorsAddress = fail.error.errors;
    this.toastr.error('Ocorreu um erro!', 'Opa :(');
  }

  openModel(content) {
    this.modalService.open(content);
  }
}
