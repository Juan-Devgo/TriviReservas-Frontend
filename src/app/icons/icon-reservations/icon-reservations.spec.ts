import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IconReservations } from './icon-reservations';

describe('IconReservations', () => {
  let component: IconReservations;
  let fixture: ComponentFixture<IconReservations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IconReservations]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IconReservations);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
