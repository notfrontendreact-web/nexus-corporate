import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Article, GalleryPhoto, CorporateInquiry } from '../angular/models/holding.model';

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="py-10 px-4 sm:px-6 lg:px-8 bg-[#06080F] min-h-screen text-right" dir="rtl">
      <div class="max-w-7xl mx-auto space-y-8">
        
        <!-- Header -->
        <div class="p-6 rounded-3xl bg-[#0D1322] border border-[#D4AF37]/40 flex items-center justify-between flex-wrap gap-4">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-2xl bg-[#D4AF37] text-black flex items-center justify-center font-bold text-xl shadow-lg">
              ♛
            </div>
            <div>
              <h2 class="text-xl font-black text-white">سامانه مدیریت ارشد هلدینگ (Angular 19 Standalone)</h2>
              <p class="text-xs text-[#DFBA52] font-mono">طراحی و اجرا شده بر پایه Angular 19 با بک‌اند C# ASP.NET Core</p>
            </div>
          </div>

          <div class="flex items-center gap-2">
            <button (click)="activeTab.set('stats')" [class.active-tab]="activeTab() === 'stats'" class="tab-btn">آمار داشبورد</button>
            <button (click)="activeTab.set('articles')" [class.active-tab]="activeTab() === 'articles'" class="tab-btn">مدیریت مقالات</button>
            <button (click)="activeTab.set('gallery')" [class.active-tab]="activeTab() === 'gallery'" class="tab-btn">مدیریت گالری</button>
            <button (click)="activeTab.set('inquiries')" [class.active-tab]="activeTab() === 'inquiries'" class="tab-btn">پیام‌های استعلام</button>
          </div>
        </div>

        <!-- STATS TAB -->
        <div *ngIf="activeTab() === 'stats'" class="space-y-6">
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div class="p-6 rounded-2xl bg-[#0F1424] border border-slate-800 space-y-2">
              <span class="text-xs text-slate-400">تعداد مقالات پژوهشی</span>
              <div class="text-2xl font-black text-white font-mono">{{ articles.length }}</div>
              <span class="text-[11px] text-emerald-400 font-bold block">منتشر شده در پرتال</span>
            </div>

            <div class="p-6 rounded-2xl bg-[#0F1424] border border-slate-800 space-y-2">
              <span class="text-xs text-slate-400">تصاویر و پروژه‌های شاخص</span>
              <div class="text-2xl font-black text-[#D4AF37] font-mono">{{ photos.length }}</div>
              <span class="text-[11px] text-[#DFBA52] font-bold block">رزولوشن 4K</span>
            </div>

            <div class="p-6 rounded-2xl bg-[#0F1424] border border-slate-800 space-y-2">
              <span class="text-xs text-slate-400">مجموع استعلام‌های سهامداران</span>
              <div class="text-2xl font-black text-[#F5DE88] font-mono">{{ inquiries.length }}</div>
              <span class="text-[11px] text-amber-400 font-bold block">دبیرخانه مرکزی</span>
            </div>

            <div class="p-6 rounded-2xl bg-[#0F1424] border border-slate-800 space-y-2">
              <span class="text-xs text-slate-400">معماری سیستم</span>
              <div class="text-xl font-black text-white font-mono">Angular 19 + C#</div>
              <span class="text-[11px] text-emerald-400 font-bold block">Signals & Standalone</span>
            </div>
          </div>
        </div>

        <!-- ARTICLES TAB -->
        <div *ngIf="activeTab() === 'articles'" class="p-6 rounded-3xl bg-[#0F1424] border border-slate-800 space-y-6">
          <div class="flex items-center justify-between border-b border-slate-800 pb-4">
            <h3 class="text-lg font-bold text-white">فهرست مقالات هلدینگ</h3>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-right text-xs">
              <thead class="bg-slate-900/90 text-slate-400 border-b border-slate-800">
                <tr>
                  <th class="p-3">تصویر و عنوان</th>
                  <th class="p-3">دسته‌بندی</th>
                  <th class="p-3">نویسنده</th>
                  <th class="p-3">بازدید</th>
                  <th class="p-3">تاریخ</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-800 text-slate-200">
                <tr *ngFor="let a of articles" class="hover:bg-slate-900/40">
                  <td class="p-3 flex items-center gap-3">
                    <img [src]="a.coverImage" [alt]="a.title" class="w-10 h-10 rounded-xl object-cover" />
                    <span class="font-bold truncate max-w-sm">{{ a.title }}</span>
                  </td>
                  <td class="p-3 text-[#DFBA52]">{{ a.category }}</td>
                  <td class="p-3">{{ a.author.name }}</td>
                  <td class="p-3 font-mono">{{ a.viewsCount }}</td>
                  <td class="p-3 font-mono text-slate-400">{{ a.publishDate }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- INQUIRIES TAB -->
        <div *ngIf="activeTab() === 'inquiries'" class="p-6 rounded-3xl bg-[#0F1424] border border-slate-800 space-y-4">
          <h3 class="text-lg font-bold text-white border-b border-slate-800 pb-3">استعلام‌های واصله از سایت</h3>
          <div *ngIf="inquiries.length === 0" class="text-xs text-slate-400 py-8 text-center">
            هنوز پیامی ثبت نشده است.
          </div>
          <div class="space-y-3">
            <div *ngFor="let inq of inquiries" class="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div class="flex items-center justify-between text-xs">
                <h4 class="font-bold text-white">{{ inq.fullName }} ({{ inq.department }})</h4>
                <span class="text-slate-400 font-mono">{{ inq.date }}</span>
              </div>
              <p class="text-xs text-slate-300">{{ inq.message }}</p>
              <div class="text-[11px] text-[#DFBA52] font-mono">تماس: {{ inq.phone }} | ایمیل: {{ inq.email }}</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  `,
  styles: [`
    .tab-btn {
      padding: 0.5rem 1rem;
      border-radius: 0.75rem;
      font-size: 0.75rem;
      font-weight: 700;
      color: #94A3B8;
      background-color: #0F172A;
      border: 1px solid #1E293B;
      cursor: pointer;
      transition: all 0.2s;
    }
    .tab-btn:hover {
      color: #FFFFFF;
      background-color: #1E293B;
    }
    .active-tab {
      color: #000000 !important;
      background-color: #D4AF37 !important;
      border-color: #D4AF37 !important;
    }
  `]
})
export class AdminPanelComponent {
  @Input() articles: Article[] = [];
  @Input() photos: GalleryPhoto[] = [];
  @Input() inquiries: CorporateInquiry[] = [];

  activeTab = signal<'stats' | 'articles' | 'gallery' | 'inquiries'>('stats');
}
