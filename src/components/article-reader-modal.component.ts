import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Article } from '../angular/models/holding.model';

@Component({
  selector: 'app-article-reader-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      *ngIf="article"
      class="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-xl animate-fade-in"
      (click)="onBackdropClick($event)"
    >
      <div class="relative w-full max-w-5xl max-h-[92vh] bg-[#0C101C] border-2 border-[#D4AF37]/50 rounded-3xl shadow-[0_0_50px_rgba(212,175,55,0.25)] flex flex-col overflow-hidden text-right" dir="rtl">
        
        <!-- Top Toolbar -->
        <div class="px-6 py-4 bg-[#080C14] border-b border-[#D4AF37]/30 flex items-center justify-between flex-wrap gap-3">
          <div class="flex items-center gap-3">
            <span class="px-3 py-1 rounded-full text-xs font-bold bg-[#D4AF37]/20 text-[#DFBA52] border border-[#D4AF37]/40">
              📖 حالت مطالعه کتابی لوتوس
            </span>
            <span class="text-xs text-slate-400 font-mono hidden sm:inline">
              {{ article.readingTimeMinutes }} دقیقه مطالعه • {{ article.publishDate }}
            </span>
          </div>

          <div class="flex items-center gap-2">
            <!-- Text Size Controls -->
            <div class="flex items-center bg-slate-900 border border-slate-700 rounded-xl p-1 text-xs">
              <button (click)="fontSize.set('sm')" class="px-2 py-1 rounded-lg" [class.bg-[#D4AF37]]="fontSize() === 'sm'" [class.text-black]="fontSize() === 'sm'">A-</button>
              <button (click)="fontSize.set('base')" class="px-2 py-1 rounded-lg" [class.bg-[#D4AF37]]="fontSize() === 'base'" [class.text-black]="fontSize() === 'base'">A</button>
              <button (click)="fontSize.set('lg')" class="px-2 py-1 rounded-lg" [class.bg-[#D4AF37]]="fontSize() === 'lg'" [class.text-black]="fontSize() === 'lg'">A+</button>
            </div>

            <!-- Speech Audio Toggle -->
            <button
              (click)="toggleSpeech()"
              class="px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all"
              [ngClass]="isSpeaking() ? 'bg-amber-500/20 text-amber-300 border-amber-500 animate-pulse' : 'bg-slate-900 text-slate-300 border-slate-700'"
            >
              <span>{{ isSpeaking() ? '🔊 در حال پخش' : '🔈 خوانش صوتی' }}</span>
            </button>

            <!-- Close Button -->
            <button
              (click)="close()"
              class="p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:text-white hover:border-[#D4AF37] cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>

        <!-- Scrollable Book Pages Container -->
        <div class="flex-1 overflow-y-auto p-6 sm:p-10 space-y-8 custom-scrollbar">
          
          <!-- Article Header -->
          <div class="space-y-4 max-w-3xl mx-auto text-center">
            <h1 class="text-2xl sm:text-4xl font-black text-white leading-tight">
              {{ article.title }}
            </h1>
            <p class="text-sm sm:text-base text-[#DFBA52] leading-relaxed font-medium">
              {{ article.summary }}
            </p>

            <div class="flex items-center justify-center gap-3 pt-2">
              <img [src]="article.author.avatar" [alt]="article.author.name" class="w-10 h-10 rounded-full object-cover border border-[#D4AF37]" />
              <div class="text-right text-xs">
                <span class="text-white font-bold block">{{ article.author.name }}</span>
                <span class="text-slate-400">{{ article.author.role }}</span>
              </div>
            </div>
          </div>

          <!-- Featured Cover Image with Gold Frame -->
          <div class="relative max-w-4xl mx-auto rounded-3xl overflow-hidden border-2 border-[#D4AF37]/40 shadow-2xl">
            <img [src]="article.coverImage" [alt]="article.title" class="w-full h-72 sm:h-96 object-cover" />
          </div>

          <!-- Article Content Typography -->
          <div
            class="max-w-3xl mx-auto leading-relaxed text-slate-200 space-y-6 text-justify"
            [ngClass]="{
              'text-sm': fontSize() === 'sm',
              'text-base': fontSize() === 'base',
              'text-lg': fontSize() === 'lg'
            }"
          >
            <p class="font-bold text-[#F5DE88]">
              {{ article.summary }}
            </p>
            <div class="whitespace-pre-line leading-loose text-slate-300">
              {{ article.content }}
            </div>
          </div>

          <!-- Tags & Keywords -->
          <div class="max-w-3xl mx-auto pt-6 border-t border-slate-800 flex items-center gap-2 flex-wrap">
            <span class="text-xs text-slate-400">کلیدواژه‌ها:</span>
            <span
              *ngFor="let tag of article.tags"
              class="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs text-[#DFBA52]"
            >
              #{{ tag }}
            </span>
          </div>

        </div>

      </div>
    </div>
  `
})
export class ArticleReaderModalComponent {
  @Input() article: Article | null = null;
  @Output() closeReader = new EventEmitter<void>();

  fontSize = signal<'sm' | 'base' | 'lg'>('base');
  isSpeaking = signal<boolean>(false);

  close(): void {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.isSpeaking.set(false);
    this.closeReader.emit();
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.close();
    }
  }

  toggleSpeech(): void {
    if (!('speechSynthesis' in window) || !this.article) return;

    if (this.isSpeaking()) {
      window.speechSynthesis.cancel();
      this.isSpeaking.set(false);
      return;
    }

    window.speechSynthesis.cancel();
    const textToRead = `${this.article.title}. ${this.article.summary}. ${this.article.content.substring(0, 500)}`;
    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.lang = 'fa-IR';
    utterance.rate = 0.95;

    utterance.onend = () => {
      this.isSpeaking.set(false);
    };

    utterance.onerror = () => {
      this.isSpeaking.set(false);
    };

    window.speechSynthesis.speak(utterance);
    this.isSpeaking.set(true);
  }
}
