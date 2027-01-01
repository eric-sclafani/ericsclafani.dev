import {Component, inject, OnInit} from '@angular/core';
import {Link, PortfolioService, Project, SkillSection,} from '../../core/services/portfolio.service';
import {MatIconModule} from '@angular/material/icon';
import {NgOptimizedImage} from '@angular/common';
import {CdkDrag} from '@angular/cdk/drag-drop';

@Component({
    selector: 'app-home',
    imports: [MatIconModule, NgOptimizedImage, CdkDrag],
    templateUrl: './home.html',
    styleUrl: './home.css',
})
export class Home implements OnInit {
    about: string[];
    research: string[];
    hobbies: string[];
    skillSections: SkillSection[];
    links: Link[];
    projects: Project[];
    private readonly portfolioDataService = inject(PortfolioService);

    ngOnInit() {
        this.initPortfolioData();
    }

    private initPortfolioData() {
        const data = this.portfolioDataService.getPortfolio();
        this.about = data.about;
        this.research = data.research;
        this.hobbies = data.hobbies;
        this.skillSections = data.skills;
        this.links = data.links;
        this.projects = data.projects;
    }
}
