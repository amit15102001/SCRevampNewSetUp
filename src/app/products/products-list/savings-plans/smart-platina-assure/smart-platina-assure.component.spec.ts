import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartPlatinaAssureComponent } from './smart-platina-assure.component';

describe('SmartPlatinaAssureComponent', () => {
  let component: SmartPlatinaAssureComponent;
  let fixture: ComponentFixture<SmartPlatinaAssureComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmartPlatinaAssureComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmartPlatinaAssureComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
