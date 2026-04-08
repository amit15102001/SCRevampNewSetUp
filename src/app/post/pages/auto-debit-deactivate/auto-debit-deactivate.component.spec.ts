import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AutoDebitDeactivateComponent } from './auto-debit-deactivate.component';

describe('AutoDebitDeactivateComponent', () => {
  let component: AutoDebitDeactivateComponent;
  let fixture: ComponentFixture<AutoDebitDeactivateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AutoDebitDeactivateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AutoDebitDeactivateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
