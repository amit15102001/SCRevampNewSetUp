import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartHumsafarComponent } from './smart-humsafar.component';

describe('SmartHumsafarComponent', () => {
  let component: SmartHumsafarComponent;
  let fixture: ComponentFixture<SmartHumsafarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmartHumsafarComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmartHumsafarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
