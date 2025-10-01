import { Component, inject, OnInit, signal } from '@angular/core';
import { RecipesService } from '../../../../services/recipes-service';
import { IRecipe } from '../../../../models/irecipe';

@Component({
  selector: 'app-slider',
  imports: [],
  templateUrl: './slider.html',
  styleUrl: './slider.css',
})
export class Slider implements OnInit {
  private recipesService = inject(RecipesService);
  topRecipes = signal<IRecipe[]>([]);
  isFetching = signal(false);
  errorMessage = signal<string>('');
  ngOnInit(): void {
    this.isFetching.set(true);
    this.recipesService.getTopRecipes().subscribe({
      next: (recipes) => {
        this.topRecipes.set(recipes);
      },
      complete: () => {
        this.isFetching.set(false);
      },
      error: (error) => {
        this.errorMessage.set('Failed to load recipes. Please try again later.');
        this.isFetching.set(false);
      },
    });
  }
}
