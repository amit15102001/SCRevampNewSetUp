import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewPanUpdateComponent } from './new-pan-update.component';

describe('NewPanUpdateComponent', () => {
  let component: NewPanUpdateComponent;
  let fixture: ComponentFixture<NewPanUpdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewPanUpdateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewPanUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
