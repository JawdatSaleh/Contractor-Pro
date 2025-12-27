'use client';

import Link from 'next/link';
import { Building2, Shield, Lock, Eye, Database, UserCheck, Globe, Mail } from 'lucide-react';

export default function PrivacyPage() {
  const lastUpdated = '15 ديسمبر 2024';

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
              <Link href="/faq" className="text-slate-600 hover:text-primary transition-colors">الأسئلة الشائعة</Link>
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
            <Shield className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold text-slate-800 mb-4">سياسة الخصوصية</h1>
          <p className="text-slate-600">
            آخر تحديث: {lastUpdated}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 space-y-8">
            {/* Introduction */}
            <div>
              <p className="text-slate-600 leading-relaxed">
                نحن في ContractorPro نلتزم بحماية خصوصيتك. توضح سياسة الخصوصية هذه كيفية جمعنا واستخدامنا وحمايتنا للمعلومات الشخصية التي تقدمها عند استخدام خدماتنا.
              </p>
            </div>

            {/* Data Collection */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Database className="w-5 h-5 text-blue-600" />
                </div>
                <h2 className="text-xl font-bold text-slate-800">البيانات التي نجمعها</h2>
              </div>
              <div className="text-slate-600 leading-relaxed space-y-3">
                <p>نقوم بجمع المعلومات التالية:</p>
                <ul className="list-disc list-inside space-y-2 mr-4">
                  <li>معلومات التسجيل: الاسم، البريد الإلكتروني، رقم الهاتف</li>
                  <li>معلومات الشركة: اسم الشركة، العنوان، السجل التجاري</li>
                  <li>بيانات المشاريع: تفاصيل المشاريع، الميزانيات، التقارير</li>
                  <li>بيانات الاستخدام: سجلات الدخول، الصفحات المزارة، الإجراءات</li>
                  <li>معلومات الدفع: لمعالجة الاشتراكات (لا نخزن بيانات البطاقات)</li>
                </ul>
              </div>
            </div>

            {/* How We Use Data */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Eye className="w-5 h-5 text-green-600" />
                </div>
                <h2 className="text-xl font-bold text-slate-800">كيف نستخدم البيانات</h2>
              </div>
              <div className="text-slate-600 leading-relaxed space-y-3">
                <p>نستخدم المعلومات التي نجمعها للأغراض التالية:</p>
                <ul className="list-disc list-inside space-y-2 mr-4">
                  <li>توفير وتحسين خدماتنا</li>
                  <li>معالجة المعاملات والاشتراكات</li>
                  <li>إرسال الإشعارات والتحديثات المهمة</li>
                  <li>تقديم الدعم الفني</li>
                  <li>تحليل استخدام الخدمة لتحسين تجربة المستخدم</li>
                  <li>الامتثال للمتطلبات القانونية</li>
                </ul>
              </div>
            </div>

            {/* Data Security */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Lock className="w-5 h-5 text-purple-600" />
                </div>
                <h2 className="text-xl font-bold text-slate-800">أمان البيانات</h2>
              </div>
              <div className="text-slate-600 leading-relaxed space-y-3">
                <p>نتخذ إجراءات أمنية صارمة لحماية بياناتك:</p>
                <ul className="list-disc list-inside space-y-2 mr-4">
                  <li>تشفير SSL لجميع الاتصالات</li>
                  <li>تشفير البيانات الحساسة في قاعدة البيانات</li>
                  <li>نسخ احتياطية يومية مشفرة</li>
                  <li>مراقبة أمنية على مدار الساعة</li>
                  <li>صلاحيات وصول محدودة للموظفين</li>
                  <li>المصادقة الثنائية (2FA) متاحة لجميع الحسابات</li>
                </ul>
              </div>
            </div>

            {/* Data Sharing */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                  <Globe className="w-5 h-5 text-amber-600" />
                </div>
                <h2 className="text-xl font-bold text-slate-800">مشاركة البيانات</h2>
              </div>
              <div className="text-slate-600 leading-relaxed space-y-3">
                <p>لا نبيع أو نؤجر بياناتك الشخصية لأطراف ثالثة. قد نشارك البيانات فقط في الحالات التالية:</p>
                <ul className="list-disc list-inside space-y-2 mr-4">
                  <li>مع مقدمي الخدمات الذين يساعدوننا في تشغيل الخدمة (معالجة الدفع، الاستضافة)</li>
                  <li>للامتثال للقوانين واللوائح المعمول بها</li>
                  <li>لحماية حقوقنا وسلامة مستخدمينا</li>
                  <li>بموافقتك الصريحة</li>
                </ul>
              </div>
            </div>

            {/* User Rights */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-rose-100 rounded-lg flex items-center justify-center">
                  <UserCheck className="w-5 h-5 text-rose-600" />
                </div>
                <h2 className="text-xl font-bold text-slate-800">حقوقك</h2>
              </div>
              <div className="text-slate-600 leading-relaxed space-y-3">
                <p>لديك الحقوق التالية فيما يتعلق ببياناتك:</p>
                <ul className="list-disc list-inside space-y-2 mr-4">
                  <li>الوصول إلى بياناتك الشخصية</li>
                  <li>تصحيح البيانات غير الدقيقة</li>
                  <li>طلب حذف بياناتك</li>
                  <li>الاعتراض على معالجة بياناتك</li>
                  <li>نقل بياناتك إلى خدمة أخرى</li>
                  <li>إلغاء الاشتراك في الرسائل التسويقية</li>
                </ul>
              </div>
            </div>

            {/* Cookies */}
            <div>
              <h2 className="text-xl font-bold text-slate-800 mb-4">ملفات تعريف الارتباط (Cookies)</h2>
              <div className="text-slate-600 leading-relaxed space-y-3">
                <p>
                  نستخدم ملفات تعريف الارتباط لتحسين تجربتك. تساعدنا هذه الملفات على تذكر تفضيلاتك وتحليل كيفية استخدامك للموقع. يمكنك التحكم في إعدادات ملفات تعريف الارتباط من خلال متصفحك.
                </p>
              </div>
            </div>

            {/* Changes */}
            <div>
              <h2 className="text-xl font-bold text-slate-800 mb-4">التغييرات على هذه السياسة</h2>
              <div className="text-slate-600 leading-relaxed">
                <p>
                  قد نقوم بتحديث سياسة الخصوصية هذه من وقت لآخر. سنخطرك بأي تغييرات جوهرية عبر البريد الإلكتروني أو من خلال إشعار بارز على موقعنا.
                </p>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-slate-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Mail className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-bold text-slate-800">تواصل معنا</h2>
              </div>
              <p className="text-slate-600 mb-3">
                إذا كانت لديك أي أسئلة حول سياسة الخصوصية هذه، يرجى التواصل معنا:
              </p>
              <p className="text-slate-600">
                البريد الإلكتروني:{' '}
                <a href="mailto:privacy@contractorpro.sa" className="text-primary hover:underline" dir="ltr">
                  privacy@contractorpro.sa
                </a>
              </p>
            </div>
          </div>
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
