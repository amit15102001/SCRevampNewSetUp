import { ComponentFixture, TestBed } from "@angular/core/testing";

import { SmartShieldPremiereComponent } from "./smart-shield-premier.component";

describe("SmartShieldPremiereComponent", () => {
  let component: SmartShieldPremiereComponent;
  let fixture: ComponentFixture<SmartShieldPremiereComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SmartShieldPremiereComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SmartShieldPremiereComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
