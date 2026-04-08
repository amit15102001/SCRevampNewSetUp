import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewSmartSamriddhiComponent } from './new-smart-samriddhi.component';

describe('NewSmartSamriddhiComponent', () => {
  let component: NewSmartSamriddhiComponent;
  let fixture: ComponentFixture<NewSmartSamriddhiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewSmartSamriddhiComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewSmartSamriddhiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
