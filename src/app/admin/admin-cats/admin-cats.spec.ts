import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminCats } from './admin-cats';

describe('AdminCats', () => {
  let component: AdminCats;
  let fixture: ComponentFixture<AdminCats>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminCats]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminCats);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
