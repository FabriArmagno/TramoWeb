import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CardPatente, formatoPatente, normalizarPatente } from './card-patente';

describe('CardPatente', () => {
  let fixture: ComponentFixture<CardPatente>;

  async function render(patente: string) {
    fixture.componentRef.setInput('patente', patente);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [CardPatente] }).compileComponents();
    fixture = TestBed.createComponent(CardPatente);
  });

  it('muestra el modelo viejo para ABC123', async () => {
    const el = await render('abc-123');
    expect(el.querySelector('.chapa.vieja')).toBeTruthy();
    expect(el.querySelector('.caracteres')?.textContent?.trim()).toBe('ABC 123');
  });

  it('muestra el modelo Mercosur para AB123CD', async () => {
    const el = await render('ab 123 cd');
    expect(el.querySelector('.chapa.mercosur')).toBeTruthy();
    expect(el.querySelector('.caracteres')?.textContent?.trim()).toBe('AB 123 CD');
  });

  it('muestra un estilo neutro si el formato no es válido', async () => {
    const el = await render('A1B2');
    expect(el.querySelector('.chapa.invalida')).toBeTruthy();
  });
});

describe('normalizarPatente / formatoPatente', () => {
  it('normaliza mayúsculas, espacios y guiones', () => {
    expect(normalizarPatente(' ab-123 cd ')).toBe('AB123CD');
  });

  it('detecta cada formato', () => {
    expect(formatoPatente('ABC123')).toBe('VIEJA');
    expect(formatoPatente('AB123CD')).toBe('MERCOSUR');
    expect(formatoPatente('ABCD12')).toBe('INVALIDA');
  });
});
