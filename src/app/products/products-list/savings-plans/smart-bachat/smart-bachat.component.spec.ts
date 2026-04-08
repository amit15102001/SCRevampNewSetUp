import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartBachatComponent } from './smart-bachat.component';

describe('SmartBachatComponent', () => {
  let component: SmartBachatComponent;
  let fixture: ComponentFixture<SmartBachatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmartBachatComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmartBachatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
