import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyTabHeadersComponent } from './policy-tab-headers.component';

describe('PolicyTabHeadersComponent', () => {
  let component: PolicyTabHeadersComponent;
  let fixture: ComponentFixture<PolicyTabHeadersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyTabHeadersComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PolicyTabHeadersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
