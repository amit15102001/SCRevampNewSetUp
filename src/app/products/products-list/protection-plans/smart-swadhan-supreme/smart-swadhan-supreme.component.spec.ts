import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartSwadhanSupremeComponent } from './smart-swadhan-supreme.component';

describe('SmartSwadhanSupremeComponent', () => {
  let component: SmartSwadhanSupremeComponent;
  let fixture: ComponentFixture<SmartSwadhanSupremeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SmartSwadhanSupremeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SmartSwadhanSupremeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
