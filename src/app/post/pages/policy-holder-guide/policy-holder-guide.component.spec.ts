import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyHolderGuideComponent } from './policy-holder-guide.component';

describe('PolicyHolderGuideComponent', () => {
  let component: PolicyHolderGuideComponent;
  let fixture: ComponentFixture<PolicyHolderGuideComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PolicyHolderGuideComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PolicyHolderGuideComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
