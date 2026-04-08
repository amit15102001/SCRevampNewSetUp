import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartShieldComponent } from './smart-shield.component';

describe('SmartShieldComponent', () => {
  let component: SmartShieldComponent;
  let fixture: ComponentFixture<SmartShieldComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmartShieldComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmartShieldComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
