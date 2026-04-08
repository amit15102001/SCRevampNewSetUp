import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DghComponent } from './dgh.component';

describe('DghComponent', () => {
  let component: DghComponent;
  let fixture: ComponentFixture<DghComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DghComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DghComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
