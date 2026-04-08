import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaralJeevanBimaComponent } from './saral-jeevan-bima.component';

describe('SaralJeevanBimaComponent', () => {
  let component: SaralJeevanBimaComponent;
  let fixture: ComponentFixture<SaralJeevanBimaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SaralJeevanBimaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SaralJeevanBimaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
