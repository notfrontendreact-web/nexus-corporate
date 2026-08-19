import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GalleryPhoto } from '../angular/models/holding.model';

@Component({
  selector: 'app-photo-lightbox-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      *ngIf="photo"
      class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-2xl animate-fade-in"
      (click)="onBackdrop($event)"
    >
      <div class="relative w-full max-w-5xl max-h-[92vh] bg-[#0C101C] border-2 border-[#D4AF37]/50 rounded-3xl shadow-[0_0_50px_rgba(212,175,55,0.3)] flex flex-col overflow-hidden text-right" dir="rtl">
        
        <!-- Lightbox Header -->
        <div class="px-6 py-4 bg-[#080C14] border-b border-[#D4AF37]/30 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <span class="px-3 py-1 rounded-full text-xs font-bold bg-[#D4AF37]/20 text-[#DFBA52] border border-[#D4AF37]/40">
              {{ photo.category }}
            </span>
            <h3 class="text-sm sm:text-base font-black text-white truncate max-w-md">{{ photo.title }}</h3>
          </div>

          <button
            (click)="onClose()"
            class="p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
          >
            ✕
          </button>
        </div>

        <!-- Lightbox Image and Details -->
        <div class="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 custom-scrollbar">
          <div class="relative rounded-2xl overflow-hidden border border-[#D4AF37]/30 max-h-[60vh]">
            <img [src]="photo.url" [alt]="photo.title" class="w-full h-full object-cover" />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div class="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
              <span class="text-xs text-slate-400 block">موقعیت پروژه</span>
              <span class="text-xs font-bold text-white block">{{ photo.location }}</span>
            </div>

            <div class="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
              <span class="text-xs text-slate-400 block">سال اتمام / فاز</span>
              <span class="text-xs font-bold text-[#DFBA52] font-mono block">{{ photo.year }}</span>
            </div>

            <div class="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
              <span class="text-xs text-slate-400 block">کیفیت رسانه</span>
              <span class="text-xs font-bold text-emerald-400 font-mono block">{{ photo.specs || '4K Ultra HD' }}</span>
            </div>
          </div>

          <p class="text-xs sm:text-sm text-slate-300 leading-relaxed text-justify">
            {{ photo.description }}
          </p>
        </div>

      </div>
    </div>
  `
})
export class PhotoLightboxModalComponent {
  @Input() photo: GalleryPhoto | null = null;
  @Output() closeLightbox = new EventEmitter<void>();

  onClose(): void {
    this.closeLightbox.emit();
  }

  onBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.onClose();
    }
  }
}
