import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TransactPageComponent } from './transact-page.component';

describe('TransactPageComponent', () => {
  let component: TransactPageComponent;
  let fixture: ComponentFixture<TransactPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TransactPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TransactPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
