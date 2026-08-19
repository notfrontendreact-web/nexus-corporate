import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { BookSubMenuItem } from '../../models/holding.model';

@Component({
  selector: 'app-book-submenu',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="isOpen && data" class="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div class="relative w-full max-w-5xl bg-[#0F1424] border-2 border-[#D4AF37]/50 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.95)] overflow-hidden" [@bookSpreadAnimation]>
        
        <!-- Top Book Bar -->
        <div class="px-6 py-3 bg-gradient-to-r from-[#1A2333] via-[#0A0E18] to-[#1A2333] border-b border-[#D4AF37]/30 flex items-center justify-between">
          <div class="flex items-center gap-2 text-xs font-bold text-[#F5DE88]">
            <span>📖 کاتالوگ دوصفحه‌ای هلدینگ</span>
            <span class="text-slate-400 font-normal">| {{ data.categoryName }}</span>
          </div>
          <button (click)="close()" class="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800">
            ✕
          </button>
        </div>

        <!-- 2-Page Book Spread Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-slate-800 p-6 sm:p-8">
          
          <!-- Left Page: Cover & Summary -->
          <div class="p-4 sm:p-6 space-y-4">
            <span class="px-2.5 py-1 rounded bg-[#D4AF37]/20 text-[#DFBA52] text-xs font-bold">
              {{ data.leftPage.badge }}
            </span>
            <h3 class="text-xl sm:text-2xl font-black text-white">
              {{ data.leftPage.heading }}
            </h3>
            <p class="text-xs text-slate-300 leading-relaxed text-justify">
              {{ data.leftPage.description }}
            </p>
            <div class="rounded-2xl overflow-hidden border border-slate-700 shadow-md">
              <img [src]="data.leftPage.image" [alt]="data.leftPage.heading" class="w-full h-44 object-cover" />
            </div>
            <div class="space-y-1.5 pt-2">
              <div *ngFor="let pt of data.leftPage.keyPoints" class="text-xs text-slate-300 flex items-center gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>
                <span>{{ pt }}</span>
              </div>
            </div>
          </div>

          <!-- Right Page: Directory & Links -->
          <div class="p-4 sm:p-6 space-y-4">
            <h4 class="text-sm font-bold text-[#F5DE88] border-b border-slate-800 pb-2">
              {{ data.rightPage.linksTitle }}
            </h4>
            <div class="space-y-3">
              <div *ngFor="let item of data.rightPage.items" 
                   (click)="onLinkClick(item.linkAction)"
                   class="p-3 rounded-xl bg-slate-900/80 hover:bg-slate-800/90 border border-slate-800 hover:border-[#D4AF37]/50 cursor-pointer transition-all">
                <div class="flex items-center justify-between mb-1">
                  <h5 class="text-xs font-bold text-white">{{ item.title }}</h5>
                  <span *ngIf="item.badge" class="text-[9px] px-1.5 py-0.5 rounded bg-[#D4AF37]/20 text-[#DFBA52]">
                    {{ item.badge }}
                  </span>
                </div>
                <p class="text-[11px] text-slate-400">{{ item.desc }}</p>
              </div>
            </div>

            <div class="p-3.5 rounded-xl bg-[#080C14] border border-[#D4AF37]/30 text-xs italic text-[#D4AF37] leading-relaxed">
              «{{ data.rightPage.featuredQuote }}»
            </div>
          </div>

        </div>

      </div>
    </div>
  `,
  animations: [
    trigger('bookSpreadAnimation', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.92) rotateY(-15deg)' }),
        animate('350ms cubic-bezier(0.16, 1, 0.3, 1)', style({ opacity: 1, transform: 'scale(1) rotateY(0)' }))
      ]),
      transition(':leave', [
        animate('250ms ease-in', style({ opacity: 0, transform: 'scale(0.95)' }))
      ])
    ])
  ]
})
export class BookSubMenuComponent {
  @Input() data: BookSubMenuItem | null = null;
  @Input() isOpen = false;
  @Output() closeMenu = new EventEmitter<void>();
  @Output() navigateAction = new EventEmitter<string>();

  close(): void {
    this.closeMenu.emit();
  }

  onLinkClick(action: string): void {
    this.navigateAction.emit(action);
    this.close();
  }
}
