import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartSwadhanPlusComponent } from './smart-swadhan-plus.component';

describe('SmartSwadhanPlusComponent', () => {
  let component: SmartSwadhanPlusComponent;
  let fixture: ComponentFixture<SmartSwadhanPlusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmartSwadhanPlusComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmartSwadhanPlusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
