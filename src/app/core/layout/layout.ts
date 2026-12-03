import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../../shared/components/header/header';

/** Marco de las pantallas con sesión: el header arriba y la pantalla de la ruta abajo. */
@Component({
  selector: 'app-layout',
  imports: [Header, RouterOutlet],
  templateUrl: './layout.html',
})
export class Layout {}
