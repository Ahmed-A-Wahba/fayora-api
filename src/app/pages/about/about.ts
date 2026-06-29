import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class AboutComponent {
  readonly stats = [
    { value: '+500', label: 'رحلة ناجحة' },
    { value: '+2,000', label: 'مسافر سعيد' },
    { value: '4.9', label: 'تقييم متوسط' },
    { value: '3', label: 'سنوات خبرة' }
  ];

  readonly values = [
    {
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>`,
      title: 'الشغف بالفيوم',
      desc: 'نؤمن أن الفيوم كنز مخفي يستحق الاكتشاف. شغفنا يدفعنا لنقدم أفضل تجربة سياحية أصيلة.'
    },
    {
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>`,
      title: 'الجودة أولاً',
      desc: 'نختار مرشدينا وشركاءنا بعناية شديدة لضمان تجربة آمنة ومميزة لكل مسافر معنا.'
    },
    {
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`,
      title: 'السياحة المستدامة',
      desc: 'نحرص على الحفاظ على بيئة الفيوم وتراثها، ونعمل مع المجتمعات المحلية لتحقيق التنمية المستدامة.'
    },
    {
      icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>`,
      title: 'مجتمع متحد',
      desc: 'فيورا ليست مجرد منصة رحلات، بل مجتمع من محبي الاستكشاف والمغامرة في قلب مصر.'
    }
  ];

  readonly team = [
    {
      name: 'ليلى أحمد',
      role: 'المؤسِسة والمدير التنفيذي',
      avatar: 'images/layla_guide-56586a.png',
      bio: 'مرشدة سياحية متخصصة في الفيوم منذ أكثر من 8 سنوات، أسست فيورا لمشاركة حبها للفيوم مع العالم.'
    },
    {
      name: 'كريم السيد',
      role: 'مدير العمليات',
      avatar: 'images/layla_guide-56586a.png',
      bio: 'خبرة واسعة في تنظيم الرحلات السياحية والتأكد من جودة كل تفصيلة في تجربة المسافر.'
    },
    {
      name: 'ياسمين محمد',
      role: 'مصممة تجربة المستخدم',
      avatar: 'images/layla_guide-56586a.png',
      bio: 'تعمل على ضمان أن كل نقطة تواصل مع فيورا تكون سلسة وممتعة وتعكس روح الفيوم الجميلة.'
    }
  ];
}
