import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SampoornCancerSurakshaComponent } from './sampoorn-cancer-suraksha.component';

describe('SampoornCancerSurakshaComponent', () => {
  let component: SampoornCancerSurakshaComponent;
  let fixture: ComponentFixture<SampoornCancerSurakshaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SampoornCancerSurakshaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SampoornCancerSurakshaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
