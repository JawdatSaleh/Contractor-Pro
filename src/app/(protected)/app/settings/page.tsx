'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store';
import {
  User,
  Shield,
  Bell,
  Database,
  Users,
  Key,
  Smartphone,
  Globe,
  Moon,
  Sun,
  Save,
  Check,
} from 'lucide-react';

type SettingsTab = 'account' | 'security' | 'notifications' | 'backup' | 'permissions';

export default function SettingsPage() {
  const { session } = useAuthStore();
  const [activeTab, setActiveTab] = useState<SettingsTab>('account');
  const [saved, setSaved] = useState(false);

  const tabs = [
    { id: 'account', label: 'الحساب', icon: User },
    { id: 'security', label: 'الأمان', icon: Shield },
    { id: 'notifications', label: 'الإشعارات', icon: Bell },
    { id: 'backup', label: 'النسخ الاحتياطي', icon: Database },
    { id: 'permissions', label: 'الصلاحيات', icon: Users },
  ];

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Tabs Navigation */}
      <div className="bg-white rounded-2xl p-2 shadow-sm border border-slate-100">
        <div className="flex items-center gap-1 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as SettingsTab)}
                className={cn(
                  'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-colors',
                  activeTab === tab.id
                    ? 'bg-primary text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                )}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        {activeTab === 'account' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-slate-800 mb-4">معلومات الحساب</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">الاسم الكامل</label>
                  <input
                    type="text"
                    defaultValue={session?.name}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">البريد الإلكتروني</label>
                  <input
                    type="email"
                    defaultValue={session?.email}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    dir="ltr"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">رقم الهاتف</label>
                  <input
                    type="tel"
                    defaultValue="+966501234567"
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    dir="ltr"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">اللغة</label>
                  <select className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                    <option value="ar">العربية</option>
                    <option value="en">English</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-6">
              <h2 className="text-lg font-bold text-slate-800 mb-4">المظهر</h2>
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-3 p-4 border-2 border-primary rounded-xl bg-primary/5">
                  <Sun className="w-5 h-5 text-primary" />
                  <span className="font-medium text-slate-800">فاتح</span>
                </button>
                <button className="flex items-center gap-3 p-4 border-2 border-slate-200 rounded-xl hover:border-slate-300 transition-colors">
                  <Moon className="w-5 h-5 text-slate-600" />
                  <span className="font-medium text-slate-600">داكن</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'security' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-slate-800 mb-4">تغيير كلمة المرور</h2>
              <div className="space-y-4 max-w-md">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    كلمة المرور الحالية
                  </label>
                  <input
                    type="password"
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    كلمة المرور الجديدة
                  </label>
                  <input
                    type="password"
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    تأكيد كلمة المرور الجديدة
                  </label>
                  <input
                    type="password"
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-6">
              <h2 className="text-lg font-bold text-slate-800 mb-4">المصادقة الثنائية (2FA)</h2>
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-slate-600" />
                  <div>
                    <p className="font-medium text-slate-800">تطبيق المصادقة</p>
                    <p className="text-sm text-slate-500">استخدم تطبيق مصادقة للحصول على رموز التحقق</p>
                  </div>
                </div>
                <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors text-sm">
                  تفعيل
                </button>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-6">
              <h2 className="text-lg font-bold text-slate-800 mb-4">الجلسات النشطة</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="font-medium text-slate-800">Chrome على Windows</p>
                      <p className="text-sm text-slate-500">الرياض، السعودية • الجلسة الحالية</p>
                    </div>
                  </div>
                  <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">
                    نشطة الآن
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-slate-800 mb-4">إعدادات الإشعارات</h2>
            <div className="space-y-4">
              {[
                { title: 'إشعارات البريد الإلكتروني', desc: 'استلم إشعارات على بريدك الإلكتروني' },
                { title: 'إشعارات المشاريع', desc: 'تحديثات على مشاريعك' },
                { title: 'إشعارات المالية', desc: 'تنبيهات الفواتير والمدفوعات' },
                { title: 'إشعارات الفريق', desc: 'نشاط أعضاء الفريق' },
                { title: 'التقارير الأسبوعية', desc: 'ملخص أسبوعي للأداء' },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-slate-50 rounded-xl"
                >
                  <div>
                    <p className="font-medium text-slate-800">{item.title}</p>
                    <p className="text-sm text-slate-500">{item.desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked={index < 3} />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:-translate-x-full peer-checked:bg-primary after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'backup' && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-slate-800 mb-4">النسخ الاحتياطي</h2>
            <div className="p-6 bg-slate-50 rounded-xl text-center">
              <Database className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <h3 className="font-bold text-slate-800 mb-2">النسخ الاحتياطي التلقائي</h3>
              <p className="text-sm text-slate-500 mb-4">
                يتم إنشاء نسخ احتياطية تلقائية لبياناتك يومياً
              </p>
              <div className="flex items-center justify-center gap-3">
                <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors text-sm">
                  إنشاء نسخة احتياطية الآن
                </button>
                <button className="px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors text-sm">
                  استعادة من نسخة احتياطية
                </button>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-slate-800 mb-3">النسخ الاحتياطية الأخيرة</h3>
              <div className="space-y-2">
                {[
                  { date: 'اليوم، 03:00 ص', size: '125 MB' },
                  { date: 'أمس، 03:00 ص', size: '124 MB' },
                  { date: 'قبل يومين، 03:00 ص', size: '123 MB' },
                ].map((backup, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                  >
                    <div>
                      <p className="text-sm font-medium text-slate-800">{backup.date}</p>
                      <p className="text-xs text-slate-500">{backup.size}</p>
                    </div>
                    <button className="text-sm text-primary hover:underline">تحميل</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'permissions' && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-slate-800 mb-4">إدارة الصلاحيات</h2>
            <p className="text-sm text-slate-500 mb-4">
              تحكم في صلاحيات المستخدمين حسب أدوارهم في النظام
            </p>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="text-right px-4 py-3 text-sm font-medium text-slate-600">الصلاحية</th>
                    <th className="text-center px-4 py-3 text-sm font-medium text-slate-600">مدير</th>
                    <th className="text-center px-4 py-3 text-sm font-medium text-slate-600">
                      مدير مشروع
                    </th>
                    <th className="text-center px-4 py-3 text-sm font-medium text-slate-600">مالية</th>
                    <th className="text-center px-4 py-3 text-sm font-medium text-slate-600">مستخدم</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    { name: 'عرض لوحة التحكم', admin: true, pm: true, finance: true, user: true },
                    { name: 'إدارة المشاريع', admin: true, pm: true, finance: false, user: false },
                    { name: 'إدارة المالية', admin: true, pm: false, finance: true, user: false },
                    { name: 'إدارة الموظفين', admin: true, pm: false, finance: false, user: false },
                    { name: 'تعديل الإعدادات', admin: true, pm: false, finance: false, user: false },
                  ].map((permission, index) => (
                    <tr key={index}>
                      <td className="px-4 py-3 text-sm text-slate-800">{permission.name}</td>
                      <td className="px-4 py-3 text-center">
                        {permission.admin && <Check className="w-5 h-5 text-green-500 mx-auto" />}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {permission.pm && <Check className="w-5 h-5 text-green-500 mx-auto" />}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {permission.finance && <Check className="w-5 h-5 text-green-500 mx-auto" />}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {permission.user && <Check className="w-5 h-5 text-green-500 mx-auto" />}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Save Button */}
        <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-end gap-3">
          <button className="px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
            إلغاء
          </button>
          <button
            onClick={handleSave}
            className={cn(
              'flex items-center gap-2 px-6 py-2 rounded-xl transition-colors',
              saved ? 'bg-green-500 text-white' : 'bg-primary text-white hover:bg-primary/90'
            )}
          >
            {saved ? (
              <>
                <Check className="w-4 h-4" />
                <span>تم الحفظ</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>حفظ التغييرات</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
