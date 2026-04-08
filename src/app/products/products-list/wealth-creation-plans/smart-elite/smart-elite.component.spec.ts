import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartEliteComponent } from './smart-elite.component';

describe('SmartEliteComponent', () => {
  let component: SmartEliteComponent;
  let fixture: ComponentFixture<SmartEliteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmartEliteComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmartEliteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
