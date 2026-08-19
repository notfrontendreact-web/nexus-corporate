import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActiveTab } from '../../models/holding.model';

@Component({
  selector: 'app-lotus-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="sticky top-0 z-40 bg-[#080C14]/90 backdrop-blur-xl border-b border-[#D4AF37]/30 shadow-2xl">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-20">
          
          <!-- Brand Logo -->
          <div (click)="selectTab('home')" class="flex items-center gap-3 cursor-pointer group">
            <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1E293B] to-[#0A0E18] border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.3)]">
              <span class="text-xl font-bold">♛</span>
            </div>
            <div>
              <h1 class="text-base sm:text-lg font-black text-white group-hover:text-[#F5DE88] transition-colors">
                هلدینگ بین‌المللی لوتوس رویال
              </h1>
              <span class="text-[9px] tracking-widest text-[#94A3B8] font-mono block uppercase">
                Angular 19 • Enterprise Portal
              </span>
            </div>
          </div>

          <!-- Horizontal Menu with Book Catalogs -->
          <nav class="hidden lg:flex items-center gap-1">
            <button 
              (click)="selectTab('home')" 
              [class.bg-gold-active]="activeTab === 'home'"
              class="nav-btn">
              صفحه نخست
            </button>

            <!-- Book Dropdown Trigger 1 -->
            <button 
              (click)="openBookSubmenu('holding')" 
              class="nav-btn group flex items-center gap-1.5 text-[#DFBA52]">
              <span>شرکت‌های تابعه</span>
              <span class="text-[9px] px-1.5 py-0.5 rounded bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#F5DE88]">
                کاتالوگ کتابی
              </span>
            </button>

            <!-- Book Dropdown Trigger 2 -->
            <button 
              (click)="openBookSubmenu('publications')" 
              class="nav-btn group flex items-center gap-1.5 text-[#DFBA52]">
              <span>فصلنامه پژوهشی</span>
              <span class="text-[9px] px-1.5 py-0.5 rounded bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#F5DE88]">
                لوتوس ریویو
              </span>
            </button>

            <button 
              (click)="selectTab('articles')" 
              [class.bg-gold-active]="activeTab === 'articles'"
              class="nav-btn">
              مقالات تحلیلی
            </button>

            <button 
              (click)="selectTab('gallery')" 
              [class.bg-gold-active]="activeTab === 'gallery'"
              class="nav-btn">
              گالری رسانه
            </button>

            <button 
              (click)="selectTab('investors')" 
              [class.bg-gold-active]="activeTab === 'investors'"
              class="nav-btn">
              امور سهامداران
            </button>

            <button 
              (click)="selectTab('contact')" 
              [class.bg-gold-active]="activeTab === 'contact'"
              class="nav-btn">
              تماس و استعلام
            </button>
          </nav>

          <!-- Admin Panel & Search Actions -->
          <div class="flex items-center gap-3">
            <button 
              (click)="selectTab('admin')"
              class="px-4 py-2 rounded-xl bg-gradient-to-r from-[#AA7C11] via-[#D4AF37] to-[#AA7C11] text-black font-bold text-xs flex items-center gap-1.5 shadow-[0_0_15px_rgba(212,175,55,0.4)] hover:scale-105 transition-all">
              <span>مدیریت هلدینگ</span>
            </button>
          </div>

        </div>
      </div>
    </header>
  `,
  styles: [`
    .nav-btn {
      padding: 0.5rem 0.85rem;
      border-radius: 0.75rem;
      font-size: 0.8125rem;
      font-weight: 700;
      color: #CBD5E1;
      transition: all 0.2s;
    }
    .nav-btn:hover {
      color: #FFFFFF;
      background-color: rgba(255, 255, 255, 0.05);
    }
    .bg-gold-active {
      color: #080C14 !important;
      background-color: #D4AF37 !important;
      box-shadow: 0 4px 15px rgba(212, 175, 55, 0.3);
    }
  `]
})
export class LotusHeaderComponent {
  @Input() activeTab: ActiveTab = 'home';
  @Output() tabChange = new EventEmitter<ActiveTab>();
  @Output() bookMenuTrigger = new EventEmitter<string>();

  selectTab(tab: ActiveTab): void {
    this.tabChange.emit(tab);
  }

  openBookSubmenu(key: string): void {
    this.bookMenuTrigger.emit(key);
  }
}
