import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookSubMenuItem } from '../angular/models/holding.model';

@Component({
  selector: 'app-book-submenu',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      *ngIf="isOpen && data"
      class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl animate-fade-in"
      (click)="onBackdrop($event)"
    >
      <div class="relative w-full max-w-5xl max-h-[90vh] bg-[#0A0D17] border-2 border-[#D4AF37]/60 rounded-3xl shadow-[0_0_50px_rgba(212,175,55,0.3)] flex flex-col overflow-hidden text-right" dir="rtl">
        
        <!-- Header Bar -->
        <div class="px-6 py-4 bg-[#06080F] border-b border-[#D4AF37]/30 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <span class="text-xl text-[#D4AF37]">📖</span>
            <div>
              <h3 class="text-sm sm:text-base font-black text-white">{{ data.title }}</h3>
              <span class="text-[10px] text-[#DFBA52] font-mono">{{ data.categoryName }}</span>
            </div>
          </div>

          <button
            (click)="onClose()"
            class="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:text-white hover:border-[#D4AF37] text-xs font-bold cursor-pointer"
          >
            بستن کاتالوگ ✕
          </button>
        </div>

        <!-- 2-Page Book Spread Container -->
        <div class="flex-1 overflow-y-auto p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 custom-scrollbar">
          
          <!-- Left Book Page (Editorial Overview) -->
          <div class="p-6 rounded-2xl bg-gradient-to-b from-[#101728] to-[#0B0F1A] border border-[#D4AF37]/30 space-y-5">
            <div class="flex items-center justify-between">
              <span class="px-3 py-1 rounded-full text-[10px] font-bold bg-[#D4AF37]/20 text-[#DFBA52] border border-[#D4AF37]/40">
                {{ data.leftPage.badge }}
              </span>
              <span class="text-xs text-slate-400 font-mono">صفحه نخست</span>
            </div>

            <div class="relative h-44 rounded-xl overflow-hidden border border-[#D4AF37]/30 shadow-lg">
              <img [src]="data.leftPage.image" [alt]="data.leftPage.heading" class="w-full h-full object-cover" />
            </div>

            <div class="space-y-2">
              <h4 class="text-base font-black text-white">{{ data.leftPage.heading }}</h4>
              <p class="text-xs text-slate-300 leading-relaxed text-justify">{{ data.leftPage.description }}</p>
            </div>

            <div class="space-y-1.5 pt-2 border-t border-slate-800">
              <span class="text-[11px] font-bold text-[#DFBA52] block">محورهای استراتژیک:</span>
              <div *ngFor="let point of data.leftPage.keyPoints" class="flex items-center gap-2 text-xs text-slate-300">
                <span class="text-[#D4AF37]">✦</span>
                <span>{{ point }}</span>
              </div>
            </div>
          </div>

          <!-- Right Book Page (Subsidiary Directory) -->
          <div class="p-6 rounded-2xl bg-gradient-to-b from-[#101728] to-[#0B0F1A] border border-[#D4AF37]/30 space-y-4 flex flex-col justify-between">
            <div class="space-y-4">
              <div class="flex items-center justify-between border-b border-slate-800 pb-2">
                <h4 class="text-sm font-bold text-white">{{ data.rightPage.linksTitle }}</h4>
                <span class="text-xs text-slate-400 font-mono">صفحه دوم</span>
              </div>

              <div class="space-y-3">
                <div
                  *ngFor="let item of data.rightPage.items"
                  (click)="onNavigate(item.linkAction)"
                  class="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-[#D4AF37] transition-all cursor-pointer group flex items-start justify-between gap-3"
                >
                  <div>
                    <div class="flex items-center gap-2">
                      <span class="text-xs font-bold text-white group-hover:text-[#F5DE88] transition-colors">{{ item.title }}</span>
                      <span *ngIf="item.badge" class="px-2 py-0.5 rounded text-[9px] font-bold bg-[#D4AF37]/15 text-[#DFBA52]">{{ item.badge }}</span>
                    </div>
                    <p class="text-[11px] text-slate-400 mt-1">{{ item.desc }}</p>
                  </div>
                  <span class="text-xs text-[#D4AF37] group-hover:translate-x-[-3px] transition-transform">←</span>
                </div>
              </div>
            </div>

            <!-- Bottom Quote -->
            <div class="p-4 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-center">
              <p class="text-xs text-amber-200/90 italic font-serif">
                «{{ data.rightPage.featuredQuote }}»
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  `
})
export class BookSubMenuComponent {
  @Input() data: BookSubMenuItem | null = null;
  @Input() isOpen = false;
  @Output() closeMenu = new EventEmitter<void>();
  @Output() navigateAction = new EventEmitter<string>();

  onClose(): void {
    this.closeMenu.emit();
  }

  onNavigate(action: string): void {
    this.navigateAction.emit(action);
    this.closeMenu.emit();
  }

  onBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.onClose();
    }
  }
}
