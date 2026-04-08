import { ComponentFixture, TestBed } from '@angular/core/testing';
import {SmartPlatinaYoungAchieverComponent} from  './smart-platina-young-achiever.component';

describe('SmartChampInsuranceComponent', () => {
  let component: SmartPlatinaYoungAchieverComponent;
  let fixture: ComponentFixture<SmartPlatinaYoungAchieverComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmartPlatinaYoungAchieverComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmartPlatinaYoungAchieverComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
