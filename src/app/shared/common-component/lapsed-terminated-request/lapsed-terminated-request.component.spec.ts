import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LapsedTerminatedRequestComponent } from './lapsed-terminated-request.component';

describe('LapsedTerminatedRequestComponent', () => {
  let component: LapsedTerminatedRequestComponent;
  let fixture: ComponentFixture<LapsedTerminatedRequestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LapsedTerminatedRequestComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LapsedTerminatedRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
