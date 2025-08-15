import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Darshboard } from './darshboard';

describe('Darshboard', () => {
  let component: Darshboard;
  let fixture: ComponentFixture<Darshboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Darshboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Darshboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
