import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForgotpgComponent } from './forgotpg.component';

describe('ForgotpgComponent', () => {
  let component: ForgotpgComponent;
  let fixture: ComponentFixture<ForgotpgComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ForgotpgComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ForgotpgComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
