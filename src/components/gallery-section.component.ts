import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GalleryPhoto } from '../angular/models/holding.model';
import { PhotoLightboxModalComponent } from './photo-lightbox-modal.component';

@Component({
  selector: 'app-gallery-section',
  standalone: true,
  imports: [CommonModule, PhotoLightboxModalComponent],
  template: `
    <section class="py-14 sm:py-20 bg-[#080C14] min-h-screen" id="gallery-section">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <!-- Section Header -->
        <div class="text-center max-w-3xl mx-auto space-y-4">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#D4AF37]/15 text-[#DFBA52] border border-[#D4AF37]/30">
            <span>🖼️ گالری رسانه‌ای و پروژه‌های شاخص</span>
          </div>
          <h2 class="text-3xl sm:text-5xl font-black text-white">
            شکوه معماری و شاهکارهای مهندسی لوتوس رویال
          </h2>
          <p class="text-sm sm:text-base text-slate-300 leading-relaxed">
            مجموعه تصاویر اختصاصی با کیفیت 4K از ابنیه فاخر، نیروگاه‌های انرژی تجدیدپذیر و مراکز نوآوری فناوری.
          </p>
        </div>

        <!-- Filter Chips -->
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

        <!-- Photo Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            *ngFor="let photo of filteredPhotos()"
            (click)="selectedPhoto.set(photo)"
            class="group relative rounded-3xl overflow-hidden bg-[#0F172A] border border-[#D4AF37]/30 hover:border-[#D4AF37] transition-all duration-500 shadow-xl cursor-pointer"
          >
            <div class="relative h-64 w-full overflow-hidden">
              <img [src]="photo.url" [alt]="photo.title" class="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700" />
              <div class="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/30 to-transparent"></div>

              <div class="absolute top-4 right-4 z-10">
                <span class="px-3 py-1 rounded-full text-xs font-bold bg-black/80 backdrop-blur-md text-[#DFBA52] border border-[#D4AF37]/40">
                  {{ photo.category }}
                </span>
              </div>
            </div>

            <div class="p-5 space-y-2">
              <div class="flex items-center justify-between text-xs text-slate-400 font-mono">
                <span>📍 {{ photo.location }}</span>
                <span>{{ photo.year }}</span>
              </div>
              <h3 class="text-base font-bold text-white group-hover:text-[#F5DE88] transition-colors">
                {{ photo.title }}
              </h3>
              <p class="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                {{ photo.description }}
              </p>
            </div>
          </div>
        </div>

      </div>

      <!-- Lightbox Modal -->
      <app-photo-lightbox-modal
        [photo]="selectedPhoto()"
        (closeLightbox)="selectedPhoto.set(null)"
      ></app-photo-lightbox-modal>
    </section>
  `
})
export class GallerySectionComponent {
  @Input() photos: GalleryPhoto[] = [];

  categories = ['همه', 'ابنیه فاخر و هتل‌ها', 'فناوری و مراکز داده', 'انرژی پاک', 'تجارت و فلزات'];
  selectedCategory = signal<string>('همه');
  selectedPhoto = signal<GalleryPhoto | null>(null);

  filteredPhotos(): GalleryPhoto[] {
    if (this.selectedCategory() === 'همه') return this.photos;
    return this.photos.filter(p => p.category === this.selectedCategory());
  }
}
