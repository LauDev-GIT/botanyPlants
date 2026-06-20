import { Component, OnInit, Input } from '@angular/core';
import { FooterComponent } from '../footer/footer.component';
import { Card } from '../../models/card';
import { CardsService } from '../../services/cards.services';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'bpa-plant-lists',
  standalone: true,
  imports: [FooterComponent, UpperCasePipe],
  templateUrl: './plant-lists.component.html',
  styleUrl: './plant-lists.component.css',
})
export class PlantListsComponent implements OnInit {
  @Input() card!: Card;
  cards!: Card[];

  ngOnInit(): void {
    this.cards = this.cardsService.getCard();
  }

  constructor(private cardsService: CardsService) {}
}
