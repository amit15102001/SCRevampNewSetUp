import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartWealthBuilderComponent } from './smart-wealth-builder.component';

describe('SmartWealthBuilderComponent', () => {
  let component: SmartWealthBuilderComponent;
  let fixture: ComponentFixture<SmartWealthBuilderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmartWealthBuilderComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmartWealthBuilderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
