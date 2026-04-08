import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateDebitDateComponent } from './update-debit-date.component';

describe('UpdateDebitDateComponent', () => {
  let component: UpdateDebitDateComponent;
  let fixture: ComponentFixture<UpdateDebitDateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UpdateDebitDateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateDebitDateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
