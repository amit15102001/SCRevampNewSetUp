import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SetAutoDebitDetailsComponent } from './set-auto-debit-details.component';

describe('SetAutoDebitDetailsComponent', () => {
  let component: SetAutoDebitDetailsComponent;
  let fixture: ComponentFixture<SetAutoDebitDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SetAutoDebitDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SetAutoDebitDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
