'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Building2, ChevronDown, HelpCircle, Search } from 'lucide-react';
import { cn } from '@/lib/utils';

const faqs = [
  {
    category: 'عام',
    questions: [
      {
        q: 'ما هو ContractorPro؟',
        a: 'ContractorPro هو نظام متكامل لإدارة المقاولات والمشاريع الإنشائية. يساعدك على تتبع المشاريع، إدارة الميزانيات، الفواتير، الموارد البشرية، والمزيد في منصة واحدة سهلة الاستخدام.',
      },
      {
        q: 'هل يمكنني تجربة النظام قبل الاشتراك؟',
        a: 'نعم! نقدم فترة تجريبية مجانية لمدة 14 يوماً مع جميع المميزات. يمكنك أيضاً استخدام الحسابات التجريبية في صفحة تسجيل الدخول لاستكشاف النظام فوراً.',
      },
      {
        q: 'هل النظام متوافق مع الأجهزة المحمولة؟',
        a: 'نعم، النظام مصمم بشكل متجاوب ويعمل بسلاسة على جميع الأجهزة بما في ذلك الحواسيب، الأجهزة اللوحية، والهواتف الذكية.',
      },
    ],
  },
  {
    category: 'الاشتراكات والأسعار',
    questions: [
      {
        q: 'ما هي خطط الاشتراك المتاحة؟',
        a: 'نقدم ثلاث خطط: الأساسية للشركات الصغيرة، المهنية للشركات المتوسطة، والمؤسسية للشركات الكبيرة. كل خطة تأتي مع مجموعة مختلفة من المميزات والمستخدمين.',
      },
      {
        q: 'هل يمكنني ترقية أو تخفيض اشتراكي؟',
        a: 'نعم، يمكنك تغيير خطتك في أي وقت. عند الترقية، سيتم احتساب الفرق بالتناسب. عند التخفيض، سيتم تطبيق الخطة الجديدة في دورة الفوترة التالية.',
      },
      {
        q: 'ما هي طرق الدفع المقبولة؟',
        a: 'نقبل الدفع عبر البطاقات الائتمانية (Visa, Mastercard, AMEX)، التحويل البنكي، ومدى. للمؤسسات، نقدم أيضاً خيار الدفع بالفاتورة.',
      },
    ],
  },
  {
    category: 'إدارة المشاريع',
    questions: [
      {
        q: 'كم عدد المشاريع التي يمكنني إنشاؤها؟',
        a: 'يعتمد ذلك على خطة اشتراكك. الخطة الأساسية تتيح حتى 10 مشاريع، المهنية حتى 50 مشروع، والمؤسسية غير محدودة.',
      },
      {
        q: 'هل يمكنني تعيين فريق عمل مختلف لكل مشروع؟',
        a: 'نعم، يمكنك تعيين مدير مشروع وفريق عمل مختلف لكل مشروع. يمكنك أيضاً التحكم في صلاحيات كل عضو في الفريق.',
      },
      {
        q: 'كيف يمكنني تتبع تقدم المشروع؟',
        a: 'يوفر النظام عدة طرق لتتبع التقدم: المراحل الرئيسية (Milestones)، التقارير اليومية، مخططات Gantt، ولوحات المعلومات التحليلية.',
      },
    ],
  },
  {
    category: 'المالية والفوترة',
    questions: [
      {
        q: 'هل يمكنني إنشاء فواتير احترافية؟',
        a: 'نعم، يمكنك إنشاء فواتير احترافية مخصصة بشعار شركتك. يدعم النظام أيضاً ضريبة القيمة المضافة والخصومات.',
      },
      {
        q: 'كيف يمكنني تتبع المصروفات؟',
        a: 'يمكنك تسجيل المصروفات وربطها بالمشاريع، تصنيفها حسب النوع، وإرفاق إيصالات الدفع. كما يوفر النظام تقارير تحليلية للمصروفات.',
      },
      {
        q: 'هل النظام يدعم عملات متعددة؟',
        a: 'نعم، يدعم النظام العمل بعملات متعددة مع إمكانية تحديد العملة الافتراضية لشركتك وتحويل العملات تلقائياً.',
      },
    ],
  },
  {
    category: 'الدعم والأمان',
    questions: [
      {
        q: 'كيف يمكنني الحصول على الدعم الفني؟',
        a: 'نقدم دعماً فنياً عبر البريد الإلكتروني، الدردشة المباشرة، والهاتف. العملاء في الخطط المهنية والمؤسسية يحصلون على دعم ذو أولوية.',
      },
      {
        q: 'هل بياناتي آمنة؟',
        a: 'نعم، نستخدم تشفير SSL، ونسخ احتياطية يومية، وخوادم آمنة. نلتزم بأعلى معايير أمان البيانات ونوفر المصادقة الثنائية.',
      },
      {
        q: 'هل يمكنني استرداد أموالي؟',
        a: 'نعم، نقدم ضمان استرداد الأموال خلال 30 يوماً من الاشتراك إذا لم تكن راضياً عن الخدمة.',
      },
    ],
  },
];

