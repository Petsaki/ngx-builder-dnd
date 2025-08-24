import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgxBuilderDndComponent } from './ngx-builder-dnd.component';

describe('NgxBuilderDndComponent', () => {
  let component: NgxBuilderDndComponent;
  let fixture: ComponentFixture<NgxBuilderDndComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NgxBuilderDndComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgxBuilderDndComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
