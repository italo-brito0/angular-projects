import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharingData } from './sharing-data';

describe('SharingData', () => {
  let component: SharingData;
  let fixture: ComponentFixture<SharingData>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SharingData],
    }).compileComponents();

    fixture = TestBed.createComponent(SharingData);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
