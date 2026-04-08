import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnterMpinComponent } from './enter-mpin.component';

describe('EnterMpinComponent', () => {
  let component: EnterMpinComponent;
  let fixture: ComponentFixture<EnterMpinComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EnterMpinComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EnterMpinComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
