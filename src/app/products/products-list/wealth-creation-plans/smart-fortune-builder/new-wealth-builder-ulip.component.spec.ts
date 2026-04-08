import { ComponentFixture, TestBed } from "@angular/core/testing";

import { NewWealthBuilderULIPComponent } from "./smart-fortune-builder.component";

describe("NewWealthBuilderULIPComponent", () => {
  let component: NewWealthBuilderULIPComponent;
  let fixture: ComponentFixture<NewWealthBuilderULIPComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewWealthBuilderULIPComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(NewWealthBuilderULIPComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
