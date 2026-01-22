import { TestBed } from '@angular/core/testing';

import { AuthSecurity } from './auth-security';

describe('AuthSecurity', () => {
  let service: AuthSecurity;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthSecurity);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
