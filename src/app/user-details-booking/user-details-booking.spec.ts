import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserDetailsBooking } from './user-details-booking';

describe('UserDetailsBooking', () => {
  let component: UserDetailsBooking;
  let fixture: ComponentFixture<UserDetailsBooking>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserDetailsBooking]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserDetailsBooking);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
