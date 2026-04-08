import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrePanUpdateComponent } from './pre-pan-update.component';

describe('PrePanUpdateComponent', () => {
  let component: PrePanUpdateComponent;
  let fixture: ComponentFixture<PrePanUpdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PrePanUpdateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrePanUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
