import { TestBed } from '@angular/core/testing';

import { FgPassService } from './fg-pass.service';

describe('FgPassService', () => {
  let service: FgPassService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FgPassService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
