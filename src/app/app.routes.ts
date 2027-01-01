import { Routes } from '@angular/router';
import { Home } from './themes/home/home';
import { Nerd } from './themes/nerd/nerd';

export const routes: Routes = [
    {
        path: 'home',
        component: Home,
    },
    {
        path: 'nerd',
        component: Nerd,
    },

    //----------------------------------------
    {
        path: '**',
        redirectTo: 'home',
    },
];
