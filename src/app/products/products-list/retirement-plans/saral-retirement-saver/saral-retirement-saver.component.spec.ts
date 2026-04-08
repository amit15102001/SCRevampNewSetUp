import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaralRetirementSaverComponent } from './saral-retirement-saver.component';

describe('SaralRetirementSaverComponent', () => {
  let component: SaralRetirementSaverComponent;
  let fixture: ComponentFixture<SaralRetirementSaverComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SaralRetirementSaverComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SaralRetirementSaverComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
