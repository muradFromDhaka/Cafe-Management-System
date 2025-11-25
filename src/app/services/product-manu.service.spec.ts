import { TestBed } from '@angular/core/testing';

import { ProductManuService } from './product-manu.service';

describe('ProductManuService', () => {
  let service: ProductManuService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductManuService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
