import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DghFormComponent } from './dgh-form.component';

describe('DghFormComponent', () => {
  let component: DghFormComponent;
  let fixture: ComponentFixture<DghFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DghFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DghFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
