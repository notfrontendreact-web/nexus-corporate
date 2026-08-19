import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GalleryPhoto } from '../../models/holding.model';

@Component({
  selector: 'app-lotus-gallery',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-12 px-4 sm:px-6 lg:px-8 bg-[#080C14] min-h-screen">
      <div class="max-w-7xl mx-auto space-y-8">
        
        <!-- Section Header -->
        <div class="text-center max-w-3xl mx-auto space-y-3">
          <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-[#D4AF37]/15 text-[#DFBA52] border border-[#D4AF37]/30">
            <span>📷 آرشیو چندرسانه‌ای پروژه‌ها</span>
          </div>
          <h2 class="text-2xl sm:text-4xl font-black text-white">
            گالری تصاویر و معماری شاخص هلدینگ
          </h2>
          <p class="text-xs sm:text-sm text-slate-300">
            مجموعه مستندات تصویری با کیفیت Ultra HD از پروژه‌های فاخر، دستاوردها و رویدادهای بین‌المللی
          </p>
        </div>

        <!-- Filter Categories -->
        <div class="flex items-center justify-center gap-2 flex-wrap pb-4">
          <button 
            *ngFor="let cat of categories"
            (click)="selectedCat.set(cat)"
            [class.bg-gold-active]="selectedCat() === cat"
            class="px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-all">
            {{ cat }}
          </button>
        </div>

        <!-- Photo Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <div 
            *ngFor="let photo of filteredPhotos()"
            (click)="openPhoto.emit(photo)"
            class="group relative rounded-2xl overflow-hidden bg-[#0F1424] border border-[#D4AF37]/30 hover:border-[#D4AF37] cursor-pointer shadow-lg transition-all h-72">
            
            <img [src]="photo.imageUrl" [alt]="photo.title" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            
            <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-4 flex flex-col justify-end">
              <span class="text-[10px] px-2 py-0.5 rounded bg-[#D4AF37]/20 text-[#DFBA52] font-semibold w-fit mb-1">
                {{ photo.category }}
              </span>
              <h4 class="text-sm font-bold text-white group-hover:text-[#F5DE88] truncate">
                {{ photo.title }}
              </h4>
              <p class="text-xs text-slate-400 mt-0.5 truncate">{{ photo.location }}</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  `,
  styles: [`
    .bg-gold-active {
      background-color: #D4AF37 !important;
      color: #000000 !important;
      border-color: #D4AF37 !important;
    }
  `]
})
export class LotusGalleryComponent {
  @Input() photos: GalleryPhoto[] = [];
  @Output() openPhoto = new EventEmitter<GalleryPhoto>();

  categories = ['همه', 'معماری و ساخت', 'انرژی و صنعت', 'دفاتر مرکزی', 'رویدادهای بین‌المللی', 'افتخارات'];
  selectedCat = signal<string>('همه');

  filteredPhotos(): GalleryPhoto[] {
    const cat = this.selectedCat();
    if (cat === 'همه') return this.photos;
    return this.photos.filter(p => p.category === cat);
  }
}
