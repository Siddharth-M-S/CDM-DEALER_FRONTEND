import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FgPassComponent } from './fg-pass.component';

describe('FgPassComponent', () => {
  let component: FgPassComponent;
  let fixture: ComponentFixture<FgPassComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FgPassComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FgPassComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
