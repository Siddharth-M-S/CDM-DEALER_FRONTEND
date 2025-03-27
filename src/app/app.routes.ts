import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { HomeComponent } from './home/home.component';
import { ViewcarComponent } from './viewcar/viewcar.component';
import { MyordersComponent } from './myorders/myorders.component';
import { CartComponent } from './cart/cart.component';
import { FgPassComponent } from './fg-pass/fg-pass.component';
import { NavigationComponent } from './navigation/navigation.component';
import { dealerAuthGuard } from './dealer-auth.guard';
import { ForgotpgComponent } from './forgotpg/forgotpg.component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' }, 
  { path: 'login', component: LoginComponent },
  {path:'forgotpg', component:ForgotpgComponent},
  { path: 'forgotpass', component: FgPassComponent },
  { path: 'navigation', component: NavigationComponent, canActivate:[dealerAuthGuard],
    children: [
      {path:'home',component:HomeComponent},
      { path: 'viewcar', component: ViewcarComponent},
      { path: 'myorders', component: MyordersComponent },
      { path: 'cart', component: CartComponent }
    ]
  }
];
