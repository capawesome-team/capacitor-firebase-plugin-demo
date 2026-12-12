import { Component, ChangeDetectionStrategy } from '@angular/core';
import { environment } from '@env/environment';
import { Platform } from '@ionic/angular/lazy';
import { initializeApp } from 'firebase/app';
import { getCrashlytics } from 'firebase/crashlytics';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class AppComponent {
  constructor(private readonly platform: Platform) {
    this.initializeFirebase();
  }

  public async initializeFirebase(): Promise<void> {
    if (this.platform.is('capacitor')) {
      return;
    }
    const app = initializeApp(environment.firebase);
    getCrashlytics(app);
  }
}
