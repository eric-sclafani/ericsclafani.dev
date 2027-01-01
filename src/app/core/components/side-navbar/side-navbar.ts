import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

interface NavTheme {
    label: string;
    route: string;
    icon: string;
}

@Component({
    selector: 'app-side-navbar',
    imports: [RouterLink, MatIconModule],
    templateUrl: './side-navbar.html',
    styleUrl: './side-navbar.css',
})
//https://windowsicons.alexmeub.com/
export class SideNavbar {
    themes: NavTheme[] = [
        {
            label: 'Home',
            route: 'home',
            icon: 'home',
        },
        {
            label: 'Nerd',
            route: 'nerd',
            icon: 'computer',
        },
        {
            label: 'Pixel',
            route: 'pixel',
            icon: 'grain',
        },
        {
            label: 'Win98',
            route: 'windows98',
            icon: '',
        },
    ];

    isOpen = false;

    onNavbarToggle() {
        this.isOpen = !this.isOpen;
    }
}
