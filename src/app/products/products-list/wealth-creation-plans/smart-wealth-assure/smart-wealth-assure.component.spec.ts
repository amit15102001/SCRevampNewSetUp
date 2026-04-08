import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartWealthAssureComponent } from './smart-wealth-assure.component';

describe('SmartWealthAssureComponent', () => {
  let component: SmartWealthAssureComponent;
  let fixture: ComponentFixture<SmartWealthAssureComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmartWealthAssureComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmartWealthAssureComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
