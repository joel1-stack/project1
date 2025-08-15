import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Darshboard } from './darshboard/darshboard';
import { Registration } from './registration/registration';
import { Settings } from './settings/settings';
import { Reports } from './reports/reports';
const routes: Routes = [
  {path:'',component:Darshboard},
  {path:'registration',component:Registration},
  {path:'reports',component:Reports}, 
  {path:'settings',component:Settings},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }