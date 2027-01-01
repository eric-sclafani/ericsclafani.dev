import { Injectable } from '@angular/core';
import portfolioData from '../../data/portfolioData.json';

@Injectable({
    providedIn: 'root',
})
export class PortfolioService {
    private portfolioData: Portfolio = portfolioData;

    public getPortfolio() {
        return this.portfolioData;
    }
}

export type Skill = {
    id?: number;
    skill: string;
    iconUrl: string;
};

export type SkillSection = {
    label?: string;
    items: Skill[];
};

export type Link = {
    id?: number;
    iconUrl: string;
    linkUrl: string;
};

export type Project = {
    title: string;
    url: string;
    desc: string[];
};

export interface Portfolio {
    about: string[];
    research: string[];
    skills: SkillSection[];
    hobbies: string[];
    links: Link[];
    projects: Project[];
}
