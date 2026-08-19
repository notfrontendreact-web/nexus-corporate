import { Component, EventEmitter, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActiveTab } from '../angular/models/holding.model';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <footer class="bg-[#050811] border-t-2 border-[#D4AF37]/30 text-slate-400 relative overflow-hidden">
      <!-- Top Gold Shimmer Border -->
      <div class="h-[2px] w-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          <!-- Col 1: Holding Brand -->
          <div class="lg:col-span-5 space-y-4">
            <div class="flex items-center gap-3">
              <div class="flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-[#1E293B] to-[#0A0E18] border border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.3)]">
                <span class="text-xl text-[#D4AF37]">👑</span>
              </div>
              <div>
                <h3 class="text-lg font-black text-white">هلدینگ بین‌المللی لوتوس رویال</h3>
                <span class="text-[10px] tracking-widest text-[#94A3B8]">
                  LOTUS ROYAL CONGLOMERATE
                </span>
              </div>
            </div>

            <p class="text-xs text-slate-300 leading-relaxed text-justify max-w-md">
              پیشرو در سرمایه‌گذاری‌های فرامرزی، توسعه ابنیه فاخر نئوکلاسیک، انرژی پاک و مدل‌های محاسباتی کوانتومی با رویکرد حاکمیت شرکتی پایدار و شفافیت مالی.
            </p>

            <div class="flex items-center gap-4 pt-2">
              <div class="flex items-center gap-1.5 text-xs text-slate-300">
                <span class="text-[#D4AF37]">🎖️</span>
                <span>گواهینامه ایزو ۹۰۰۱ و ۱۴۰۰۱</span>
              </div>
              <div class="flex items-center gap-1.5 text-xs text-slate-300">
                <span class="text-[#D4AF37]">🛡️</span>
                <span>حسابرسی رسمی بین‌المللی</span>
              </div>
            </div>
          </div>

          <!-- Col 2: Quick Links -->
          <div class="lg:col-span-3 space-y-3">
            <h4 class="text-sm font-bold text-white flex items-center gap-2">
              <span class="text-[#D4AF37]">🏛️</span>
              دسترسی سریع به بخش‌ها
            </h4>
            <ul class="space-y-2 text-xs">
              <li>
                <button (click)="onNav('home')" class="hover:text-[#DFBA52] transition-colors cursor-pointer">
                  • صفحه نخست و آمار کلان
                </button>
              </li>
              <li>
                <button (click)="onCatalog('holding')" class="hover:text-[#DFBA52] transition-colors flex items-center gap-1 text-[#DFBA52] cursor-pointer">
                  • زیرمنوی کتابی شرکت‌های تابعه
                  <span class="text-[9px] px-1.5 py-0.2 rounded bg-[#D4AF37]/20">کاتالوگ</span>
                </button>
              </li>
              <li>
                <button (click)="onNav('articles')" class="hover:text-[#DFBA52] transition-colors cursor-pointer">
                  • مقالات پژوهشی با انیمیشن کتابی
                </button>
              </li>
              <li>
                <button (click)="onNav('gallery')" class="hover:text-[#DFBA52] transition-colors cursor-pointer">
                  • گالری تصاویر با مشخصات فنی
                </button>
              </li>
              <li>
                <button (click)="onNav('investors')" class="hover:text-[#DFBA52] transition-colors cursor-pointer">
                  • امور سهامداران و صورت‌های مالی
                </button>
              </li>
              <li>
                <button (click)="onNav('admin')" class="text-[#D4AF37] font-bold hover:underline flex items-center gap-1 cursor-pointer">
                  • ورود به پنل مدیریت هلدینگ
                </button>
              </li>
            </ul>
          </div>

          <!-- Col 3: Newsletter -->
          <div class="lg:col-span-4 space-y-4">
            <h4 class="text-sm font-bold text-white flex items-center gap-2">
              <span class="text-[#D4AF37]">✉️</span>
              عضویت در خبرنامه تحلیلی لوتوس ریویو
            </h4>
            <p class="text-xs text-slate-300 leading-relaxed">
              تحلیل‌های فصلی اقتصاد کلان و فرصت‌های سرمایه‌گذاری اختصاصی را مستقیماً در صندوق ورودی ایمیل خود دریافت نمایید.
            </p>

            <form (ngSubmit)="handleSubscribe()" class="space-y-2">
              <div class="flex items-center gap-2">
                <input
                  type="email"
                  required
                  [(ngModel)]="email"
                  name="newsletterEmail"
                  placeholder="ایمیل کاری شما..."
                  class="flex-1 p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:border-[#D4AF37] focus:outline-none"
                  dir="ltr"
                />
                <button
                  type="submit"
                  class="px-4 py-2.5 rounded-xl bg-[#D4AF37] text-black text-xs font-bold hover:bg-[#F5DE88] transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span>عضویت</span>
                </button>
              </div>

              <div *ngIf="subscribed()" class="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
                <span>✓</span>
                ایمیل شما با موفقیت در لیست اشتراک ثبت گردید.
              </div>
            </form>
          </div>

        </div>

        <!-- Bottom Sub-footer -->
        <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            تمام حقوق مادی و معنوی این پرتال متعلق به <strong>هلدینگ بین‌المللی لوتوس رویال</strong> است. © ۲۰۲۶ - ۱۴۰۳
          </div>
          <div class="flex items-center gap-4 font-mono text-[11px]">
            <span>Angular 19 Standalone • ASP.NET Core 9 C# API Engine</span>
          </div>
        </div>

      </div>
    </footer>
  `
})
export class FooterComponent {
  @Output() navigate = new EventEmitter<ActiveTab>();
  @Output() openBookCatalog = new EventEmitter<string>();

  email = '';
  subscribed = signal<boolean>(false);

  onNav(tab: ActiveTab): void {
    this.navigate.emit(tab);
  }

  onCatalog(key: string): void {
    this.openBookCatalog.emit(key);
  }

  handleSubscribe(): void {
    if (!this.email) return;
    this.subscribed.set(true);
    setTimeout(() => {
      this.email = '';
      this.subscribed.set(false);
    }, 4000);
  }
}
