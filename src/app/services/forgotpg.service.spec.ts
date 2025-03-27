import { TestBed } from '@angular/core/testing';

import { ForgotpgService } from './services/forgotpg.service';

describe('ForgotpgService', () => {
  let service: ForgotpgService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ForgotpgService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
