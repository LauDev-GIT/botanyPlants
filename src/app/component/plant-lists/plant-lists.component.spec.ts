import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlantListsComponent } from './plant-lists.component';

describe('PlantListsComponent', () => {
  let component: PlantListsComponent;
  let fixture: ComponentFixture<PlantListsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlantListsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlantListsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
