import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreEmailUpdateComponent } from './pre-email-update.component';

describe('PreEmailUpdateComponent', () => {
  let component: PreEmailUpdateComponent;
  let fixture: ComponentFixture<PreEmailUpdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PreEmailUpdateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreEmailUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
