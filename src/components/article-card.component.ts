import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Article } from '../angular/models/holding.model';

@Component({
  selector: 'app-article-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <article
      *ngIf="article"
      (click)="onClick()"
      class="group relative rounded-3xl overflow-hidden bg-[#0D1424] border border-[#D4AF37]/30 hover:border-[#D4AF37] transition-all duration-500 shadow-xl cursor-pointer flex flex-col justify-between"
    >
      <!-- Cover Image Banner -->
      <div class="relative h-52 w-full overflow-hidden">
        <img
          [src]="article.coverImage"
          [alt]="article.title"
          class="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-[#0D1424] via-[#0D1424]/40 to-transparent"></div>

        <div class="absolute top-4 right-4 z-10 flex items-center gap-2">
          <span class="px-3 py-1 rounded-full text-xs font-bold bg-black/80 backdrop-blur-md text-[#DFBA52] border border-[#D4AF37]/40">
            {{ article.category }}
          </span>
          <span *ngIf="article.featured" class="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-[#D4AF37] text-black">
            ویژه
          </span>
        </div>

        <div class="absolute bottom-3 left-4 z-10 text-[11px] font-mono text-slate-300 bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-lg border border-slate-700">
          ⏱️ {{ article.readingTimeMinutes }} دقیقه مطالعه
        </div>
      </div>

      <!-- Card Body -->
      <div class="p-6 flex flex-col justify-between flex-1 space-y-4">
        <div>
          <div class="flex items-center gap-2 text-xs text-slate-400 mb-2">
            <span>{{ article.publishDate }}</span>
            <span>•</span>
            <span>{{ article.viewsCount }} بازدید</span>
          </div>

          <h3 class="text-base sm:text-lg font-black text-white group-hover:text-[#F5DE88] transition-colors leading-snug">
            {{ article.title }}
          </h3>

          <p class="text-xs text-slate-300 mt-2 line-clamp-2 leading-relaxed">
            {{ article.summary }}
          </p>
        </div>

        <!-- Card Footer -->
        <div class="pt-4 border-t border-slate-800 flex items-center justify-between">
          <div class="flex items-center gap-2.5">
            <img [src]="article.author.avatar" [alt]="article.author.name" class="w-7 h-7 rounded-full object-cover border border-[#D4AF37]/50" />
            <div class="text-[11px]">
              <span class="text-white font-bold block">{{ article.author.name }}</span>
              <span class="text-slate-400 text-[10px]">{{ article.author.role }}</span>
            </div>
          </div>

          <div class="flex items-center gap-1 text-xs font-bold text-[#D4AF37] group-hover:translate-x-[-3px] transition-transform">
            <span>مطالعه کتابی</span>
            <span>←</span>
          </div>
        </div>
      </div>
    </article>
  `
})
export class ArticleCardComponent {
  @Input() article: Article | null = null;
  @Output() openArticle = new EventEmitter<Article>();

  onClick(): void {
    if (this.article) {
      this.openArticle.emit(this.article);
    }
  }
}
