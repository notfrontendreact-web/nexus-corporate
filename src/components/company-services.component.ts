import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActiveTab } from '../angular/models/holding.model';

interface DivisionItem {
  id: string;
  title: string;
  category: string;
  description: string;
  stats: string;
  iconSymbol: string;
  image: string;
  actionTab: ActiveTab;
}

@Component({
  selector: 'app-company-services',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-16 sm:py-20 bg-[#0A0E18] border-t border-b border-[#D4AF37]/20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Header -->
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-[#D4AF37]/15 text-[#DFBA52] border border-[#D4AF37]/30 mb-3">
              <span>🛡️ ساختار هلدینگ و شرکت‌های اقماری</span>
            </div>
            <h2 class="text-2xl sm:text-4xl font-black text-white">
              بازوهای اجرایی و ستون‌های اقتصادی لوتوس رویال
            </h2>
            <p class="text-sm text-slate-300 mt-2 max-w-2xl">
              تنوع‌بخشی ساختاریافته در چهار صنعت بنیادین با هم‌افزایی همه‌جانبه جهت تضمین رشد پایدار دارایی‌ها.
            </p>
          </div>

          <button
            (click)="onOpenCatalog('holding')"
            class="px-5 py-2.5 rounded-xl bg-slate-900 border border-[#D4AF37]/50 hover:border-[#D4AF37] text-[#F5DE88] text-xs font-bold transition-all flex items-center gap-2 shadow-lg w-fit cursor-pointer"
            id="open-catalog-divisions-btn"
          >
            <span class="text-[#D4AF37]">📖</span>
            <span>مطالعه منشور و کاتالوگ کتابی شرکت‌ها</span>
          </button>
        </div>

        <!-- Divisions Cards Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div
            *ngFor="let div of divisions"
            class="group relative rounded-3xl overflow-hidden bg-[#0F172A] border border-[#D4AF37]/30 hover:border-[#D4AF37] transition-all duration-500 shadow-xl flex flex-col justify-between"
          >
            <!-- Top Image Banner -->
            <div class="relative h-48 sm:h-56 w-full overflow-hidden">
              <img
                [src]="div.image"
                [alt]="div.title"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/50 to-transparent"></div>
              
              <div class="absolute top-4 right-4 z-10 flex items-center gap-2">
                <span class="px-3 py-1 rounded-full text-xs font-bold bg-black/80 backdrop-blur-md text-[#DFBA52] border border-[#D4AF37]/40">
                  {{ div.category }}
                </span>
              </div>

              <div class="absolute bottom-4 right-6 z-10 flex items-center gap-3">
                <div class="p-3 rounded-2xl bg-[#080C14] border border-[#D4AF37]/50 text-[#D4AF37] text-xl shadow-xl group-hover:scale-110 transition-transform">
                  {{ div.iconSymbol }}
                </div>
                <h3 class="text-xl font-black text-white group-hover:text-[#F5DE88] transition-colors">
                  {{ div.title }}
                </h3>
              </div>
            </div>

            <!-- Content -->
            <div class="p-6 sm:p-7 flex flex-col justify-between flex-1">
              <p class="text-sm text-slate-300 leading-relaxed mb-6 text-justify">
                {{ div.description }}
              </p>

              <div class="pt-4 border-t border-[#D4AF37]/20 flex items-center justify-between">
                <span class="text-xs font-mono font-bold text-[#DFBA52] bg-[#D4AF37]/10 px-3 py-1.5 rounded-lg border border-[#D4AF37]/30">
                  {{ div.stats }}
                </span>

                <button
                  (click)="onNavigate(div.actionTab)"
                  class="text-xs font-bold text-[#D4AF37] hover:text-[#F5DE88] flex items-center gap-1.5 group-hover:translate-x-[-4px] transition-transform cursor-pointer"
                >
                  <span>مشاهده جزئیات و پروژه‌ها</span>
                  <span>←</span>
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  `
})
export class CompanyServicesComponent {
  @Output() navigate = new EventEmitter<ActiveTab>();
  @Output() openBookCatalog = new EventEmitter<string>();

  divisions: DivisionItem[] = [
    {
      id: 'real-estate',
      title: 'لوتوس پالاس و ابنیه فاخر',
      category: 'طراحی و ساخت ابَرپروژه‌ها',
      description: 'طراحی، سرمایه‌گذاری و اجرای برج‌های مسکونی فوق‌لوکس، مجتمع‌های تجاری پایدار، هتل‌های ۵ ستاره بین‌المللی و ویلاهای اختصاصی.',
      stats: '۲۴ پروژه فعال | ۱.۸ میلیارد دلار ارزش',
      iconSymbol: '🏛️',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      actionTab: 'gallery',
    },
    {
      id: 'quantum-ventures',
      title: 'لوتوس ونچرز و هوش مصنوعی',
      category: 'سرمایه‌گذاری در فناوری‌های مرزشکن',
      description: 'حمایت مالی و فنی از زیرساخت‌های محاسباتی هوش مصنوعی مولد، مراکز داده پاک و راهکارهای فین‌تک بین‌المللی.',
      stats: '۱۶ شرکت در پورتفو | ۴۲٪ بازده سالانه',
      iconSymbol: '⚡',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
      actionTab: 'articles',
    },
    {
      id: 'green-energy',
      title: 'لوتوس انرژی و هیدروژن پاک',
      category: 'انرژی‌های تجدیدپذیر و کربن صفر',
      description: 'احداث نیروگاه‌های خورشیدی مگامقیاس، تاسیسات استحصال هیدروژن سبز و صادرات برق پاک به شبکه انتقال منطقه‌ای.',
      stats: '۲.۴ گیگاوات ظرفیت منصوبه',
      iconSymbol: '🌿',
      image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=800&q=80',
      actionTab: 'articles',
    },
    {
      id: 'global-trade',
      title: 'لوتوس ترید و زنجیره تامین فرامرزی',
      category: 'تجارت طلا، مواد معدنی و فلزات اساسی',
      description: 'تامین امن و تضمین‌شده شمش طلا، مس کاتد و مواد معدنی استراتژیک از طریق بنادر آزاد بین‌المللی با اعتبار اسنادی مطمئن.',
      stats: 'صادرات به ۱۲ کشور آسیایی و اروپایی',
      iconSymbol: '🌐',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
      actionTab: 'contact',
    },
  ];

  onNavigate(tab: ActiveTab): void {
    this.navigate.emit(tab);
  }

  onOpenCatalog(key: string): void {
    this.openBookCatalog.emit(key);
  }
}
