import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RecipesService } from '../../../../../services/recipes-service';
import { IRecipe } from '../../../../../models/irecipe';
import { PageContainer } from '../../../shared/page-container/page-container';
import { PageTitle } from '../../../shared/page-title/page-title';

@Component({
  selector: 'app-recipe-details',
  imports: [PageContainer, PageTitle],
  templateUrl: './recipe-details.html',
  styleUrl: './recipe-details.css',
})
export class RecipeDetails implements OnInit {
  private activitedRouter = inject(ActivatedRoute);
  private recipesService = inject(RecipesService);
  recipe = signal<IRecipe>({
    id: 0,
    name: '',
    ingredients: [],
    instructions: [],
    prepTimeMinutes: 0,
    cookTimeMinutes: 0,
    servings: 0,
    difficulty: '',
    cuisine: '',
    caloriesPerServing: 0,
    tags: [],
    userId: 0,
    image: '',
    rating: 0,
    reviewCount: 0,
    mealType: [],
  });
  isFetching = signal<boolean>(false);
  errorMessage = signal<string>('');
  ngOnInit(): void {
    this.isFetching.set(false);
    this.activitedRouter.paramMap.subscribe((params) => {
      if (!params.get('id')) return;
      this.isFetching.set(true);
      this.recipesService.getSingleRecipe(params.get('id')!).subscribe({
        next: (response) => {
          this.recipe.set(response);
        },
        complete: () => {
          this.isFetching.set(false);
        },
        error: (error) => {
          this.errorMessage.set(error.error.message);
          this.isFetching.set(false);
        },
      });
    });
  }
  print() {
    window.print();
  }
}
