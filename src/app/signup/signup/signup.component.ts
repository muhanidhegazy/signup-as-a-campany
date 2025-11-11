import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TranslateModule],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss']
})
export class SignupComponent {
  logoPreview: string | ArrayBuffer | null = null;

  signupForm = this.fb.group({
    companyArabicName: ['', Validators.required],
    companyEnglishName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phoneNumber: ['', Validators.pattern(/^(\+\d{1,3}[- ]?)?\d{10,}$/)],
    websiteUrl: ['', Validators.required],
    logo: [null]
  });

  constructor(private fb: FormBuilder, private translate: TranslateService) {
    // أضف اللغات المدعومة
    this.translate.addLangs(['en', 'ar']);
    // ضبط اللغة الافتراضية
    this.translate.setDefaultLang('en');

    // حاول استخدام اللغة التي اختارها المتصفح لو متاحة
    const browserLang = this.translate.getBrowserLang();
    this.translate.use(browserLang && ['en', 'ar'].includes(browserLang) ? browserLang : 'en');
  }

  switchLang(lang: string) {
    this.translate.use(lang);
  }

  onLogoChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.signupForm.patchValue({ logo: file });
      const reader = new FileReader();
      reader.onload = () => {
        this.logoPreview = reader.result;
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit() {
    if (this.signupForm.valid) {
      alert('Sign up successful! Email sent with OTP.');
      this.signupForm.reset();
      this.logoPreview = null;
    } else {
      this.signupForm.markAllAsTouched();
    }
  }
}
