import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Lock, User, Calendar } from 'lucide-react';
import { Button } from './Button';
import { SEOHead } from './SEOHead';
import { ImagePlaceholder } from './ImagePlaceholder';




export const PortalPage = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (studentId && password) setIsLoggedIn(true);
  };

  if (isLoggedIn) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-12 pb-12 min-h-screen bg-slate-50">
        <SEOHead title="Student Portal Dashboard" description="Greenfield Student Portal" />
        <div className="max-w-7xl mx-auto px-4 md:px-12 py-8">
          <div className="flex justify-between items-center mb-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Welcome back, Oluwaseun</h1>
              <p className="text-slate-500">Class: SS2 Science | ID: {studentId || 'GF-2024-089'}</p>
            </div>
            <Button variant="outline" onClick={() => setIsLoggedIn(false)} className="text-sm px-4 py-2">Logout</Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-8">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <h2 className="text-xl font-bold text-slate-900 mb-6 border-b pb-4">Recent Announcements</h2>
                <div className="space-y-4">
                  {[
                    { title: "End of Term Examinations Schedule", date: "May 10, 2026", urgent: true },
                    { title: "New Library Operating Hours", date: "May 1, 2026", urgent: false },
                    { title: "Dress Code Reminder", date: "April 28, 2026", urgent: false }
                  ].map((ann, idx) => (
                    <div key={idx} className="flex items-start p-4 bg-slate-50 rounded-xl">
                      <div className={`w-2 h-2 mt-2 rounded-full mr-4 ${ann.urgent ? 'bg-red-500' : 'bg-blue-500'}`}></div>
                      <div>
                        <h4 className="font-semibold text-slate-800">{ann.title}</h4>
                        <span className="text-xs text-slate-500 flex items-center mt-1"><Calendar className="w-3 h-3 mr-1" /> {ann.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <h2 className="text-xl font-bold text-slate-900 mb-6 border-b pb-4">Academic Overview (Term 2)</h2>
                <ImagePlaceholder text="Mock Results Chart/Table" className="h-64 w-full rounded-xl" />
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-blue-900 text-white p-6 rounded-2xl shadow-lg">
                <h2 className="text-lg font-bold mb-4">Quick Actions</h2>
                <div className="space-y-2">
                  {['Download Report Card', 'View Timetable', 'Submit Assignment', 'Pay Fees'].map((action, idx) => (
                    <button key={idx} className="w-full text-left bg-white/10 hover:bg-white/20 px-4 py-3 rounded-lg transition-colors text-sm font-medium">
                      {action}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-32 pb-24 min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <SEOHead title="Student Portal Login" description="Secure login to the Greenfield Student Portal." />
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
        <div className="bg-blue-900 p-8 text-center text-white">
          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-amber-400" />
          </div>
          <h2 className="text-2xl font-serif font-bold">Student Portal</h2>
          <p className="text-blue-200 text-sm mt-2">Sign in to access your dashboard</p>
        </div>
        <div className="p-8">
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Student ID</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="text"
                  required
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  className="pl-10 w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition-all outline-none"
                  placeholder="e.g. GF-2024-001"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition-all outline-none"
                  placeholder="••••••••"
                />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center text-sm text-slate-600">
                <input type="checkbox" className="mr-2 rounded text-blue-900 focus:ring-blue-900" /> Remember me
              </label>
              <a href="#" className="text-sm text-blue-900 font-semibold hover:underline">Forgot Password?</a>
            </div>
            <Button className="w-full py-4 text-lg" type="submit">Sign In</Button>
            <p className="text-xs text-center text-slate-500 mt-4">
              *This is a mock portal for demonstration purposes. Enter any ID/Password.
            </p>
          </form>
        </div>
      </div>
    </motion.div>
  );
};
