import React, { useState } from 'react';
import { X, Image as ImageIcon, Check, Upload, Info } from 'lucide-react';
import { CLINIC_DATA } from '../config/clinicData';
import { Language } from '../types';

interface ImageHelperModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onUpdateDoctorImage?: (url: string | null) => void;
}

export const ImageHelperModal: React.FC<ImageHelperModalProps> = ({
  isOpen,
  onClose,
  language,
  onUpdateDoctorImage,
}) => {
  const [tempDoctorImageUrl, setTempDoctorImageUrl] = useState(CLINIC_DATA.doctorImage || '');
  const [appliedNotice, setAppliedNotice] = useState(false);

  if (!isOpen) return null;

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (onUpdateDoctorImage) {
      onUpdateDoctorImage(tempDoctorImageUrl.trim() || null);
    }
    setAppliedNotice(true);
    setTimeout(() => setAppliedNotice(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white/85 backdrop-blur-2xl rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-white/80 space-y-5 relative animate-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 bg-white/60 hover:bg-white border border-white/80 transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-wider">
            <ImageIcon className="w-4 h-4" />
            <span>Clinic & Doctor Photo Configuration</span>
          </div>
          <h3 className="text-xl font-bold text-slate-900">
            {language === 'bn' ? 'ডাক্তার ও ক্লিনিকের ছবি সেটিংস' : 'Photo Assets Management'}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {language === 'bn'
              ? 'বাস্তব ছবি না থাকায় বর্তমানে মার্জিত প্লেসহোল্ডার প্রদর্শন করা হচ্ছে। প্রকৃত ছবি যুক্ত করতে নিচের ইনপুট বা কনফিগারেশন ফাইল ব্যবহার করুন।'
              : 'As per instructions, authentic doctor and clinic photos can be directly linked via configuration without generating synthetic images.'}
          </p>
        </div>

        {/* Live Preview Test Form */}
        <form onSubmit={handleApply} className="space-y-3 p-4 bg-white/60 backdrop-blur-sm rounded-2xl border border-white/80 shadow-2xs">
          <label htmlFor="docUrl" className="block text-xs font-bold text-slate-800">
            Preview Real Doctor Photo (Direct Image URL):
          </label>
          <div className="flex gap-2">
            <input
              type="url"
              id="docUrl"
              value={tempDoctorImageUrl}
              onChange={(e) => setTempDoctorImageUrl(e.target.value)}
              placeholder="https://example.com/dr-mayukh-roy.jpg"
              className="flex-1 px-3.5 py-2 text-xs bg-white rounded-xl border border-slate-200 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 text-slate-900"
            />
            <button
              type="submit"
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-full shadow-md shadow-blue-200 transition-colors shrink-0 cursor-pointer"
            >
              Apply Preview
            </button>
          </div>

          {appliedNotice && (
            <div className="text-[11px] text-blue-700 font-semibold flex items-center gap-1">
              <Check className="w-3.5 h-3.5" />
              <span>Preview updated successfully!</span>
            </div>
          )}
        </form>

        {/* Developer / Admin Guide */}
        <div className="space-y-2 text-xs text-slate-600 bg-blue-50/50 backdrop-blur-xs p-4 rounded-2xl border border-blue-100/80">
          <div className="flex items-center gap-1.5 font-bold text-slate-800">
            <Info className="w-4 h-4 text-blue-600" />
            <span>Centralized Code Configuration:</span>
          </div>
          <p className="leading-relaxed">
            Permanent image paths and clinic data are centralized in:
          </p>
          <code className="block p-2.5 bg-slate-900/90 text-blue-300 rounded-xl font-mono text-[11px] select-all border border-white/10">
            src/config/clinicData.ts → CLINIC_DATA.doctorImage
          </code>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 bg-white/80 hover:bg-white text-slate-700 font-bold text-xs rounded-full border border-white/80 backdrop-blur-md shadow-2xs transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
