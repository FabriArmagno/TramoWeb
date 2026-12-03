import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CardSiniestro } from './card-siniestro';

describe('CardSiniestro', () => {
  let component: CardSiniestro;
  let fixture: ComponentFixture<CardSiniestro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardSiniestro],
    }).compileComponents();

    fixture = TestBed.createComponent(CardSiniestro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
