import { TestBed } from '@angular/core/testing';

import { Estadoservice } from './estadoservice';

describe('Estadoservice', () => {
  let service: Estadoservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Estadoservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
