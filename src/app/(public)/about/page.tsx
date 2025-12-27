'use client';

import Link from 'next/link';
import { Building2, Target, Heart, Zap, Users, Award, TrendingUp, ChevronLeft, ArrowRight } from 'lucide-react';

const stats = [
  { value: '+500', label: 'مشروع منجز' },
  { value: '+150', label: 'عميل راضٍ' },
  { value: '+50', label: 'مهندس محترف' },
  { value: '10+', label: 'سنوات خبرة' },
];

const values = [
  {
    icon: Target,
    title: 'الرؤية',
    description: 'أن نكون الخيار الأول لشركات المقاولات في إدارة مشاريعها بكفاءة وفعالية عالية.',
  },
  {
    icon: Heart,
    title: 'القيم',
    description: 'الجودة والشفافية والابتكار هي ركائز عملنا الأساسية في كل ما نقدمه.',
  },
  {
    icon: Zap,
    title: 'المهمة',
    description: 'تمكين شركات المقاولات من تحقيق أقصى كفاءة في إدارة مشاريعها ومواردها.',
  },
];

const features = [
  {
    icon: Building2,
    title: 'إدارة مشاريع متكاملة',
    description: 'تتبع جميع مراحل المشروع من التخطيط حتى التسليم النهائي',
  },
  {
    icon: TrendingUp,
    title: 'تحليلات ذكية',
    description: 'رؤى وتقارير تساعدك على اتخاذ قرارات أفضل',
  },
  {
    icon: Users,
    title: 'إدارة فريق العمل',
    description: 'نظم موظفيك وفرقك بكفاءة عالية',
  },
  {
    icon: Award,
    title: 'جودة مضمونة',
    description: 'معايير عالية في التصميم والأداء',
  },
];

export default function AboutPage() {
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
              <Link href="/about" className="text-primary font-medium">من نحن</Link>
              <Link href="/contact" className="text-slate-600 hover:text-primary transition-colors">اتصل بنا</Link>
              <Link href="/faq" className="text-slate-600 hover:text-primary transition-colors">الأسئلة الشائعة</Link>
              <Link href="/login" className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
                تسجيل الدخول
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
            نبني المستقبل
            <span className="text-primary"> معاً</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            ContractorPro هو نظام متكامل لإدارة المقاولات والمشاريع الإنشائية، صُمم بعناية ليلبي احتياجات شركات المقاولات في العالم العربي.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</p>
                <p className="text-primary-foreground/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-800 text-center mb-12">قيمنا ورؤيتنا</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div 
                key={index} 
                className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">{value.title}</h3>
                <p className="text-slate-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-800 text-center mb-8">قصتنا</h2>
          <div className="prose prose-lg mx-auto text-slate-600 text-center">
            <p>
              بدأت رحلتنا في عام 2014 عندما لاحظنا التحديات التي تواجهها شركات المقاولات في إدارة مشاريعها بالطرق التقليدية. من هنا جاءت فكرة ContractorPro.
            </p>
            <p>
              عملنا بجد مع عشرات الشركات لفهم احتياجاتهم الحقيقية، وبنينا نظاماً يجمع بين سهولة الاستخدام والقوة الوظيفية التي تحتاجها الشركات المحترفة.
            </p>
            <p>
              اليوم، يخدم ContractorPro أكثر من 150 شركة مقاولات في المملكة العربية السعودية والخليج العربي، ونستمر في التطور والابتكار لنقدم الأفضل دائماً.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-800 text-center mb-12">لماذا ContractorPro؟</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-slate-800 mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary/80">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl font-bold mb-6">جاهز للبدء؟</h2>
          <p className="text-lg text-white/90 mb-8">
            انضم إلى مئات الشركات التي تثق بنا في إدارة مشاريعها
          </p>
          <Link 
            href="/login" 
            className="inline-flex items-center gap-2 bg-white text-primary px-8 py-3 rounded-xl font-medium hover:bg-slate-100 transition-colors"
          >
            <span>ابدأ الآن</span>
            <ChevronLeft className="w-5 h-5" />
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
