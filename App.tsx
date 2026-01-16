import React, { useState, useEffect } from 'react';
import { INITIAL_MEMBERS, INITIAL_PASSWORD } from './constants';
import { Member, Department } from './types';
import MemberCard from './components/MemberCard';
import EditModal from './components/EditModal';
import { Lock, LogOut, Settings, Users, KeyRound, ChevronRight } from 'lucide-react';

// Department grouping helper
const GROUP_ORDER = [
  Department.CORE,
  Department.ACADEMIC,
  Department.RECEPTION,
  Department.ACTIVITY,
  Department.ENVIRONMENT,
  Department.TREASURER,
  Department.PR,
];

const App: React.FC = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [showLoginModal, setShowLoginModal] = useState<boolean>(false);
  const [showPasswordChangeModal, setShowPasswordChangeModal] = useState<boolean>(false);
  
  // Login State
  const [inputPassword, setInputPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  
  // Password Change State
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordChangeMessage, setPasswordChangeMessage] = useState("");

  // Editing State
  const [editingMember, setEditingMember] = useState<Member | null>(null);

  // Initialize data from local storage or constants
  useEffect(() => {
    const storedMembers = localStorage.getItem('unity_members');
    if (storedMembers) {
      setMembers(JSON.parse(storedMembers));
    } else {
      setMembers(INITIAL_MEMBERS);
    }
    
    // Check if session is active
    const session = sessionStorage.getItem('unity_admin_session');
    if (session === 'true') {
      setIsAdmin(true);
    }
  }, []);

  // Save changes to local storage whenever members change
  useEffect(() => {
    if (members.length > 0) {
      localStorage.setItem('unity_members', JSON.stringify(members));
    }
  }, [members]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const storedPassword = localStorage.getItem('unity_admin_password') || INITIAL_PASSWORD;
    // Case insensitive check for convenience
    if (inputPassword.trim().toUpperCase() === storedPassword.toUpperCase()) {
      setIsAdmin(true);
      sessionStorage.setItem('unity_admin_session', 'true');
      setShowLoginModal(false);
      setInputPassword("");
      setLoginError("");
    } else {
      setLoginError("รหัสผ่านไม่ถูกต้อง");
    }
  };

  const handleLogout = () => {
    setIsAdmin(false);
    sessionStorage.removeItem('unity_admin_session');
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setPasswordChangeMessage("รหัสผ่านไม่ตรงกัน");
      return;
    }
    if (newPassword.length < 4) {
      setPasswordChangeMessage("รหัสผ่านต้องมีความยาวอย่างน้อย 4 ตัวอักษร");
      return;
    }
    localStorage.setItem('unity_admin_password', newPassword);
    setPasswordChangeMessage("เปลี่ยนรหัสผ่านสำเร็จ!");
    setTimeout(() => {
        setShowPasswordChangeModal(false);
        setPasswordChangeMessage("");
        setNewPassword("");
        setConfirmPassword("");
    }, 1500);
  };

  const handleUpdateMember = (updatedMember: Member) => {
    setMembers(prev => prev.map(m => m.id === updatedMember.id ? updatedMember : m));
    setEditingMember(null);
  };

  return (
    <div className="min-h-screen pb-20 bg-rose-50 text-gray-800 font-sans">
      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-rose-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-rose-600 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                U
              </div>
              <div>
                <h1 className="text-xl font-bold text-rose-900 leading-none">พรรค UNITY</h1>
                <p className="text-xs text-rose-500 font-medium">ความดี ความสามัคคี ความกลมกลืน</p>
              </div>
            </div>
            <div>
              {isAdmin ? (
                <div className="flex items-center gap-3">
                   <button 
                    onClick={() => setShowPasswordChangeModal(true)}
                    className="hidden sm:flex items-center gap-2 text-rose-600 hover:bg-rose-50 px-3 py-1.5 rounded-lg transition-colors text-sm font-medium"
                  >
                    <KeyRound size={16} />
                    เปลี่ยนรหัส
                  </button>
                  <button 
                    onClick={handleLogout}
                    className="flex items-center gap-2 bg-rose-100 text-rose-700 px-4 py-2 rounded-full hover:bg-rose-200 transition-colors text-sm font-bold"
                  >
                    <LogOut size={16} />
                    ออกจากระบบ
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => setShowLoginModal(true)}
                  className="flex items-center gap-2 bg-rose-600 text-white px-5 py-2 rounded-full hover:bg-rose-700 shadow-lg shadow-rose-200 transition-all text-sm font-bold"
                >
                  <Lock size={16} />
                  แอดมิน
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Header */}
      <div className="bg-rose-900 text-white py-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent"></div>
        <div className="max-w-4xl mx-auto text-center px-4 relative z-10">
           <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">สมาชิกพรรค UNITY</h2>
           <div className="flex justify-center items-center gap-3 text-rose-200 text-lg md:text-xl font-light">
              <span>ความดี</span>
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
              <span>ความสามัคคี</span>
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
              <span>ความกลมกลืน</span>
           </div>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
        
        {/* Render Sections dynamically */}
        {GROUP_ORDER.map((dept) => {
           const deptMembers = members.filter(m => m.department === dept);
           if (deptMembers.length === 0) return null;

           const isCore = dept === Department.CORE;

           return (
             <section key={dept} className="scroll-mt-24">
               <div className="flex items-center gap-4 mb-10">
                  <div className="h-px flex-1 bg-rose-200"></div>
                  <h3 className="text-2xl md:text-3xl font-bold text-rose-800 flex items-center gap-2">
                    <Users className="text-rose-400" />
                    {dept}
                  </h3>
                  <div className="h-px flex-1 bg-rose-200"></div>
               </div>

               {isCore ? (
                 // CORE: Vertical hierarchy (President -> Secretary)
                 <div className="flex flex-col items-center gap-10">
                    {deptMembers.map((member, index) => (
                       <div key={member.id} className="relative w-full flex justify-center">
                          {/* Connector Line */}
                          {index > 0 && (
                            <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-px h-10 bg-rose-300"></div>
                          )}
                          <div className={`w-full sm:w-[320px] ${index === 0 ? 'transform scale-105 z-20' : 'z-10'}`}>
                              <MemberCard 
                                member={member} 
                                isAdmin={isAdmin} 
                                onEdit={setEditingMember} 
                              />
                          </div>
                       </div>
                    ))}
                 </div>
               ) : (
                 // DEPARTMENTS: Hierarchy (Head -> Members)
                 <div className="flex flex-col items-center gap-8">
                    {/* Head of Department (First item) */}
                    <div className="w-full sm:w-[320px] relative z-10 transform sm:-translate-y-2">
                        <div className="scale-105 shadow-2xl rounded-2xl">
                             <MemberCard 
                                member={deptMembers[0]} 
                                isAdmin={isAdmin} 
                                onEdit={setEditingMember} 
                            />
                        </div>
                        {/* Decorative connector */}
                        {deptMembers.length > 1 && (
                            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-px h-8 bg-rose-300 hidden sm:block"></div>
                        )}
                    </div>

                    {/* Members (Rest) */}
                    {deptMembers.length > 1 && (
                        <div className="w-full">
                             <div className="flex flex-wrap justify-center gap-6">
                                {deptMembers.slice(1).map(member => (
                                    <div key={member.id} className="w-full sm:w-[260px]">
                                        <MemberCard 
                                            member={member} 
                                            isAdmin={isAdmin} 
                                            onEdit={setEditingMember} 
                                        />
                                    </div>
                                ))}
                             </div>
                        </div>
                    )}
                 </div>
               )}
             </section>
           );
        })}

      </main>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md animate-fadeIn">
             <div className="text-center mb-6">
                <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4 text-rose-600">
                  <Lock size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">เข้าสู่ระบบแอดมิน</h3>
                <p className="text-gray-500 mt-1">กรุณากรอกรหัสผ่านเพื่อจัดการข้อมูล</p>
             </div>
             
             <form onSubmit={handleLogin}>
               <input 
                 type="password" 
                 value={inputPassword}
                 onChange={(e) => setInputPassword(e.target.value)}
                 className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition-all text-center text-lg tracking-widest mb-2"
                 placeholder="รหัสผ่าน"
                 autoFocus
               />
               {loginError && <p className="text-red-500 text-sm text-center mb-4">{loginError}</p>}
               
               <div className="flex gap-3 mt-6">
                 <button 
                   type="button" 
                   onClick={() => setShowLoginModal(false)}
                   className="flex-1 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 font-semibold transition-colors"
                 >
                   ยกเลิก
                 </button>
                 <button 
                   type="submit" 
                   className="flex-1 py-3 bg-rose-600 text-white rounded-xl hover:bg-rose-700 shadow-lg shadow-rose-200 font-semibold transition-all"
                 >
                   เข้าสู่ระบบ
                 </button>
               </div>
             </form>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {showPasswordChangeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
             <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">เปลี่ยนรหัสผ่านแอดมิน</h3>
             
             <form onSubmit={handleChangePassword}>
               <div className="space-y-4">
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">รหัสผ่านใหม่</label>
                   <input 
                    type="password" 
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-rose-500 outline-none"
                   />
                 </div>
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">ยืนยันรหัสผ่านใหม่</label>
                   <input 
                    type="password" 
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-rose-500 outline-none"
                   />
                 </div>
               </div>

               {passwordChangeMessage && (
                 <p className={`text-center mt-4 text-sm font-medium ${passwordChangeMessage.includes('สำเร็จ') ? 'text-green-600' : 'text-red-600'}`}>
                   {passwordChangeMessage}
                 </p>
               )}
               
               <div className="flex gap-3 mt-6">
                 <button 
                   type="button" 
                   onClick={() => {
                     setShowPasswordChangeModal(false);
                     setPasswordChangeMessage("");
                   }}
                   className="flex-1 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 font-semibold transition-colors"
                 >
                   ยกเลิก
                 </button>
                 <button 
                   type="submit" 
                   className="flex-1 py-3 bg-rose-600 text-white rounded-xl hover:bg-rose-700 shadow-lg shadow-rose-200 font-semibold transition-all"
                 >
                   บันทึก
                 </button>
               </div>
             </form>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      <EditModal 
        member={editingMember} 
        isOpen={!!editingMember} 
        onClose={() => setEditingMember(null)}
        onSave={handleUpdateMember}
      />

    </div>
  );
};

export default App;