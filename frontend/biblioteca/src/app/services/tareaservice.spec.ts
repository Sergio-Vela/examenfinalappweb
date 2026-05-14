import { TestBed } from '@angular/core/testing';

import { Tareaservice } from './tareaservice';

describe('Tareaservice', () => {
  let service: Tareaservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Tareaservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
