import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PanUpdateSuccessComponent } from './pan-update-success.component';

describe('PanUpdateSuccessComponent', () => {
  let component: PanUpdateSuccessComponent;
  let fixture: ComponentFixture<PanUpdateSuccessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PanUpdateSuccessComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PanUpdateSuccessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
