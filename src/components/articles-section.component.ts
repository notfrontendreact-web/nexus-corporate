import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Article } from '../angular/models/holding.model';
import { ArticleCardComponent } from './article-card.component';

@Component({
  selector: 'app-articles-section',
  standalone: true,
  imports: [CommonModule, ArticleCardComponent],
  template: `
    <section class="py-14 sm:py-20 bg-[#080C14] min-h-screen" id="articles-section">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <!-- Section Header -->
        <div class="text-center max-w-3xl mx-auto space-y-4">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#D4AF37]/15 text-[#DFBA52] border border-[#D4AF37]/30">
            <span>📄 نشریه پژوهشی و تحلیلی لوتوس ریویو</span>
          </div>
          <h2 class="text-3xl sm:text-5xl font-black text-white">
            مقالات راهبردی، پژوهش‌های کلان و گزارش‌های آینده‌نگاری
          </h2>
          <p class="text-sm sm:text-base text-slate-300 leading-relaxed">
            روی هر مقاله کلیک کنید تا تجربه مطالعه کتابی با شبیه‌سازی ورق زدن، گوینده صوتی و افکت‌های دود را مشاهده فرمایید.
          </p>
        </div>

        <!-- Category Filters -->
        <div class="flex items-center justify-center gap-2 flex-wrap">
          <button
            *ngFor="let cat of categories"
            (click)="selectedCategory.set(cat)"
            class="px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer"
            [ngClass]="selectedCategory() === cat ? 'bg-[#D4AF37] text-black shadow-[0_0_15px_rgba(212,175,55,0.4)]' : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'"
          >
            {{ cat }}
          </button>
        </div>

        <!-- Articles Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <app-article-card
            *ngFor="let article of filteredArticles()"
            [article]="article"
            (openArticle)="onArticleClick($event)"
          ></app-article-card>
        </div>

      </div>
    </section>
  `
})
export class ArticlesSectionComponent {
  @Input() articles: Article[] = [];
  @Output() openArticle = new EventEmitter<Article>();

  categories = ['همه', 'معماری و ساخت', 'اقتصاد و دارایی', 'فناوری و هوش مصنوعی', 'انرژی پایدار'];
  selectedCategory = signal<string>('همه');

  filteredArticles(): Article[] {
    if (this.selectedCategory() === 'همه') return this.articles;
    return this.articles.filter(a => a.category === this.selectedCategory());
  }

  onArticleClick(article: Article): void {
    this.openArticle.emit(article);
  }
}
