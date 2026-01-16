import React, { useState, useEffect } from 'react';
import { Member } from '../types';
import { X, Upload, Save } from 'lucide-react';

interface EditModalProps {
  member: Member | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedMember: Member) => void;
}

const EditModal: React.FC<EditModalProps> = ({ member, isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState<Member | null>(null);

  useEffect(() => {
    if (member) {
      setFormData({ ...member });
    }
  }, [member]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    if (!formData) return;
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0] && formData) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData) {
      onSave(formData);
    }
  };

  if (!isOpen || !formData) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-fadeIn">
        <div className="bg-rose-600 px-6 py-4 flex justify-between items-center text-white">
          <h2 className="text-xl font-bold">แก้ไขข้อมูลสมาชิก</h2>
          <button onClick={onClose} className="hover:bg-rose-700 p-1 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[80vh]">
          {/* Image Upload */}
          <div className="mb-6 flex flex-col items-center">
             <div className="w-32 h-40 bg-rose-50 rounded-lg overflow-hidden border-2 border-rose-200 mb-3 relative">
                {formData.image ? (
                  <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="flex items-center justify-center w-full h-full text-rose-300">No Image</div>
                )}
             </div>
             <label className="cursor-pointer bg-white border border-rose-300 hover:bg-rose-50 text-rose-700 px-4 py-2 rounded-lg flex items-center gap-2 transition-all">
                <Upload size={18} />
                <span>อัปโหลดรูปภาพ</span>
                <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
             </label>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div className="col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">คำนำหน้า</label>
                <input 
                  type="text" 
                  name="prefix"
                  value={formData.prefix} 
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition-all"
                />
             </div>
             <div className="col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">ชื่อเล่น</label>
                <input 
                  type="text" 
                  name="nickname"
                  value={formData.nickname} 
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition-all"
                />
             </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4">
             <div className="col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">ชื่อ</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name} 
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition-all"
                />
             </div>
             <div className="col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">นามสกุล</label>
                <input 
                  type="text" 
                  name="surname"
                  value={formData.surname} 
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition-all"
                />
             </div>
          </div>

          <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">ห้อง (เช่น 4/3)</label>
              <input 
                type="text" 
                name="classRoom"
                value={formData.classRoom} 
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition-all"
              />
          </div>

          <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">ตำแหน่ง</label>
              <input 
                type="text" 
                name="position"
                value={formData.position} 
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition-all"
              />
          </div>

          <div className="mt-8 flex gap-3">
             <button 
               type="button" 
               onClick={onClose}
               className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 font-medium transition-colors"
             >
               ยกเลิก
             </button>
             <button 
               type="submit" 
               className="flex-1 py-3 bg-rose-600 text-white rounded-xl hover:bg-rose-700 font-medium shadow-lg shadow-rose-200 transition-all flex items-center justify-center gap-2"
             >
               <Save size={20} />
               บันทึกข้อมูล
             </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditModal;