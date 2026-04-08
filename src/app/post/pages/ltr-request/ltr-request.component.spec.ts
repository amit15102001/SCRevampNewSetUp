import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LtrRequestComponent } from './ltr-request.component';

describe('LtrRequestComponent', () => {
  let component: LtrRequestComponent;
  let fixture: ComponentFixture<LtrRequestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LtrRequestComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LtrRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
