import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostRenewalPremiumComponent } from './post-renewal-premium.component';

describe('PostRenewalPremiumComponent', () => {
  let component: PostRenewalPremiumComponent;
  let fixture: ComponentFixture<PostRenewalPremiumComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PostRenewalPremiumComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostRenewalPremiumComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
