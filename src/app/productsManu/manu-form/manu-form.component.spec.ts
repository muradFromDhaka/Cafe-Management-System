import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManuFormComponent } from './manu-form.component';

describe('ManuFormComponent', () => {
  let component: ManuFormComponent;
  let fixture: ComponentFixture<ManuFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ManuFormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManuFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
