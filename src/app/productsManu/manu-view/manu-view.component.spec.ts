import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManuViewComponent } from './manu-view.component';

describe('ManuViewComponent', () => {
  let component: ManuViewComponent;
  let fixture: ComponentFixture<ManuViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ManuViewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManuViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
