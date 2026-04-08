import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductsListerComponent } from './products-lister.component';

describe('ProductsListerComponent', () => {
  let component: ProductsListerComponent;
  let fixture: ComponentFixture<ProductsListerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductsListerComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductsListerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
