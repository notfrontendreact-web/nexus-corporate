import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lotus-investors',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-16 px-4 sm:px-6 lg:px-8 bg-[#080C14] min-h-screen space-y-12">
      <div class="max-w-7xl mx-auto space-y-10">
        
        <!-- Header -->
        <div class="text-center max-w-3xl mx-auto space-y-3">
          <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-[#D4AF37]/15 text-[#DFBA52] border border-[#D4AF37]/30">
            <span>📊 مرکز روابط سرمایه‌گذاران و شفافیت مالی</span>
          </div>
          <h2 class="text-2xl sm:text-4xl font-black text-white">
            امور سهامداران و ساختار سرمایه‌گذاری
          </h2>
          <p class="text-xs sm:text-sm text-slate-300">
            گزارش‌های حسابرسی‌شده، صورت‌های مالی تلفیقی، تقویم مجامع عمومی و نرخ بازدهی دارایی‌ها
          </p>
        </div>

        <!-- Key Financial Metrics Bento Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="p-6 rounded-2xl bg-gradient-to-b from-[#131B2E] to-[#0A0E18] border border-[#D4AF37]/30 space-y-2">
            <span class="text-xs text-slate-400">ارزش کل سبد دارایی‌ها (AUM)</span>
            <div class="text-2xl font-black text-white font-mono">۴۵.۸ همت</div>
            <span class="text-[11px] text-emerald-400 font-bold block">↑ ۲۸.۴٪ رشد سالانه</span>
          </div>

          <div class="p-6 rounded-2xl bg-gradient-to-b from-[#131B2E] to-[#0A0E18] border border-[#D4AF37]/30 space-y-2">
            <span class="text-xs text-slate-400">بازده حقوق صاحبان سهام (ROE)</span>
            <div class="text-2xl font-black text-[#D4AF37] font-mono">۳۶.۲٪</div>
            <span class="text-[11px] text-emerald-400 font-bold block">↑ بالاتر از میانگین صنعت</span>
          </div>

          <div class="p-6 rounded-2xl bg-gradient-to-b from-[#131B2E] to-[#0A0E18] border border-[#D4AF37]/30 space-y-2">
            <span class="text-xs text-slate-400">رتبه اعتباری ملی</span>
            <div class="text-2xl font-black text-white font-mono">AAA / پایدار</div>
            <span class="text-[11px] text-slate-400 block">موسسه رتبه‌بندی اعتباری پایا</span>
          </div>

          <div class="p-6 rounded-2xl bg-gradient-to-b from-[#131B2E] to-[#0A0E18] border border-[#D4AF37]/30 space-y-2">
            <span class="text-xs text-slate-400">سود تقسیمی هر سهم (DPS)</span>
            <div class="text-2xl font-black text-[#F5DE88] font-mono">۲,۴۵۰ ریال</div>
            <span class="text-[11px] text-emerald-400 font-bold block">۹۲٪ تخصیص در مجمع اخیر</span>
          </div>
        </div>

        <!-- Financial Reports List -->
        <div class="p-6 sm:p-8 rounded-3xl bg-[#0F1424] border border-slate-800 space-y-4">
          <h3 class="text-lg font-bold text-white border-b border-slate-800 pb-3">
            گزارش‌های دوره‌ای و مصوبات مجامع (قابل دانلود)
          </h3>
          <div class="space-y-3">
            <div *ngFor="let rep of reports" class="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
              <div>
                <h4 class="text-xs font-bold text-white">{{ rep.title }}</h4>
                <p class="text-[10px] text-slate-400 mt-0.5">فرمت: PDF • حجم: {{ rep.size }} • تاریخ: {{ rep.date }}</p>
              </div>
              <button class="px-3 py-1.5 rounded-lg bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#DFBA52] text-xs font-bold hover:bg-[#D4AF37] hover:text-black transition-all">
                دانلود گزارش
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  `
})
export class LotusInvestorsComponent {
  reports = [
    { title: 'صورت‌های مالی حسابرسی‌شده تلفیقی سال مالی منتهی به اسفند ۱۴۰۳', size: '۴.۸ مگابایت', date: 'تیر ۱۴۰۴' },
    { title: 'گزارش تفسیری مدیریت و ارزیابی پروژه‌های عمرانی دوره ۶ ماهه', size: '۶.۱ مگابایت', date: 'مهر ۱۴۰۴' },
    { title: 'تصمیمات مجمع عمومی عادی سالیانه و نحوه پرداخت سود نقدی', size: '۱.۹ مگابایت', date: 'مرداد ۱۴۰۴' },
  ];
}
