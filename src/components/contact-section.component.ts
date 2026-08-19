import { Component, EventEmitter, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CorporateInquiry } from '../angular/models/holding.model';

@Component({
  selector: 'app-contact-section',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="py-14 sm:py-20 bg-[#080C14] min-h-screen" id="contact-section">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Header -->
        <div class="text-center max-w-3xl mx-auto mb-16">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#D4AF37]/15 text-[#DFBA52] border border-[#D4AF37]/30 mb-4">
            <span>📞 ارتباط مستقیم با دفتر ریاست و دپارتمان‌های راهبردی</span>
          </div>
          <h2 class="text-3xl sm:text-5xl font-black text-white mb-4">
            آغاز یک همکاری تجاری و سرمایه‌گذاری بی‌همتا
          </h2>
          <p class="text-sm sm:text-base text-slate-300 leading-relaxed">
            مشاوران ارشد هلدینگ لوتوس رویال آماده پاسخگویی، تشکیل جلسات B2B و بررسی پیشنهادات سرمایه‌گذاری نهادی هستند.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <!-- Left Column: Official Contact Info -->
          <div class="lg:col-span-5 space-y-6">
            
            <!-- Headquarters Card -->
            <div class="p-7 rounded-3xl bg-[#0D1424] border border-[#D4AF37]/30 shadow-2xl space-y-6">
              <h3 class="text-xl font-black text-white flex items-center gap-2 pb-4 border-b border-slate-800">
                <span class="text-[#D4AF37]">🏛️</span>
                مقر اداری و کنسولگری تجاری
              </h3>

              <div class="space-y-4 text-sm text-slate-300">
                <div class="flex items-start gap-3">
                  <span class="text-[#D4AF37] text-lg">📍</span>
                  <div>
                    <strong class="text-white block text-xs">آدرس برج مرکزی:</strong>
                    <p class="text-xs text-slate-400 mt-0.5">
                      تهران، خیابان ولیعصر، تقاطع زعفرانیه، مجتمع دیپلماتیک لوتوس گرند، طبقه ۵۰ تا ۶۲
                    </p>
                  </div>
                </div>

                <div class="flex items-start gap-3">
                  <span class="text-[#D4AF37] text-lg">📞</span>
                  <div>
                    <strong class="text-white block text-xs">تلفن خط ویژه تشریفات:</strong>
                    <p class="text-xs font-mono text-[#DFBA52] mt-0.5" dir="ltr">
                      +98 21 2800 8800 (30 Lines)
                    </p>
                  </div>
                </div>

                <div class="flex items-start gap-3">
                  <span class="text-[#D4AF37] text-lg">✉️</span>
                  <div>
                    <strong class="text-white block text-xs">پست الکترونیک رسمی:</strong>
                    <p class="text-xs font-mono text-slate-300 mt-0.5">
                      invest&#64;lotus-holding.com
                    </p>
                  </div>
                </div>

                <div class="flex items-start gap-3">
                  <span class="text-[#D4AF37] text-lg">⏰</span>
                  <div>
                    <strong class="text-white block text-xs">ساعات کاری بخش پذیرش و سهام:</strong>
                    <p class="text-xs text-slate-400 mt-0.5">
                      شنبه تا چهارشنبه: ۸:۳۰ الی ۱۷:۰۰ | پنجشنبه‌ها: تا ۱۳:۰۰
                    </p>
                  </div>
                </div>
              </div>

              <!-- VIP Concierge Badge -->
              <div class="p-4 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center gap-3">
                <span class="text-xl text-[#D4AF37]">🛡️</span>
                <p class="text-xs text-amber-200/90 leading-relaxed font-medium">
                  برای سرمایه‌گذاری‌های بالای ۵ میلیون دلار، خدمات کنسیرژ اختصاصی و همراهی مشاور حقوقی بین‌الملل ارائه می‌گردد.
                </p>
              </div>
            </div>

          </div>

          <!-- Right Column: Contact & Proposal Form -->
          <div class="lg:col-span-7">
            <div class="p-8 sm:p-10 rounded-3xl bg-[#0F172A] border border-[#D4AF37]/40 shadow-2xl relative overflow-hidden">
              
              <div class="flex items-center justify-between pb-6 mb-6 border-b border-slate-800">
                <div>
                  <h3 class="text-xl font-black text-white">فرم رسمی درخواست و پیام تجاری</h3>
                  <p class="text-xs text-slate-400 mt-1">
                    پیام شما مستقیماً در پنل مدیریت هلدینگ ثبت و ظرف ۲۴ ساعت کاری بررسی می‌شود.
                  </p>
                </div>
                <span class="text-xl text-[#D4AF37]">✦</span>
              </div>

              <div *ngIf="submitted()" class="py-12 text-center space-y-4">
                <div class="w-16 h-16 rounded-full bg-emerald-900/40 border-2 border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto text-2xl font-bold">
                  ✓
                </div>
                <h4 class="text-xl font-black text-white">پیام شما با موفقیت در دبیرخانه ثبت شد</h4>
                <p class="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
                  کد رهگیری پیام شما <span class="font-mono text-[#D4AF37] font-bold">LOTUS-9842</span> است. کارشناسان دپارتمان {{ department }} با شما تماس حاصل خواهند کرد.
                </p>
                <button
                  (click)="resetForm()"
                  class="mt-6 px-6 py-2.5 rounded-xl bg-[#D4AF37] text-black text-xs font-bold cursor-pointer"
                >
                  ارسال پیام یا استعلام جدید
                </button>
              </div>

              <form *ngIf="!submitted()" (ngSubmit)="handleSubmit()" class="space-y-4">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="text-xs font-bold text-slate-300 block mb-1.5">
                      نام و نام خانوادگی <span class="text-rose-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      [(ngModel)]="fullName"
                      name="fullName"
                      placeholder="مثال: دکتر آرش راد"
                      class="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 focus:border-[#D4AF37] text-sm text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label class="text-xs font-bold text-slate-300 block mb-1.5">
                      پست الکترونیک (ایمیل) <span class="text-rose-400">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      [(ngModel)]="email"
                      name="email"
                      placeholder="info&#64;company.com"
                      class="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 focus:border-[#D4AF37] text-sm text-white focus:outline-none"
                      dir="ltr"
                    />
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="text-xs font-bold text-slate-300 block mb-1.5">
                      شماره تماس مستقیم
                    </label>
                    <input
                      type="tel"
                      [(ngModel)]="phone"
                      name="phone"
                      placeholder="۰۹۱۲..."
                      class="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 focus:border-[#D4AF37] text-sm text-white focus:outline-none"
                      dir="ltr"
                    />
                  </div>

                  <div>
                    <label class="text-xs font-bold text-slate-300 block mb-1.5">
                      نام سازمان یا شرکت
                    </label>
                    <input
                      type="text"
                      [(ngModel)]="companyName"
                      name="companyName"
                      placeholder="نام نهاد تجاری"
                      class="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 focus:border-[#D4AF37] text-sm text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="text-xs font-bold text-slate-300 block mb-1.5">
                      دپارتمان مقصد
                    </label>
                    <select
                      [(ngModel)]="department"
                      name="department"
                      class="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 focus:border-[#D4AF37] text-sm text-white focus:outline-none"
                    >
                      <option value="سرمایه‌گذاری">دپارتمان سرمایه‌گذاری و دارایی‌ها</option>
                      <option value="توسعه پروژه‌ها">دپارتمان ابنیه و پروژه‌های لوکس</option>
                      <option value="فناوری و هوش مصنوعی">دپارتمان هوش مصنوعی و ونچرز</option>
                      <option value="همکاری تجاری">معاونت امور بین‌الملل و بازرگانی</option>
                      <option value="روابط عمومی">روابط عمومی و امور رسانه</option>
                    </select>
                  </div>

                  <div>
                    <label class="text-xs font-bold text-slate-300 block mb-1.5">
                      موضوع درخواست
                    </label>
                    <input
                      type="text"
                      [(ngModel)]="subject"
                      name="subject"
                      placeholder="عنوان خلاصه مذاکره..."
                      class="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 focus:border-[#D4AF37] text-sm text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label class="text-xs font-bold text-slate-300 block mb-1.5">
                    شرح درخواست یا پیشنهاد تجاری <span class="text-rose-400">*</span>
                  </label>
                  <textarea
                    required
                    rows="4"
                    [(ngModel)]="message"
                    name="message"
                    placeholder="جزئیات طرح، حجم سرمایه‌گذاری مد نظر یا سوالات خود را به دقت مرقوم فرمایید..."
                    class="w-full p-3.5 rounded-xl bg-slate-900 border border-slate-700 focus:border-[#D4AF37] text-sm text-white focus:outline-none resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  class="w-full py-4 rounded-2xl bg-gradient-to-r from-[#AA7C11] via-[#D4AF37] to-[#AA7C11] text-black font-black text-sm shadow-[0_0_25px_rgba(212,175,55,0.3)] hover:scale-[1.01] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>✉️</span>
                  <span>ارسال نهایی درخواست به دبیرخانه هلدینگ</span>
                </button>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  `
})
export class ContactSectionComponent {
  @Output() submitInquiry = new EventEmitter<Omit<CorporateInquiry, 'id' | 'date' | 'status'>>();

  fullName = '';
  email = '';
  phone = '';
  companyName = '';
  subject = '';
  message = '';
  department: CorporateInquiry['department'] = 'سرمایه‌گذاری';
  submitted = signal<boolean>(false);

  handleSubmit(): void {
    if (!this.fullName || !this.email || !this.message) return;

    this.submitInquiry.emit({
      fullName: this.fullName,
      email: this.email,
      phone: this.phone,
      companyName: this.companyName,
      subject: this.subject || 'درخواست سرمایه‌گذاری و ارتباط سازمانی',
      message: this.message,
      department: this.department,
    });

    this.submitted.set(true);
  }

  resetForm(): void {
    this.submitted.set(false);
    this.fullName = '';
    this.email = '';
    this.phone = '';
    this.companyName = '';
    this.subject = '';
    this.message = '';
  }
}
