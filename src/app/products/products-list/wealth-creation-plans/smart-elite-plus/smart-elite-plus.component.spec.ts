/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { SmartElitePlusComponent } from './smart-elite-plus.component';

describe('SmartElitePlusComponent', () => {
  let component: SmartElitePlusComponent;
  let fixture: ComponentFixture<SmartElitePlusComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SmartElitePlusComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SmartElitePlusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
