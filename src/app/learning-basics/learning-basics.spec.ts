import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LearningBasics } from './learning-basics';

describe('LearningBasics', () => {
  let component: LearningBasics;
  let fixture: ComponentFixture<LearningBasics>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LearningBasics]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LearningBasics);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
