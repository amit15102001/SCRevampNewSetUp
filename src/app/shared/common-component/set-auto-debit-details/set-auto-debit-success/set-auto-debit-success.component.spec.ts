import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SetAutoDebitSuccessComponent } from './set-auto-debit-success.component';

describe('SetAutoDebitSuccessComponent', () => {
  let component: SetAutoDebitSuccessComponent;
  let fixture: ComponentFixture<SetAutoDebitSuccessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SetAutoDebitSuccessComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SetAutoDebitSuccessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
