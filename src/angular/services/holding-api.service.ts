import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of, delay, tap, catchError } from 'rxjs';
import { Article, GalleryPhoto, CorporateInquiry, HoldingStat } from '../models/holding.model';

@Injectable({
  providedIn: 'root'
})
export class LotusHoldingApiService {
  private http = inject(HttpClient);
  private readonly baseUrl = 'https://api.lotus-holding.com/api';

  // Angular 19 Signals for reactive state management
  public articlesSignal = signal<Article[]>([]);
  public photosSignal = signal<GalleryPhoto[]>([]);
  public inquiriesSignal = signal<CorporateInquiry[]>([]);
  public activeArticleSignal = signal<Article | null>(null);
  public activePhotoSignal = signal<GalleryPhoto | null>(null);
  public isLoadingSignal = signal<boolean>(false);

  // Computed signals
  public featuredArticles = computed(() => 
    this.articlesSignal().filter(a => a.featured || a.viewsCount > 1000).slice(0, 3)
  );

  public totalViews = computed(() =>
    this.articlesSignal().reduce((acc, a) => acc + a.viewsCount, 0)
  );

  /**
   * دریافت مقالات از بک‌اند C# ASP.NET Core
   */
  getArticles(category?: string, search?: string): Observable<Article[]> {
    this.isLoadingSignal.set(true);
    let params = new HttpParams();
    if (category && category !== 'همه') params = params.set('category', category);
    if (search) params = params.set('search', search);

    return this.http.get<Article[]>(`${this.baseUrl}/articles`, { params }).pipe(
      tap((articles) => {
        this.articlesSignal.set(articles);
        this.isLoadingSignal.set(false);
      }),
      catchError(() => {
        this.isLoadingSignal.set(false);
        return of([]);
      })
    );
  }

  /**
   * باز کردن مقاله با انیمیشن کتابی و افزایش شمارنده بازدید
   */
  openArticle(article: Article): void {
    this.activeArticleSignal.set(article);
    // ارسال لاگ بازدید به سرور
    this.http.post(`${this.baseUrl}/articles/${article.id}/view`, {}).subscribe();
  }

  closeArticle(): void {
    this.activeArticleSignal.set(null);
  }

  /**
   * باز کردن لایت‌باکس عکس
   */
  openPhoto(photo: GalleryPhoto): void {
    this.activePhotoSignal.set(photo);
  }

  closePhoto(): void {
    this.activePhotoSignal.set(null);
  }

  /**
   * افزودن مقاله جدید از پنل مدیریت
   */
  createArticle(newArticle: Article): Observable<Article> {
    return this.http.post<Article>(`${this.baseUrl}/articles`, newArticle).pipe(
      tap((created) => {
        this.articlesSignal.update(list => [created, ...list]);
      })
    );
  }

  /**
   * ارسال پیام استعلام سرمایه‌گذار
   */
  submitInquiry(inquiry: Omit<CorporateInquiry, 'id' | 'date' | 'status'>): Observable<CorporateInquiry> {
    return this.http.post<CorporateInquiry>(`${this.baseUrl}/inquiries`, inquiry).pipe(
      tap((saved) => {
        this.inquiriesSignal.update(list => [saved, ...list]);
      })
    );
  }
}
