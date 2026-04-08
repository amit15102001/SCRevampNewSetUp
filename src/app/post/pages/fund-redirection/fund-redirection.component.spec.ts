import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FundRedirectionComponent } from './fund-redirection.component';

describe('FundRedirectionComponent', () => {
  let component: FundRedirectionComponent;
  let fixture: ComponentFixture<FundRedirectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FundRedirectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FundRedirectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
