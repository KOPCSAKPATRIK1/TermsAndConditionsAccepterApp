import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FullScreenModal } from './full-screen-modal';

describe('FullScreenModal', () => {
  let component: FullScreenModal;
  let fixture: ComponentFixture<FullScreenModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FullScreenModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FullScreenModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