export default function FAQPage() {
  const [search, setSearch] = useState('');
  const [openItems, setOpenItems] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredFaqs = faqs.map((category) => ({
    ...category,
    questions: category.questions.filter(
      (q) =>
        q.q.toLowerCase().includes(search.toLowerCase()) ||
        q.a.toLowerCase().includes(search.toLowerCase())
    ),
  })).filter((category) => category.questions.length > 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/login" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/70 rounded-xl flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl text-slate-800">ContractorPro</span>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/about" className="text-slate-600 hover:text-primary transition-colors">من نحن</Link>
              <Link href="/contact" className="text-slate-600 hover:text-primary transition-colors">اتصل بنا</Link>
              <Link href="/faq" className="text-primary font-medium">الأسئلة الشائعة</Link>
              <Link href="/login" className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
                تسجيل الدخول
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <HelpCircle className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold text-slate-800 mb-4">الأسئلة الشائعة</h1>
          <p className="text-lg text-slate-600 mb-8">
            ابحث عن إجابات لأسئلتك حول ContractorPro
          </p>
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="ابحث عن سؤال..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pr-12 pl-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-white"
            />
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-12 px-4">
        <div className="max-w-3xl mx-auto">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-slate-500">لم يتم العثور على نتائج لبحثك</p>
            </div>
          ) : (
            <div className="space-y-8">
              {filteredFaqs.map((category, categoryIndex) => (
                <div key={categoryIndex}>
                  <h2 className="text-lg font-bold text-slate-800 mb-4">{category.category}</h2>
                  <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden divide-y divide-slate-100">
                    {category.questions.map((faq, faqIndex) => {
                      const id = `${categoryIndex}-${faqIndex}`;
                      const isOpen = openItems.includes(id);
                      return (
                        <div key={faqIndex}>
                          <button
                            onClick={() => toggleItem(id)}
                            className="w-full flex items-center justify-between p-5 text-right hover:bg-slate-50 transition-colors"
                          >
                            <span className="font-medium text-slate-800">{faq.q}</span>
                            <ChevronDown
                              className={cn(
                                'w-5 h-5 text-slate-400 transition-transform flex-shrink-0 mr-3',
                                isOpen && 'rotate-180'
                              )}
                            />
                          </button>
                          {isOpen && (
                            <div className="px-5 pb-5 pt-0">
                              <p className="text-slate-600 leading-relaxed">{faq.a}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="max-w-2xl mx-auto bg-gradient-to-r from-primary to-primary/80 rounded-2xl p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">لم تجد إجابة لسؤالك؟</h2>
          <p className="text-white/90 mb-6">
            تواصل مع فريق الدعم الفني وسنساعدك في أقرب وقت
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-primary px-6 py-3 rounded-xl font-medium hover:bg-slate-100 transition-colors"
          >
            تواصل معنا
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/70 rounded-xl flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl">ContractorPro</span>
            </div>
            <div className="flex items-center gap-6 text-slate-400">
              <Link href="/about" className="hover:text-white transition-colors">من نحن</Link>
              <Link href="/contact" className="hover:text-white transition-colors">اتصل بنا</Link>
              <Link href="/privacy" className="hover:text-white transition-colors">الخصوصية</Link>
              <Link href="/faq" className="hover:text-white transition-colors">الأسئلة الشائعة</Link>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
            © 2024 ContractorPro. جميع الحقوق محفوظة.
          </div>
        </div>
      </footer>
    </div>
  );
}
