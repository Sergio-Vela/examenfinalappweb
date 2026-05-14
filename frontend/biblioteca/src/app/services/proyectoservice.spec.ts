import { TestBed } from '@angular/core/testing';

import { Proyectoservice } from './proyectoservice';

describe('Proyectoservice', () => {
  let service: Proyectoservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Proyectoservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
