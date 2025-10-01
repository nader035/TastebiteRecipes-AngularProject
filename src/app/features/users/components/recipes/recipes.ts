import { Component, inject, OnInit, signal } from '@angular/core';
import { PageContainer } from '../../shared/page-container/page-container';
import { PageTitle } from '../../shared/page-title/page-title';
import { RecipesService } from '../../../../services/recipes-service';
import { RecipeItem } from './recipe-item/recipe-item';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-recipes',
  imports: [PageContainer, PageTitle, RecipeItem],
  templateUrl: './recipes.html',
  styleUrl: './recipes.css',
})
export class Recipes implements OnInit {
  private recipesService = inject(RecipesService);
  recipes = this.recipesService.loadedRecipes;
  isFetching = signal(false);
  errorMessage = signal<string>('');
  private activitedRouter = inject(ActivatedRoute);
  queryParam = signal('');
  ngOnInit(): void {
    this.isFetching.set(true);
    this.activitedRouter.queryParams.subscribe({
      next: (params) => {
        if (params['q']) {
          this.queryParam.set(params['q']);
          this.recipesService.searchRecipes(params['q']).subscribe({
            next: (val) => {},
            complete: () => {
              this.isFetching.set(false);
            },
            error: (err) => {
              this.isFetching.set(false);
              this.errorMessage.set('An error occurred while fetching recipes');
            },
          });
        } else {
          this.recipesService.getRecipes().subscribe({
            next: (val) => {},
            complete: () => {
              this.isFetching.set(false);
            },
            error: (err) => {
              this.isFetching.set(false);
              this.errorMessage.set('An error occurred while fetching recipes');
            },
          });
        }
      },
    });
  }
}
