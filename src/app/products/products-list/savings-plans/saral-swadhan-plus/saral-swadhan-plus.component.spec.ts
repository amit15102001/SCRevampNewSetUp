import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaralSwadhanPlusComponent } from './saral-swadhan-plus.component';

describe('SaralSwadhanPlusComponent', () => {
  let component: SaralSwadhanPlusComponent;
  let fixture: ComponentFixture<SaralSwadhanPlusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SaralSwadhanPlusComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SaralSwadhanPlusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
