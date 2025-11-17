import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CatAdoption } from './cat-adoption';

describe('CatAdoption', () => {
  let component: CatAdoption;
  let fixture: ComponentFixture<CatAdoption>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CatAdoption]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CatAdoption);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
