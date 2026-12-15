import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Service } from './service/service';
import { AboutUs } from './about-us/about-us';
import { Product } from './products/products';
import { Singlepage } from './singlepage/singlepage';


export const routes: Routes = [

    {path:"",component:Home},
    {path:'Service',component:Service},
    {path:'Products',component:Product},
    {path:'About us',component:AboutUs},
    {path:'product/:id',component:Singlepage},

];
