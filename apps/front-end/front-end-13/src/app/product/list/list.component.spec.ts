import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { AppModule } from 'src/app/app.module';
import { ProductModule } from '../product.module';

import { ListComponent } from './list.component';

describe('ListaComponent', () => {
  let component: ListComponent;
  let fixture: ComponentFixture<ListComponent>;
  
  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [ProductModule, AppModule]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
