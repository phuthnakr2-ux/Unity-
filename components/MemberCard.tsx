import React from 'react';
import { Member } from '../types';
import { User, Edit2 } from 'lucide-react';

interface MemberCardProps {
  member: Member;
  isAdmin: boolean;
  onEdit: (member: Member) => void;
}

const MemberCard: React.FC<MemberCardProps> = ({ member, isAdmin, onEdit }) => {
  return (
    <div className="relative group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-rose-100 flex flex-col h-full">
      <div className="aspect-[4/5] w-full bg-rose-50 relative overflow-hidden">
        {member.image ? (
          <img 
            src={member.image} 
            alt={`${member.nickname}`} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-rose-300">
            <User size={64} strokeWidth={1.5} />
            <span className="text-sm mt-2">No Image</span>
          </div>
        )}
        
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-rose-900/60 to-transparent opacity-60"></div>
      </div>

      <div className="p-4 flex-grow flex flex-col justify-between relative bg-white">
        <div className="absolute -top-10 left-4 text-white">
             <h3 className="text-2xl font-bold drop-shadow-md">{member.nickname}</h3>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
             <span className="text-xs font-semibold uppercase tracking-wider text-rose-500 bg-rose-50 px-2 py-1 rounded-full">
                ชั้น ม.{member.classRoom}
             </span>
          </div>
          <h4 className="text-lg font-bold text-gray-800 leading-tight">
            {member.prefix}{member.name} {member.surname}
          </h4>
          <p className="text-sm text-gray-500 mt-1 font-medium">{member.position}</p>
        </div>

        {isAdmin && (
          <button 
            onClick={() => onEdit(member)}
            className="mt-4 w-full flex items-center justify-center gap-2 bg-rose-100 hover:bg-rose-200 text-rose-700 py-2 rounded-lg transition-colors text-sm font-semibold"
          >
            <Edit2 size={16} />
            แก้ไขข้อมูล
          </button>
        )}
      </div>
    </div>
  );
};

export default MemberCard;