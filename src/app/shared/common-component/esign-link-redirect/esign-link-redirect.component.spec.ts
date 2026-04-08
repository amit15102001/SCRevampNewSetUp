import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EsignLinkRedirectComponent } from './esign-link-redirect.component';

describe('EsignLinkRedirectComponent', () => {
  let component: EsignLinkRedirectComponent;
  let fixture: ComponentFixture<EsignLinkRedirectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EsignLinkRedirectComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EsignLinkRedirectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
