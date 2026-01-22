import { Component, signal, AfterViewInit, OnDestroy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./common/header/header";
import { Footer } from "./common/footer/footer";

@Component({
  selector: 'app-root',
  imports: [Header, RouterOutlet, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements AfterViewInit, OnDestroy {
  protected readonly title = signal('grocerry-mart');

  #resizeHandler = () => this.#updateLayoutVars();

  ngAfterViewInit(): void {
    this.#updateLayoutVars();
    window.addEventListener('resize', this.#resizeHandler);
  }

  ngOnDestroy(): void {
    window.removeEventListener('resize', this.#resizeHandler);
  }

  #updateLayoutVars(): void {
    const header = document.querySelector<HTMLElement>('.header-component');
    const footer = document.querySelector<HTMLElement>('.footer-component');
    const headerHeight = header?.offsetHeight ?? 0;
    const footerHeight = footer?.offsetHeight ?? 0;
    const root = document.documentElement;
    root.style.setProperty('--header-height', `${headerHeight}px`);
    root.style.setProperty('--footer-height', `${footerHeight}px`);
  }
}
