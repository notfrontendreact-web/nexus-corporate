import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LotusHoldingApiService } from '../../services/holding-api.service';

@Component({
  selector: 'app-lotus-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="py-16 px-4 sm:px-6 lg:px-8 bg-[#080C14] min-h-screen">
      <div class="max-w-5xl mx-auto space-y-10">
        
        <div class="text-center space-y-3">
          <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-[#D4AF37]/15 text-[#DFBA52] border border-[#D4AF37]/30">
            <span>🏛️ دفتر مرکزی و استعلام‌های راهبردی</span>
          </div>
          <h2 class="text-2xl sm:text-4xl font-black text-white">
            ارتباط با مدیریت ارشد و سرمایه‌گذاری
          </h2>
          <p class="text-xs sm:text-sm text-slate-300">
            ارسال پروپوزال‌های کلان، درخواست‌های مشارکت در ساخت و هماهنگی جلسات هیئت‌مدیره
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <!-- Contact Info Card -->
          <div class="p-8 rounded-3xl bg-[#0F1424] border border-[#D4AF37]/30 space-y-6">
            <h3 class="text-lg font-bold text-white border-b border-slate-800 pb-3">اطلاعات تماس هلدینگ</h3>
            
            <div class="space-y-4 text-xs text-slate-300">
              <div class="flex items-start gap-3">
                <span class="text-[#D4AF37] text-base">📍</span>
                <div>
                  <span class="font-bold text-white block">دفتر مرکزی:</span>
                  <span>تهران، خیابان ولیعصر، بالاتر از پارک وی، برج دیپلماتیک لوتوس، طبقات ۳۲ تا ۳۵</span>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <span class="text-[#D4AF37] text-base">📞</span>
                <div>
                  <span class="font-bold text-white block">خطوط ویژه ارتباطی:</span>
                  <span class="font-mono">۰۲۱-۸۸۹۹۰۰۱۱ (۱۰ خط)</span>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <span class="text-[#D4AF37] text-base">✉️</span>
                <div>
                  <span class="font-bold text-white block">پست الکترونیک رسمی:</span>
                  <span class="font-mono">relations@lotus-holding.com</span>
                </div>
              </div>
            </div>

            <div class="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-[11px] text-slate-400 leading-relaxed">
              ساعات پاسخگویی دبیرخانه: شنبه تا چهارشنبه از ۸:۰۰ الی ۱۷:۰۰ • پنج‌شنبه‌ها ۸:۰۰ الی ۱۳:۰۰
            </div>
          </div>

          <!-- Inquiry Form -->
          <div class="p-8 rounded-3xl bg-[#0F1424] border border-[#D4AF37]/30">
            
            <div *ngIf="isSubmitted()" class="text-center py-12 space-y-4">
              <div class="w-14 h-14 rounded-full bg-emerald-900/40 text-emerald-400 border border-emerald-500/50 flex items-center justify-center text-2xl mx-auto">
                ✓
              </div>
              <h4 class="text-base font-bold text-white">درخواست شما با موفقیت ثبت شد</h4>
              <p class="text-xs text-slate-300">دبیرخانه هلدینگ در اسرع وقت از طریق ایمیل یا تماس تلفنی با شما ارتباط برقرار خواهد نمود.</p>
              <button (click)="isSubmitted.set(false)" class="px-4 py-2 rounded-xl bg-slate-800 text-xs font-bold text-slate-200">
                ارسال پیام دیگر
              </button>
            </div>

            <form *ngIf="!isSubmitted()" (ngSubmit)="onSubmit()" class="space-y-4 text-right">
              <div>
                <label class="block text-xs font-bold text-slate-300 mb-1">نام و نام خانوادگی / نام سازمان</label>
                <input type="text" [(ngModel)]="fullName" name="fullName" required class="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:border-[#D4AF37] outline-none" placeholder="مثال: دکتر علیرضا رادمنش" />
              </div>

              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-bold text-slate-300 mb-1">شماره تماس</label>
                  <input type="tel" [(ngModel)]="phone" name="phone" required class="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:border-[#D4AF37] outline-none" placeholder="۰۹۱۲..." />
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-300 mb-1">پست الکترونیک</label>
                  <input type="email" [(ngModel)]="email" name="email" required class="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:border-[#D4AF37] outline-none" placeholder="email@domain.com" />
                </div>
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-300 mb-1">دپارتمان مربوطه</label>
                <select [(ngModel)]="department" name="department" class="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 focus:border-[#D4AF37] outline-none">
                  <option value="سرمایه‌گذاری">امور سرمایه‌گذاری و جذب منابع</option>
                  <option value="توسعه پروژه‌ها">توسعه پروژه‌ها و مشارکت در ساخت</option>
                  <option value="روابط عمومی">روابط عمومی و امور بین‌الملل</option>
                  <option value="همکاری تجاری">همکاری‌های تجاری و B2B</option>
                </select>
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-300 mb-1">شرح پیام یا درخواست</label>
                <textarea rows="4" [(ngModel)]="message" name="message" required class="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:border-[#D4AF37] outline-none" placeholder="متن پیام خود را بنویسید..."></textarea>
              </div>

              <button type="submit" class="w-full py-3 rounded-xl bg-gradient-to-r from-[#AA7C11] via-[#D4AF37] to-[#AA7C11] text-black font-black text-xs shadow-lg hover:scale-[1.02] transition-all">
                ارسال رسمی درخواست
              </button>
            </form>

          </div>

        </div>

      </div>
    </section>
  `
})
export class LotusContactComponent {
  private apiService = inject(LotusHoldingApiService);

  fullName = '';
  phone = '';
  email = '';
  department: any = 'سرمایه‌گذاری';
  message = '';
  isSubmitted = signal<boolean>(false);

  onSubmit(): void {
    if (!this.fullName || !this.message) return;
    this.apiService.submitInquiry({
      fullName: this.fullName,
      email: this.email,
      phone: this.phone,
      companyName: '',
      subject: `درخواست استعلام از دپارتمان ${this.department}`,
      department: this.department,
      message: this.message
    }).subscribe();

    this.isSubmitted.set(true);
  }
}
