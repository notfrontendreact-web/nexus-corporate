import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActiveTab, BookSubMenuItem } from '../angular/models/holding.model';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="sticky top-0 z-40 w-full bg-[#080C14]/90 backdrop-blur-xl border-b border-[#D4AF37]/25 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
      <!-- Top Gold Accent Bar -->
      <div class="h-[2px] w-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-20">
          
          <!-- Right: Brand Identity & Crest -->
          <div 
            (click)="selectTab('home')"
            class="flex items-center gap-3 cursor-pointer group select-none"
            id="brand-logo"
          >
            <div class="relative flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-[#1E293B] via-[#0F172A] to-[#090D16] border border-[#D4AF37]/50 shadow-[0_0_15px_rgba(212,175,55,0.3)] group-hover:border-[#D4AF37] transition-all">
              <span class="text-xl text-[#D4AF37] transition-transform group-hover:scale-110 duration-300">👑</span>
              <div class="absolute -inset-0.5 rounded-xl bg-[#D4AF37]/20 blur-sm opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <div class="flex flex-col">
              <div class="flex items-center gap-1.5">
                <span class="text-lg font-black tracking-tight text-white group-hover:text-[#F5DE88] transition-colors">
                  هلدینگ لوتوس رویال
                </span>
                <span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#D4AF37]/20 text-[#DFBA52] border border-[#D4AF37]/40">
                  LOTUS
                </span>
              </div>
              <span class="text-[10px] font-medium tracking-widest text-[#94A3B8]">
                ROYAL INTERNATIONAL HOLDING
              </span>
            </div>
          </div>

          <!-- Center: Horizontal Navigation Menu with Book Submenus -->
          <nav class="hidden lg:flex items-center gap-1 xl:gap-2">
            <!-- Home -->
            <button
              (click)="selectTab('home')"
              class="px-3.5 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer"
              [ngClass]="activeTab === 'home' ? 'text-[#F5DE88] bg-[#D4AF37]/15 border border-[#D4AF37]/30 shadow-[0_0_10px_rgba(212,175,55,0.15)]' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'"
              id="nav-home"
            >
              صفحه اصلی
            </button>

            <!-- Book Submenu 1: Subsidiaries & Structure -->
            <div class="relative group">
              <button
                (click)="triggerBookMenu('holding')"
                class="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer"
                [ngClass]="activeTab === 'holding' ? 'text-[#F5DE88] bg-[#D4AF37]/15 border border-[#D4AF37]/30' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'"
                id="nav-holding-book"
              >
                <span>📖</span>
                <span>شرکت‌های تابعه</span>
                <span class="text-[10px] px-1.5 py-0.2 rounded-full bg-[#D4AF37]/20 text-[#DFBA52] font-mono border border-[#D4AF37]/30">
                  کتابی
                </span>
                <span class="text-xs text-slate-400">▼</span>
              </button>
            </div>

            <!-- Book Submenu 2: Publications & Articles -->
            <div class="relative group">
              <button
                (click)="triggerBookMenu('publications')"
                class="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer"
                [ngClass]="activeTab === 'articles' ? 'text-[#F5DE88] bg-[#D4AF37]/15 border border-[#D4AF37]/30' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'"
                id="nav-articles-book"
              >
                <span>📄</span>
                <span>نشریات و مقالات</span>
                <span class="text-[10px] px-1.5 py-0.2 rounded-full bg-[#D4AF37]/20 text-[#DFBA52] font-mono border border-[#D4AF37]/30">
                  ورق‌خور
                </span>
                <span class="text-xs text-slate-400">▼</span>
              </button>
            </div>

            <!-- Gallery Photos -->
            <button
              (click)="selectTab('gallery')"
              class="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer"
              [ngClass]="activeTab === 'gallery' ? 'text-[#F5DE88] bg-[#D4AF37]/15 border border-[#D4AF37]/30 shadow-[0_0_10px_rgba(212,175,55,0.15)]' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'"
              id="nav-gallery"
            >
              <span>🖼️</span>
              <span>گالری تصاویر</span>
            </button>

            <!-- Investors & Governance -->
            <button
              (click)="selectTab('investors')"
              class="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer"
              [ngClass]="activeTab === 'investors' ? 'text-[#F5DE88] bg-[#D4AF37]/15 border border-[#D4AF37]/30 shadow-[0_0_10px_rgba(212,175,55,0.15)]' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'"
              id="nav-investors"
            >
              <span>💼</span>
              <span>سهامداران</span>
            </button>

            <!-- Contact -->
            <button
              (click)="selectTab('contact')"
              class="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer"
              [ngClass]="activeTab === 'contact' ? 'text-[#F5DE88] bg-[#D4AF37]/15 border border-[#D4AF37]/30 shadow-[0_0_10px_rgba(212,175,55,0.15)]' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'"
              id="nav-contact"
            >
              <span>📞</span>
              <span>تماس و مشاوره</span>
            </button>
          </nav>

          <!-- Left: Actions & Admin Panel Button -->
          <div class="flex items-center gap-3">
            <!-- Luxury Management Button -->
            <button
              (click)="selectTab('admin')"
              class="relative overflow-hidden group px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer"
              [ngClass]="activeTab === 'admin' ? 'bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-black shadow-[0_0_20px_rgba(212,175,55,0.4)] border border-[#F5DE88]' : 'bg-gradient-to-r from-[#1E293B] via-[#0F172A] to-[#1E293B] text-[#F5DE88] border border-[#D4AF37]/50 hover:border-[#D4AF37] hover:shadow-[0_0_15px_rgba(212,175,55,0.25)]'"
              id="nav-admin-btn"
            >
              <span>🛡️</span>
              <span>قسمت مدیریت</span>
              <span class="text-[#D4AF37] animate-pulse">✦</span>
            </button>

            <!-- Mobile Menu Toggle -->
            <button
              (click)="mobileMenuOpen.set(!mobileMenuOpen())"
              class="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 lg:hidden cursor-pointer"
              id="mobile-menu-toggle"
            >
              <span *ngIf="mobileMenuOpen()">✕</span>
              <span *ngIf="!mobileMenuOpen()">☰</span>
            </button>
          </div>

        </div>
      </div>

      <!-- Mobile Navigation Drawer -->
      <div *ngIf="mobileMenuOpen()" class="lg:hidden border-t border-[#D4AF37]/20 bg-[#0A0F1A] px-4 pt-3 pb-6 space-y-2">
        <button
          (click)="selectTab('home'); mobileMenuOpen.set(false)"
          class="w-full text-right px-4 py-2.5 rounded-lg text-sm text-slate-200 hover:bg-slate-800"
        >
          صفحه اصلی
        </button>
        <button
          (click)="triggerBookMenu('holding'); mobileMenuOpen.set(false)"
          class="w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-sm text-[#DFBA52] bg-[#D4AF37]/10"
        >
          <span class="flex items-center gap-2">
            <span>📖</span>
            زیرمنوی کتابی شرکت‌های تابعه
          </span>
          <span class="text-xs px-2 py-0.5 rounded bg-[#D4AF37]/20">کاتالوگ</span>
        </button>
        <button
          (click)="triggerBookMenu('publications'); mobileMenuOpen.set(false)"
          class="w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-sm text-[#DFBA52] bg-[#D4AF37]/10"
        >
          <span class="flex items-center gap-2">
            <span>📄</span>
            نشریات و مقالات تخصصی
          </span>
          <span class="text-xs px-2 py-0.5 rounded bg-[#D4AF37]/20">ورق‌خور</span>
        </button>
        <button
          (click)="selectTab('articles'); mobileMenuOpen.set(false)"
          class="w-full text-right px-4 py-2.5 rounded-lg text-sm text-slate-200 hover:bg-slate-800"
        >
          همه مقاله‌ها
        </button>
        <button
          (click)="selectTab('gallery'); mobileMenuOpen.set(false)"
          class="w-full text-right px-4 py-2.5 rounded-lg text-sm text-slate-200 hover:bg-slate-800"
        >
          گالری تصاویر و پروژه‌ها
        </button>
        <button
          (click)="selectTab('investors'); mobileMenuOpen.set(false)"
          class="w-full text-right px-4 py-2.5 rounded-lg text-sm text-slate-200 hover:bg-slate-800"
        >
          امور سهامداران و حاکمیت
        </button>
        <button
          (click)="selectTab('contact'); mobileMenuOpen.set(false)"
          class="w-full text-right px-4 py-2.5 rounded-lg text-sm text-slate-200 hover:bg-slate-800"
        >
          تماس و فرم درخواست مشاوره
        </button>
        <button
          (click)="selectTab('admin'); mobileMenuOpen.set(false)"
          class="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold bg-[#D4AF37] text-black"
        >
          <span>🛡️</span>
          ورود به پنل مدیریت
        </button>
      </div>
    </header>
  `
})
export class HeaderComponent {
  @Input() activeTab: ActiveTab = 'home';
  @Output() selectTabEvent = new EventEmitter<ActiveTab>();
  @Output() openBookCatalog = new EventEmitter<string>();

  mobileMenuOpen = signal<boolean>(false);

  selectTab(tab: ActiveTab): void {
    this.selectTabEvent.emit(tab);
  }

  triggerBookMenu(key: string): void {
    this.openBookCatalog.emit(key);
  }
}
