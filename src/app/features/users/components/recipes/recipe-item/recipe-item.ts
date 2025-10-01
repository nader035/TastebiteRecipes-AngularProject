import { Component, inject, input } from '@angular/core';
import { IRecipe } from '../../../../../models/irecipe';
import { Router } from '@angular/router';

@Component({
  selector: 'app-recipe-item',
  imports: [],
  templateUrl: './recipe-item.html',
  styleUrl: './recipe-item.css',
  host: {
    '(click)': 'goToRecipeDetails()',
  },
})
export class RecipeItem {
  recipe = input.required<IRecipe>();
  private route = inject(Router);
  goToRecipeDetails() {
    this.route.navigate(['/users', 'recipes', this.recipe().id]);
  }
}
