import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';

export const routes: Routes = [
  {
    path: 'mainPage',
    loadChildren: () => import('./components/components.module').then(m => m.ComponentsModule)
  }

];
@NgModule({
  imports: [RouterModule.forChild(routes)

  ],
  exports: [RouterModule],
} )

export class AppRoutingModule{

}
 

