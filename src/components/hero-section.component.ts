import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActiveTab, HoldingStat } from '../angular/models/holding.model';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="relative overflow-hidden bg-[#080C14] pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-[#D4AF37]/20">
      <!-- Ambient background glows -->
      <div class="absolute top-0 right-1/4 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div class="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-[#1E3A8A]/15 rounded-full blur-[140px] pointer-events-none"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <!-- Top Floating Badge -->
        <div class="flex justify-center mb-6">
          <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1A2333]/90 border border-[#D4AF37]/40 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
            <span class="text-[#D4AF37]">👑</span>
            <span class="text-xs font-bold text-[#F5DE88]">
              هلدینگ بین‌المللی لوتوس رویال • رتبه یک سرمایه‌گذاری و ابنیه فاخر
            </span>
            <span class="text-[#D4AF37] animate-pulse">✦</span>
          </div>
        </div>

        <!-- Hero Main Headline -->
        <div class="text-center max-w-4xl mx-auto mb-10">
          <h1 class="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
            آفرینش میراثی ماندگار در پیوند
            <span class="text-[#D4AF37]"> معماری اصیل، هوش مصنوعی </span>
            و انرژی‌های پایدار
          </h1>

          <p class="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl mx-auto text-justify sm:text-center">
            پرتال اختصاصی هلدینگ چندرشته‌ای لوتوس رویال؛ مرجع پژوهش‌های تحلیلی، کاتالوگ‌های کتابی ورق‌خور، گالری پروژه‌های فاخر بین‌المللی و بستری شفاف برای ارتباط با سهامداران و شرکای تجاری.
          </p>
        </div>

        <!-- Hero Interactive CTAs -->
        <div class="flex flex-wrap items-center justify-center gap-4 mb-16">
          <!-- Action 1: Articles with Book Animation -->
          <button
            (click)="onNavigate('articles')"
            class="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F5DE88] to-[#D4AF37] text-black font-black text-sm shadow-[0_0_25px_rgba(212,175,55,0.4)] hover:scale-105 transition-all flex items-center gap-2.5 cursor-pointer"
            id="hero-explore-articles"
          >
            <span>📖</span>
            <span>مطالعه مقالات با انیمیشن کتابی</span>
            <span>←</span>
          </button>

          <!-- Action 2: Open Book-spread catalog -->
          <button
            (click)="onOpenBookMenu('holding')"
            class="px-6 py-3.5 rounded-xl bg-[#0F172A] border border-[#D4AF37]/50 text-[#F5DE88] hover:border-[#D4AF37] hover:bg-[#1E293B] font-bold text-sm shadow-lg transition-all flex items-center gap-2.5 cursor-pointer"
            id="hero-open-book-catalog"
          >
            <span>👑</span>
            <span>گشودن زیرمنوی کتابی شرکت‌ها</span>
          </button>

          <!-- Action 3: Photo Gallery -->
          <button
            (click)="onNavigate('gallery')"
            class="px-6 py-3.5 rounded-xl bg-slate-900/90 border border-slate-700 text-slate-200 hover:text-white hover:border-slate-500 font-medium text-sm transition-all flex items-center gap-2 cursor-pointer"
            id="hero-explore-gallery"
          >
            <span>🖼️</span>
            <span>گالری تصاویر و پروژه‌ها</span>
          </button>
        </div>

        <!-- Corporate Metrics & KPI Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div
            *ngFor="let stat of stats"
            class="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-[#0F172A]/90 to-[#0A0E18] border border-[#D4AF37]/25 hover:border-[#D4AF37]/60 transition-all duration-300 shadow-lg group relative overflow-hidden"
          >
            <div class="absolute top-0 right-0 w-20 h-20 bg-[#D4AF37]/5 rounded-full blur-xl group-hover:bg-[#D4AF37]/10 transition-colors"></div>

            <div class="flex items-center justify-between mb-4">
              <div class="p-2.5 rounded-xl bg-slate-900 border border-[#D4AF37]/30 text-[#D4AF37] group-hover:scale-110 transition-transform text-lg">
                {{ getStatIcon(stat.iconName) }}
              </div>
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#D4AF37]/15 text-[#DFBA52] border border-[#D4AF37]/30 font-mono">
                {{ stat.change }}
              </span>
            </div>

            <div class="space-y-1">
              <span class="text-xs text-slate-400 font-medium block">{{ stat.label }}</span>
              <div class="text-xl sm:text-2xl font-black text-white group-hover:text-[#F5DE88] transition-colors">
                {{ stat.value }}
              </div>
              <span class="text-[11px] text-slate-400 block">{{ stat.subtext }}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  `
})
export class HeroSectionComponent {
  @Input() stats: HoldingStat[] = [];
  @Output() navigate = new EventEmitter<ActiveTab>();
  @Output() openBookMenu = new EventEmitter<string>();

  getStatIcon(name: string): string {
    switch (name) {
      case 'TrendingUp': return '📈';
      case 'Building2': return '🏛️';
      case 'ShieldCheck': return '🛡️';
      case 'Users': return '👥';
      default: return '👑';
    }
  }

  onNavigate(tab: ActiveTab): void {
    this.navigate.emit(tab);
  }

  onOpenBookMenu(key: string): void {
    this.openBookMenu.emit(key);
  }
}
