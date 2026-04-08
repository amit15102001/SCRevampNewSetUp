import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SetAutoDebitComponent } from './set-auto-debit.component';

describe('SetAutoDebitComponent', () => {
  let component: SetAutoDebitComponent;
  let fixture: ComponentFixture<SetAutoDebitComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SetAutoDebitComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SetAutoDebitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
