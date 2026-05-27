import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarListBook } from './car-list-book';

describe('CarListBook', () => {
  let component: CarListBook;
  let fixture: ComponentFixture<CarListBook>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarListBook]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarListBook);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
