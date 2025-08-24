import { TestBed } from '@angular/core/testing';

import { NgxBuilderDndService } from './ngx-builder-dnd.service';

describe('NgxBuilderDndService', () => {
  let service: NgxBuilderDndService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NgxBuilderDndService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
