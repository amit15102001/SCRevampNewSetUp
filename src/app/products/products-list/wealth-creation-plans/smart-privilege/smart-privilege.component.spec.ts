import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartPrivilegeComponent } from './smart-privilege.component';

describe('SmartPrivilegeComponent', () => {
  let component: SmartPrivilegeComponent;
  let fixture: ComponentFixture<SmartPrivilegeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmartPrivilegeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmartPrivilegeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
