import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { Article } from '../../models/holding.model';

@Component({
  selector: 'app-article-reader',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="article" class="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-lg flex items-center justify-center p-2 sm:p-4 md:p-6">
      
      <!-- Ambient Smoke Backing Layer -->
      <div class="fixed inset-0 pointer-events-none opacity-40 mix-blend-screen bg-radial-smoke"></div>

      <!-- Main Reader Window (3D Book Open) -->
      <div class="relative w-full max-w-4xl bg-[#090D18] border-2 border-[#D4AF37]/60 rounded-3xl shadow-[0_30px_90px_rgba(0,0,0,0.95)] max-h-[92vh] flex flex-col overflow-hidden" [@bookModalAnimation]>
        
        <!-- Reader Header Toolbar -->
        <div class="p-4 sm:p-6 bg-gradient-to-r from-[#141C2E] via-[#090D18] to-[#141C2E] border-b border-[#D4AF37]/30 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <span class="px-3 py-1 rounded-full text-xs font-bold bg-[#D4AF37] text-black">
              {{ article.category }}
            </span>
            <span class="text-xs text-slate-400 font-mono">{{ article.readTimeMinutes }} دقیقه زمان مطالعه</span>
          </div>

          <div class="flex items-center gap-2">
            <button (click)="toggleAudio()" class="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-slate-200 hover:border-[#D4AF37] flex items-center gap-1.5 transition-all">
              <span>{{ isPlayingAudio() ? '⏸ توقف صوت' : '🔊 گوینده هوشمند' }}</span>
            </button>
            <button (click)="close()" class="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800">
              ✕
            </button>
          </div>
        </div>

        <!-- Scrollable Article Reading Body -->
        <div class="flex-1 overflow-y-auto p-6 sm:p-10 space-y-6 text-right" dir="rtl">
          
          <h1 class="text-2xl sm:text-3xl font-black text-white leading-tight">
            {{ article.title }}
          </h1>

          <!-- Author Info -->
          <div class="flex items-center gap-3 py-3 border-y border-slate-800">
            <img [src]="article.author.avatar" [alt]="article.author.name" class="w-10 h-10 rounded-full object-cover border border-[#D4AF37]" />
            <div>
              <h4 class="text-xs font-bold text-white">{{ article.author.name }}</h4>
              <p class="text-[10px] text-slate-400">{{ article.author.role }} • انتشار: {{ article.publishDate }}</p>
            </div>
          </div>

          <!-- Featured Cover Image -->
          <div class="rounded-2xl overflow-hidden border border-slate-800 shadow-xl">
            <img [src]="article.coverImage" [alt]="article.title" class="w-full max-h-96 object-cover" />
          </div>

          <!-- Excerpt Lead -->
          <div class="p-4 rounded-2xl bg-gradient-to-r from-[#D4AF37]/15 to-transparent border-r-4 border-[#D4AF37] text-sm text-[#F5DE88] font-medium leading-relaxed">
            {{ article.excerpt }}
          </div>

          <!-- Article Content Text -->
          <div class="text-sm sm:text-base text-slate-300 leading-loose space-y-4 whitespace-pre-line font-sans">
            {{ article.content }}
          </div>

          <!-- Tags -->
          <div class="pt-6 border-t border-slate-800 flex items-center gap-2 flex-wrap">
            <span class="text-xs text-slate-400">برچسب‌ها:</span>
            <span *ngFor="let tag of article.tags" class="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-[#DFBA52]">
              #{{ tag }}
            </span>
          </div>

        </div>

      </div>

    </div>
  `,
  animations: [
    trigger('bookModalAnimation', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.9) rotateY(-18deg)' }),
        animate('400ms cubic-bezier(0.16, 1, 0.3, 1)', style({ opacity: 1, transform: 'scale(1) rotateY(0)' }))
      ]),
      transition(':leave', [
        animate('250ms ease-in', style({ opacity: 0, transform: 'scale(0.95)' }))
      ])
    ])
  ]
})
export class ArticleReaderComponent {
  @Input() article: Article | null = null;
  @Output() closeReader = new EventEmitter<void>();

  isPlayingAudio = signal<boolean>(false);

  toggleAudio(): void {
    this.isPlayingAudio.update(v => !v);
  }

  close(): void {
    this.closeReader.emit();
  }
}
