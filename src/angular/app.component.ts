import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LotusHoldingApiService } from './services/holding-api.service';
import { HeaderComponent } from '../components/header.component';
import { HeroSectionComponent } from '../components/hero-section.component';
import { CompanyServicesComponent } from '../components/company-services.component';
import { ArticlesSectionComponent } from '../components/articles-section.component';
import { ArticleReaderModalComponent } from '../components/article-reader-modal.component';
import { BookSubMenuComponent } from '../components/book-submenu.component';
import { GallerySectionComponent } from '../components/gallery-section.component';
import { InvestorsSectionComponent } from '../components/investors-section.component';
import { ContactSectionComponent } from '../components/contact-section.component';
import { AdminPanelComponent } from '../components/admin-panel.component';
import { FooterComponent } from '../components/footer.component';
import { ActiveTab, Article, GalleryPhoto, BookSubMenuItem, CorporateInquiry } from './models/holding.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    HeroSectionComponent,
    CompanyServicesComponent,
    ArticlesSectionComponent,
    ArticleReaderModalComponent,
    BookSubMenuComponent,
    GallerySectionComponent,
    InvestorsSectionComponent,
    ContactSectionComponent,
    AdminPanelComponent,
    FooterComponent
  ],
  template: `
    <div class="min-h-screen bg-[#080C14] text-slate-100 flex flex-col font-sans selection:bg-[#D4AF37] selection:text-black" dir="rtl">
      
      <!-- Top Navigation -->
      <app-header 
        [activeTab]="activeTab()"
        (selectTabEvent)="onTabChange($event)"
        (openBookCatalog)="onOpenBookMenu($event)">
      </app-header>

      <!-- Main Body Router / View -->
      <main class="flex-1">
        
        <!-- HOME / HERO SECTION -->
        <ng-container *ngIf="activeTab() === 'home'">
          <app-hero-section
            [stats]="stats"
            (navigate)="onTabChange($event)"
            (openBookMenu)="onOpenBookMenu($event)">
          </app-hero-section>

          <app-company-services
            (navigate)="onTabChange($event)"
            (openBookCatalog)="onOpenBookMenu($event)">
          </app-company-services>

          <app-articles-section
            [articles]="articles()"
            (openArticle)="onOpenArticle($event)">
          </app-articles-section>
        </ng-container>

        <!-- ARTICLES TAB -->
        <ng-container *ngIf="activeTab() === 'articles'">
          <app-articles-section
            [articles]="articles()"
            (openArticle)="onOpenArticle($event)">
          </app-articles-section>
        </ng-container>

        <!-- GALLERY TAB -->
        <ng-container *ngIf="activeTab() === 'gallery'">
          <app-gallery-section
            [photos]="photos()">
          </app-gallery-section>
        </ng-container>

        <!-- INVESTORS TAB -->
        <ng-container *ngIf="activeTab() === 'investors'">
          <app-investors-section></app-investors-section>
        </ng-container>

        <!-- CONTACT TAB -->
        <ng-container *ngIf="activeTab() === 'contact'">
          <app-contact-section
            (submitInquiry)="onSubmitInquiry($event)">
          </app-contact-section>
        </ng-container>

        <!-- ADMIN TAB -->
        <ng-container *ngIf="activeTab() === 'admin'">
          <app-admin-panel
            [articles]="articles()"
            [photos]="photos()"
            [inquiries]="inquiries()">
          </app-admin-panel>
        </ng-container>

      </main>

      <!-- Modals -->
      <app-article-reader-modal 
        [article]="selectedArticle()"
        (closeReader)="selectedArticle.set(null)">
      </app-article-reader-modal>

      <app-book-submenu
        [data]="activeBookMenuData()"
        [isOpen]="isBookMenuOpen()"
        (closeMenu)="isBookMenuOpen.set(false)"
        (navigateAction)="onBookMenuNavigate($event)">
      </app-book-submenu>

      <!-- Footer -->
      <app-footer
        (navigate)="onTabChange($event)"
        (openBookCatalog)="onOpenBookMenu($event)">
      </app-footer>

    </div>
  `
})
export class AppComponent implements OnInit {
  private apiService = inject(LotusHoldingApiService);

