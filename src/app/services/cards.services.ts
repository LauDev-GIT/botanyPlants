import { Injectable } from '@angular/core';
import { Card } from '../models/card';

@Injectable({
  providedIn: 'root',
})
export class CardsService {
  private cards: Card[] = [
    //
    new Card(
      'Plante1',
      '../../../assets/images/la_plante_araignee.webp',
      'Desolidariser',
    ),
    new Card(
      'Plante2',
      'Desolidariser',
      '../../../assets/images/le_pachira.webp',
    ),
    new Card(
      'Plante3',
      'Desolidariser',
      '../../../assets/images/plantes_porte_bohneur.webp',
    ),
  ];

  getCard(): Card[] {
    return [...this.cards];
  }
}
