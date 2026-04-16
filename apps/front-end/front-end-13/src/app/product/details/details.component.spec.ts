import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppModule } from 'src/app/app.module';
import { ProductModule } from '../product.module';

import { DetailsComponent } from './details.component';

describe('DetailsComponent', () => {
  let component: DetailsComponent;
  let fixture: ComponentFixture<DetailsComponent>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [ProductModule, AppModule]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DetailsComponent);   
    component = fixture.componentInstance;

    component.images = "";
    component.product = {
                          'id': 'string',
                          'name': 'string',
                          'description': 'string',
                          'image': 'string',
                          'imageUpload': 'string',
                          'value': 1,
                          'creationDate': '01/01/2000',
                          'active': true,
                          'supplierId': 'string',
                          'supplierName': 'string'
                        }

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
