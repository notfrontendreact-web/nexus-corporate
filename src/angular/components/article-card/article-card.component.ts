import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Article } from '../../models/holding.model';

@Component({
  selector: 'app-article-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div 
      (click)="open()"
      class="group relative rounded-3xl overflow-hidden bg-gradient-to-b from-[#131B2E] to-[#0A0E1A] border border-[#D4AF37]/30 hover:border-[#D4AF37] transition-all duration-500 hover:-translate-y-2 cursor-pointer shadow-[0_10px_30px_rgba(0,0,0,0.6)] flex flex-col h-full">
      
      <!-- Cover Image with Book Spine Effect -->
      <div class="relative h-56 overflow-hidden">
        <img 
          [src]="article.coverImage" 
          [alt]="article.title" 
          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
        
        <div class="absolute inset-0 bg-gradient-to-t from-[#0A0E1A] via-transparent to-transparent"></div>
        
        <!-- Category & Read Time Badges -->
        <div class="absolute top-4 right-4 flex items-center gap-2">
          <span class="px-3 py-1 rounded-full text-[11px] font-bold bg-[#0A0E1A]/80 backdrop-blur-md text-[#DFBA52] border border-[#D4AF37]/40 shadow">
            {{ article.category }}
          </span>
        </div>

        <div class="absolute bottom-3 left-4 text-[10px] text-slate-300 font-mono bg-black/60 px-2 py-0.5 rounded backdrop-blur">
          {{ article.readTimeMinutes }} دقیقه مطالعه
        </div>
      </div>

      <!-- Content Area -->
      <div class="p-6 flex-1 flex flex-col justify-between">
        <div class="space-y-2">
          <h3 class="text-base sm:text-lg font-black text-white group-hover:text-[#F5DE88] transition-colors leading-snug">
            {{ article.title }}
          </h3>
          <p class="text-xs text-slate-300 line-clamp-3 leading-relaxed">
            {{ article.excerpt }}
          </p>
        </div>

        <!-- Card Footer -->
        <div class="pt-4 mt-4 border-t border-slate-800 flex items-center justify-between">
          <div class="flex items-center gap-2.5">
            <img [src]="article.author.avatar" [alt]="article.author.name" class="w-7 h-7 rounded-full object-cover border border-[#D4AF37]" />
            <div>
              <span class="text-xs font-bold text-slate-200 block">{{ article.author.name }}</span>
              <span class="text-[10px] text-slate-400 block">{{ article.publishDate }}</span>
            </div>
          </div>

          <span class="text-xs font-bold text-[#D4AF37] group-hover:translate-x-[-4px] transition-transform flex items-center gap-1">
            <span>گشودن کتاب</span>
            <span>←</span>
          </span>
        </div>
      </div>

    </div>
  `
})
export class ArticleCardComponent {
  @Input({ required: true }) article!: Article;
  @Output() openArticle = new EventEmitter<Article>();

  open(): void {
    this.openArticle.emit(this.article);
  }
}
