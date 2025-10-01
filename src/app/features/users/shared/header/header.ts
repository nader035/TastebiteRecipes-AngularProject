import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { RecipesService } from '../../../../services/recipes-service';
import { IRecipe } from '../../../../models/irecipe';

@Component({
  selector: 'app-header',
  imports: [RouterLink, FormsModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  private route = inject(Router);
  private recipesService = inject(RecipesService);
  recipes = this.recipesService.loadedRecipes;
  searchRecipes = signal<IRecipe[]>([]);
  searchTerm = signal('');

  ngOnInit(): void {
    this.recipesService.getRecipes().subscribe((recipes) => {
      this.searchRecipes.set(recipes);
    });
  }

  onSearch() {
    if (!this.searchTerm()) return;
    this.route.navigate(['/users', 'recipes'], {
      queryParams: { q: this.searchTerm() },
    });
    this.searchTerm.set('');
  }
  onSearchChange() {
    const term = this.searchTerm().trim().toLowerCase();
    if (!term) {
      return;
    }
    this.searchRecipes.set([]);

    this.recipesService.searchRecipes(term).subscribe((recipes) => {
      this.searchRecipes.set(recipes.slice(0, 5));
    });
  }
  selectRecipe(recipe: IRecipe) {
    this.route.navigate(['/users', 'recipes', recipe.id]);
    this.searchTerm.set('');
    this.searchRecipes.set([]);
  }
}
