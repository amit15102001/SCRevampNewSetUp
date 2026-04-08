import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdatePreferredDebitDateComponent } from './update-preferred-debit-date.component';

describe('UpdatePreferredDebitDateComponent', () => {
  let component: UpdatePreferredDebitDateComponent;
  let fixture: ComponentFixture<UpdatePreferredDebitDateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UpdatePreferredDebitDateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdatePreferredDebitDateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
