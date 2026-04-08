import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartLifetimeSaverComponent } from './smart-lifetime-saver.component';

describe('SmartLifetimeSaverComponent', () => {
  let component: SmartLifetimeSaverComponent;
  let fixture: ComponentFixture<SmartLifetimeSaverComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmartLifetimeSaverComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmartLifetimeSaverComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
