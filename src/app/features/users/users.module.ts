import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Home } from './components/home/home';
import { Recipes } from './components/recipes/recipes';
import { RecipeDetails } from './components/recipes/recipe-details/recipe-details';
import { NotFound } from './shared/not-found/not-found';

const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      {
        path: 'home',
        component: Home,
      },
      {
        path: 'recipes',
        component: Recipes,
      },
      {
        path: 'recipes/:id',
        component: RecipeDetails,
      },
      {
        path: 'categories',
        loadChildren: () =>
          import('../users/components/categories/categories.module').then(
            (m) => m.CategoriesModule
          ),
      },
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
      {
        path: '**',
        component: NotFound,
      },
    ],
  },
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UsersModule {}
