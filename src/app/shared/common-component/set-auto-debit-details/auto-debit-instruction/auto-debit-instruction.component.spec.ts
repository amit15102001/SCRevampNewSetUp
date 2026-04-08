import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AutoDebitInstructionComponent } from './auto-debit-instruction.component';

describe('AutoDebitInstructionComponent', () => {
  let component: AutoDebitInstructionComponent;
  let fixture: ComponentFixture<AutoDebitInstructionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AutoDebitInstructionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AutoDebitInstructionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
