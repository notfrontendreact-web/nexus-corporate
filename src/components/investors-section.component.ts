import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-investors-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-14 sm:py-20 bg-[#080C14] min-h-screen" id="investors-section">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Header -->
        <div class="text-center max-w-3xl mx-auto mb-16">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#D4AF37]/15 text-[#DFBA52] border border-[#D4AF37]/30 mb-4">
            <span>💼 امور سهام، گزارشات مالی و حاکمیت شرکتی</span>
          </div>
          <h2 class="text-3xl sm:text-5xl font-black text-white mb-4">
            شفافیت مالی و تعهد به بازدهی پایدار سهامداران
          </h2>
          <p class="text-sm sm:text-base text-slate-300 leading-relaxed">
            دسترسی مستقیم به گزارش‌های حسابرسی‌شده بین‌المللی، تقویم مجامع عمومی و سامانه‌های پاسخگویی به سهامداران حقیقی و حقوقی.
          </p>
        </div>

        <!-- Top 3 KPI Pillars -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div class="p-6 rounded-2xl bg-[#0F172A] border border-[#D4AF37]/30 shadow-xl">
            <div class="flex items-center justify-between mb-4">
              <span class="text-xs font-bold text-slate-400">سود انباشته و حقوق صاحبان سهام</span>
              <span class="text-emerald-400">📈</span>
            </div>
            <div class="text-2xl font-black text-white font-mono mb-1">۲.۱ میلیارد دلار</div>
            <span class="text-xs text-emerald-400 font-semibold">+۲۸.۴٪ نسبت به دوره قبل</span>
          </div>

          <div class="p-6 rounded-2xl bg-[#0F172A] border border-[#D4AF37]/30 shadow-xl">
            <div class="flex items-center justify-between mb-4">
              <span class="text-xs font-bold text-slate-400">نسبت پوشش تعهدات (Solvency)</span>
              <span class="text-[#D4AF37]">🛡️</span>
            </div>
            <div class="text-2xl font-black text-white font-mono mb-1">۳.۴x</div>
            <span class="text-xs text-[#DFBA52] font-semibold">بالاتر از استانداردهای بازل III</span>
          </div>

          <div class="p-6 rounded-2xl bg-[#0F172A] border border-[#D4AF37]/30 shadow-xl">
            <div class="flex items-center justify-between mb-4">
              <span class="text-xs font-bold text-slate-400">رتبه اعتباری بین‌المللی</span>
              <span class="text-[#D4AF37]">✓</span>
            </div>
            <div class="text-2xl font-black text-white font-mono mb-1">AAA (Stable)</div>
            <span class="text-xs text-slate-300 font-semibold">چشم‌انداز پایدار درجه اعتباری</span>
          </div>
        </div>

        <!-- Financial Reports Table -->
        <div class="p-6 sm:p-8 rounded-3xl bg-[#0D1424] border border-[#D4AF37]/30 shadow-2xl mb-14">
          <div class="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
            <h3 class="text-lg font-bold text-white flex items-center gap-2">
              <span class="text-[#D4AF37]">📄</span>
              گزارش‌های رسمی حسابرسی‌شده و اسناد مالی
            </h3>
            <span class="text-xs text-slate-400 font-mono">دانلود مستقیم PDF</span>
          </div>

          <div class="space-y-4">
            <div
              *ngFor="let rep of financialReports"
              class="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-[#D4AF37]/50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div class="flex items-center gap-2 mb-1">
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-[#D4AF37]/15 text-[#DFBA52] border border-[#D4AF37]/30">
                    {{ rep.date }}
                  </span>
                  <span class="text-xs text-emerald-400 font-medium">{{ rep.status }}</span>
                </div>
                <h4 class="text-sm font-bold text-white">{{ rep.title }}</h4>
                <p class="text-xs text-slate-400 mt-1">حسابرس مستقل: {{ rep.auditor }}</p>
              </div>

              <button
                class="px-4 py-2 rounded-xl bg-slate-800 hover:bg-[#D4AF37] text-slate-200 hover:text-black text-xs font-bold transition-colors flex items-center gap-2 flex-shrink-0 cursor-pointer"
              >
                <span>📥</span>
                <span>دانلود ({{ rep.size }})</span>
              </button>
            </div>
          </div>
        </div>

        <!-- General Meetings Calendar -->
        <div class="p-6 sm:p-8 rounded-3xl bg-[#0D1424] border border-[#D4AF37]/30 shadow-2xl">
          <div class="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
            <h3 class="text-lg font-bold text-white flex items-center gap-2">
              <span class="text-[#D4AF37]">📅</span>
              تقویم و اطلاعیه‌های مجامع عمومی سهامداران
            </h3>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div *ngFor="let m of meetings" class="p-5 rounded-2xl bg-[#0F172A] border border-slate-800">
              <div class="flex items-center justify-between mb-3">
                <span class="text-xs font-mono text-[#D4AF37] font-bold">{{ m.date }}</span>
                <span [ngClass]="m.status === 'برگزار شده' ? 'bg-slate-800 text-slate-400' : 'bg-[#D4AF37]/20 text-[#DFBA52] border border-[#D4AF37]/40 animate-pulse'" class="text-[11px] px-2.5 py-0.5 rounded-full font-bold">
                  {{ m.status }}
                </span>
              </div>
              <h4 class="text-sm font-bold text-white mb-2">{{ m.title }}</h4>
              <p class="text-xs text-slate-300 leading-relaxed">{{ m.agenda }}</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  `
})
export class InvestorsSectionComponent {
  financialReports = [
    {
      title: 'گزارش حسابرسی‌شده مالی سال مالی ۱۴۰۲ هلدینگ لوتوس رویال',
      date: 'تیر ۱۴۰۳',
      auditor: 'موسسه حسابرسی بین‌المللی ارنست اند یانگ (EY)',
      size: '۸.۴ مگابایت',
      status: 'گزارش مقبول بدون بند شرط',
    },
    {
      title: 'صورت‌های مالی تلفیقی میان‌دوره‌ای ۶ ماهه اول ۱۴۰۳',
      date: 'آبان ۱۴۰۳',
      auditor: 'کمیته حسابرسی و تطبیق مقررات',
      size: '۴.۲ مگابایت',
      status: 'رشد ۲۲٪ سود خالص',
    },
    {
      title: 'منشور حاکمیت شرکتی و آیین‌نامه اخلاق حرفه‌ای سهامداری',
      date: 'شهریور ۱۴۰۳',
      auditor: 'شورای عالی انضباط مالی',
      size: '۲.۱ مگابایت',
      status: 'تایید هیئت مدیره',
    },
  ];

  meetings = [
    {
      title: 'مجمع عمومی عادی سالیانه منتهی به اسفند ۱۴۰۲',
      date: '۲۸ خرداد ۱۴۰۳',
      agenda: 'تصویب صورت‌های مالی و تقسیم سود نقدی ۸۵ درصدی',
      status: 'برگزار شده',
    },
    {
      title: 'مجمع عمومی فوق‌العاده افزایش سرمایه از محل تجدید ارزیابی دارایی‌ها',
      date: '۱۵ آذر ۱۴۰۳',
      agenda: 'افزایش سرمایه به میزان ۳۵۰ درصد جهت تامین مالی برج لوتوس رویال',
      status: 'در شرف برگزاری',
    },
  ];
}