  activeTab = signal<ActiveTab>('home');
  articles = this.apiService.articlesSignal;
  photos = this.apiService.photosSignal;
  inquiries = signal<CorporateInquiry[]>([]);
  selectedArticle = signal<Article | null>(null);

  isBookMenuOpen = signal<boolean>(false);
  activeBookMenuData = signal<BookSubMenuItem | null>(null);

  stats = [
    { id: '1', label: 'کل ارزش دارایی‌های تحت مدیریت', value: '۴.۸ میلیارد دلار', subtext: 'رشد ۲۸٪ سالانه', change: '+۲۸٪', iconName: 'TrendingUp' },
    { id: '2', label: 'ابَرپروژه‌های در دست احداث', value: '۲۴ مجتمع فاخر', subtext: 'استاندارد بین‌المللی LEED', change: 'فعال', iconName: 'Building2' },
    { id: '3', label: 'رتبه شفافیت و اعتبارسنجی', value: 'AAA بین‌المللی', subtext: 'حسابرسی ارنست اند یانگ', change: 'پایدار', iconName: 'ShieldCheck' },
    { id: '4', label: 'سهامداران حقیقی و حقوقی', value: '۱۲,۴۰۰+ سرمایه‌گذار', subtext: 'پوشش سود نقدی ۸۵٪', change: '+۱۵٪', iconName: 'Users' }
  ];

  ngOnInit(): void {
    this.apiService.getArticles().subscribe();
  }

  onTabChange(tab: ActiveTab): void {
    this.activeTab.set(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  onOpenBookMenu(menuKey: string): void {
    this.activeBookMenuData.set({
      id: 'book-holding',
      title: 'کاتالوگ رسمی شرکت‌های تابعه هلدینگ لوتوس رویال',
      categoryName: 'زیرمجموعه‌های تخصصی هلدینگ',
      leftPage: {
        heading: 'زیرساخت‌های یکپارچه سرمایه‌گذاری و توسعه',
        description: 'هلدینگ لوتوس با تجمیع تخصص در ۴ حوزه راهبردی معماری و ساخت، انرژی پاک، هوش مصنوعی و بازارهای فرامرزی، ارزش‌آفرینی پایدار خلق می‌کند.',
        image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85',
        badge: 'نسخه رسمی ۱۴۰۴',
        keyPoints: ['بیش از ۲۴ پروژه فعال', 'استانداردهای بین‌المللی LEED Gold', 'مدیریت ریسک در سطح جهانی']
      },
      rightPage: {
        linksTitle: 'دسترسی سریع به شرکت‌های گروه',
        items: [
          { title: 'شرکت مهندسی و ساخت لوتوس پالاس', desc: 'طراحی و اجرای ابرپروژه‌ها و برج‌های تجاری-مسکونی', iconName: 'building', linkAction: 'gallery', badge: 'عمران' },
          { title: 'شرکت انرژی‌های تجدیدپذیر لوتوس گرین', desc: 'نیروگاه‌های خورشیدی و بادی مقیاس صنعتی', iconName: 'zap', linkAction: 'investors', badge: 'انرژی' },
          { title: 'لوتوس ونچرز و هوش مصنوعی', desc: 'مدیریت دارایی‌ها و الگوریتم‌های هوش مصنوعی بازار', iconName: 'trending', linkAction: 'articles', badge: 'فناوری' }
        ],
        featuredQuote: 'سرمایه‌گذاری پایدار بر پایه دانش مهندسی، اصالت معماری و حاکمیت شرکتی'
      }
    });
    this.isBookMenuOpen.set(true);
  }

  onBookMenuNavigate(action: string): void {
    if (action === 'articles' || action === 'gallery' || action === 'investors' || action === 'contact') {
      this.activeTab.set(action as ActiveTab);
    }
  }

  onOpenArticle(article: Article): void {
    this.selectedArticle.set(article);
  }

  onSubmitInquiry(inquiry: Omit<CorporateInquiry, 'id' | 'date' | 'status'>): void {
    const newInquiry: CorporateInquiry = {
      ...inquiry,
      id: 'INQ-' + Date.now(),
      date: new Date().toLocaleDateString('fa-IR'),
      status: 'pending'
    };
    this.inquiries.update(prev => [newInquiry, ...prev]);
  }
}
