'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Building2,
  Calendar,
  ChevronLeft,
  DollarSign,
  FileText,
  MapPin,
  Check,
  Users,
  Milestone,
  Plus,
  Trash2,
  User,
  Phone,
  Mail,
  Loader2,
} from 'lucide-react';
import { employees } from '@/data';
import { cn } from '@/lib/utils';

const steps = [
  { id: 1, name: 'معلومات أساسية', icon: FileText },
  { id: 2, name: 'العميل', icon: Building2 },
  { id: 3, name: 'الميزانية والتواريخ', icon: Calendar },
  { id: 4, name: 'الفريق', icon: Users },
  { id: 5, name: 'المراحل', icon: Milestone },
];

interface MilestoneItem {
  name: string;
  description: string;
  dueDate: string;
}

export default function NewProjectPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    location: '',
    projectType: '',
    clientName: '',
    clientContactPerson: '',
    clientPhone: '',
    clientEmail: '',
    budget: '',
    startDate: '',
    endDate: '',
    teamMembers: [] as string[],
    milestones: [] as MilestoneItem[],
  });

  const [newMilestone, setNewMilestone] = useState<MilestoneItem>({
    name: '',
    description: '',
    dueDate: '',
  });

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleTeamMember = (memberId: string) => {
    setFormData(prev => ({
      ...prev,
      teamMembers: prev.teamMembers.includes(memberId)
        ? prev.teamMembers.filter(id => id !== memberId)
        : [...prev.teamMembers, memberId],
    }));
  };

  const addMilestone = () => {
    if (newMilestone.name && newMilestone.dueDate) {
      setFormData(prev => ({
        ...prev,
        milestones: [...prev.milestones, newMilestone],
      }));
      setNewMilestone({ name: '', description: '', dueDate: '' });
    }
  };

  const removeMilestone = (index: number) => {
    setFormData(prev => ({
      ...prev,
      milestones: prev.milestones.filter((_, i) => i !== index),
    }));
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.name && formData.description && formData.location;
      case 2:
        return formData.clientName && formData.clientContactPerson && formData.clientPhone && formData.clientEmail;
      case 3:
        return formData.budget && formData.startDate && formData.endDate;
      case 4:
        return formData.teamMembers.length > 0;
      case 5:
        return true;
      default:
        return false;
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    router.push('/app/projects');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => router.push('/app/projects')} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">إنشاء مشروع جديد</h1>
          <p className="text-slate-600">أدخل بيانات المشروع خطوة بخطوة</p>
        </div>
      </div>

      <div className="mb-8">
        <div className="flex items-center justify-between relative">
          <div className="absolute top-5 left-0 right-0 h-0.5 bg-slate-200">
            <div className="h-full bg-blue-600 transition-all duration-500" style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }} />
          </div>
          {steps.map((step) => (
            <div key={step.id} className="relative flex flex-col items-center">
              <div className={cn(
                'w-10 h-10 rounded-full flex items-center justify-center transition-all z-10',
                currentStep > step.id ? 'bg-blue-600 text-white' : currentStep === step.id ? 'bg-blue-600 text-white ring-4 ring-blue-100' : 'bg-white border-2 border-slate-200 text-slate-400'
              )}>
                {currentStep > step.id ? <Check className="w-5 h-5" /> : <step.icon className="w-5 h-5" />}
              </div>
              <span className={cn('mt-2 text-xs font-medium', currentStep >= step.id ? 'text-blue-600' : 'text-slate-400')}>{step.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-6">
        {currentStep === 1 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">المعلومات الأساسية</h2>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">اسم المشروع <span className="text-red-500">*</span></label>
              <input type="text" value={formData.name} onChange={(e) => updateFormData('name', e.target.value)} placeholder="مثال: مشروع برج السكني" className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">وصف المشروع <span className="text-red-500">*</span></label>
              <textarea value={formData.description} onChange={(e) => updateFormData('description', e.target.value)} placeholder="اكتب وصفاً مختصراً للمشروع..." rows={4} className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">الموقع <span className="text-red-500">*</span></label>
              <div className="relative">
                <MapPin className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input type="text" value={formData.location} onChange={(e) => updateFormData('location', e.target.value)} placeholder="مثال: الرياض - حي النخيل" className="w-full pr-12 pl-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">نوع المشروع</label>
              <select value={formData.projectType} onChange={(e) => updateFormData('projectType', e.target.value)} className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white">
                <option value="">اختر نوع المشروع</option>
                <option value="residential">سكني</option>
                <option value="commercial">تجاري</option>
                <option value="industrial">صناعي</option>
                <option value="infrastructure">بنية تحتية</option>
                <option value="renovation">ترميم</option>
              </select>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">معلومات العميل</h2>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">اسم العميل / الشركة <span className="text-red-500">*</span></label>
              <div className="relative">
                <Building2 className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input type="text" value={formData.clientName} onChange={(e) => updateFormData('clientName', e.target.value)} placeholder="مثال: شركة البناء الحديث" className="w-full pr-12 pl-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">الشخص المسؤول <span className="text-red-500">*</span></label>
              <div className="relative">
                <User className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input type="text" value={formData.clientContactPerson} onChange={(e) => updateFormData('clientContactPerson', e.target.value)} placeholder="مثال: أحمد محمد" className="w-full pr-12 pl-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">رقم الهاتف <span className="text-red-500">*</span></label>
                <div className="relative">
                  <Phone className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input type="tel" value={formData.clientPhone} onChange={(e) => updateFormData('clientPhone', e.target.value)} placeholder="+966 5xx xxx xxx" dir="ltr" className="w-full pr-12 pl-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-left" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">البريد الإلكتروني <span className="text-red-500">*</span></label>
                <div className="relative">
                  <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input type="email" value={formData.clientEmail} onChange={(e) => updateFormData('clientEmail', e.target.value)} placeholder="email@example.com" dir="ltr" className="w-full pr-12 pl-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-left" />
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">الميزانية والتواريخ</h2>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">الميزانية (ريال) <span className="text-red-500">*</span></label>
              <div className="relative">
                <DollarSign className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input type="number" value={formData.budget} onChange={(e) => updateFormData('budget', e.target.value)} placeholder="مثال: 5000000" className="w-full pr-12 pl-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              </div>
              <p className="text-xs text-slate-500 mt-1">أدخل المبلغ بالريال السعودي</p>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">تاريخ البدء <span className="text-red-500">*</span></label>
                <div className="relative">
                  <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input type="date" value={formData.startDate} onChange={(e) => updateFormData('startDate', e.target.value)} className="w-full pr-12 pl-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">تاريخ الانتهاء المتوقع <span className="text-red-500">*</span></label>
                <div className="relative">
                  <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input type="date" value={formData.endDate} onChange={(e) => updateFormData('endDate', e.target.value)} min={formData.startDate} className="w-full pr-12 pl-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
              </div>
            </div>
            {formData.startDate && formData.endDate && (
              <div className="p-4 bg-blue-50 rounded-xl">
                <p className="text-sm text-blue-800"><span className="font-medium">مدة المشروع:</span> {Math.ceil((new Date(formData.endDate).getTime() - new Date(formData.startDate).getTime()) / (1000 * 60 * 60 * 24))} يوم</p>
              </div>
            )}
          </div>
        )}

        {currentStep === 4 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">فريق العمل <span className="text-sm font-normal text-slate-500 mr-2">({formData.teamMembers.length} أعضاء محددين)</span></h2>
            <p className="text-slate-600 text-sm">اختر أعضاء الفريق الذين سيعملون على هذا المشروع</p>
            <div className="grid md:grid-cols-2 gap-3">
              {employees.slice(0, 12).map((employee) => (
                <div key={employee.id} onClick={() => toggleTeamMember(employee.id)} className={cn('p-4 border rounded-xl cursor-pointer transition-all', formData.teamMembers.includes(employee.id) ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-100' : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50')}>
                  <div className="flex items-center gap-3">
                    <div className={cn('w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm', formData.teamMembers.includes(employee.id) ? 'bg-blue-600' : 'bg-slate-400')}>{employee.name.split(' ').map(n => n[0]).join('')}</div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-slate-900 truncate">{employee.name}</h4>
                      <p className="text-sm text-slate-500 truncate">{employee.position}</p>
                    </div>
                    {formData.teamMembers.includes(employee.id) && <Check className="w-5 h-5 text-blue-600" />}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentStep === 5 && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">مراحل المشروع <span className="text-sm font-normal text-slate-500 mr-2">(اختياري)</span></h2>
            <p className="text-slate-600 text-sm">حدد المراحل الرئيسية للمشروع</p>
            <div className="p-4 bg-slate-50 rounded-xl space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">اسم المرحلة</label>
                  <input type="text" value={newMilestone.name} onChange={(e) => setNewMilestone(prev => ({ ...prev, name: e.target.value }))} placeholder="مثال: إنهاء الأساسات" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">تاريخ الاستحقاق</label>
                  <input type="date" value={newMilestone.dueDate} onChange={(e) => setNewMilestone(prev => ({ ...prev, dueDate: e.target.value }))} className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">الوصف</label>
                <input type="text" value={newMilestone.description} onChange={(e) => setNewMilestone(prev => ({ ...prev, description: e.target.value }))} placeholder="وصف مختصر للمرحلة..." className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <button type="button" onClick={addMilestone} disabled={!newMilestone.name || !newMilestone.dueDate} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                <Plus className="w-4 h-4" />
                إضافة مرحلة
              </button>
            </div>
            {formData.milestones.length > 0 && (
              <div className="space-y-3">
                <h4 className="text-sm font-medium text-slate-700">المراحل المضافة ({formData.milestones.length})</h4>
                {formData.milestones.map((milestone, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-sm">{idx + 1}</div>
                      <div>
                        <h5 className="font-medium text-slate-900">{milestone.name}</h5>
                        <p className="text-sm text-slate-500">{milestone.dueDate} {milestone.description && `• ${milestone.description}`}</p>
                      </div>
                    </div>
                    <button onClick={() => removeMilestone(idx)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex justify-between">
        <button onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))} disabled={currentStep === 1} className="flex items-center gap-2 px-6 py-3 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
          السابق
        </button>
        {currentStep < 5 ? (
          <button onClick={() => setCurrentStep(prev => Math.min(5, prev + 1))} disabled={!canProceed()} className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
            التالي
          </button>
        ) : (
          <button onClick={handleSubmit} disabled={isSubmitting} className="flex items-center gap-2 px-8 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors disabled:opacity-50">
            {isSubmitting ? <><Loader2 className="w-4 h-4 animate-spin" />جاري الحفظ...</> : <><Check className="w-4 h-4" />إنشاء المشروع</>}
          </button>
        )}
      </div>
    </div>
  );
}
