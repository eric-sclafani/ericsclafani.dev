import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {SideNavbar} from './core/components/side-navbar/side-navbar';


@Component({
  selector: 'app-root',
    imports: [RouterOutlet, SideNavbar],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
