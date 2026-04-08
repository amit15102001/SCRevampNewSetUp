import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnlineRevivalDeclarationComponent } from './online-revival-declaration.component';

describe('OnlineRevivalDeclarationComponent', () => {
  let component: OnlineRevivalDeclarationComponent;
  let fixture: ComponentFixture<OnlineRevivalDeclarationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OnlineRevivalDeclarationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OnlineRevivalDeclarationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
