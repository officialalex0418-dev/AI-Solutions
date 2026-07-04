import { useState } from 'react';
import { db } from '../services/db';
import { Lock, Mail, AlertTriangle, ShieldCheck, CheckCircle } from 'lucide-react';

interface AdminLoginProps {
  setCurrentTab: (tab: string) => void;
  onLoginSuccess: () => void;
}

export default function AdminLogin({ setCurrentTab, onLoginSuccess }: AdminLoginProps) {
  const [email, setEmail] = useState('admin@aisolutions.com');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState(false);

  // Compulsory First Login Password Reset State
  const [mustReset, setMustReset] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [resetSuccess, setResetSuccess] = useState(false);
  const [resetError, setResetError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setLoading(true);
    setError('');

    setTimeout(() => {
      const result = db.login(email, password);
      setLoading(false);
      if (result.success) {
        if (result.mustChangePassword) {
          setMustReset(true);
        } else {
          setSuccessMessage(true);
          setTimeout(() => {
            onLoginSuccess();
            setCurrentTab('admin-dashboard');
          }, 2000);
        }
      } else {
        setError(result.error || 'Authentication failed.');
      }
    }, 600);
  };

  const handleCompulsoryPasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    setResetError('');

    if (newPassword.length < 6) {
      setResetError('New password must be at least 6 characters long.');
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setResetError('New passwords do not match.');
      return;
    }

    // Update user password
    db.updateUserPassword(email, newPassword);
    setResetSuccess(true);

    // Trigger dynamic welcome/audit mail automatically
    db.sendSimulatedMail(
      email, 
      'Security Notification: AI Solutions Password Changed Successfully', 
      `Hello, \n\nYour temporary password has been successfully replaced with your new secure password. \n\nYou can now log in at any time. If you did not make this change, please contact AI Solutions Security immediately.\n\nBest regards,\nAI Solutions Security Team`
    );

    setTimeout(() => {
      setResetSuccess(false);
      setMustReset(false);
      setPassword(newPassword); // Set the updated password
      setNewPassword('');
      setConfirmNewPassword('');
      
      // Log them in automatically
      onLoginSuccess();
      setCurrentTab('admin-dashboard');
    }, 2500);
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-850 dark:text-slate-200 min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-16 font-sans">
      <div className="bg-white dark:bg-slate-900 max-w-md w-full border border-slate-100 dark:border-slate-850 rounded-3xl p-8 shadow-xl relative overflow-hidden">
        
        <div className="absolute top-0 right-0 w-36 h-36 bg-indigo-650/5 rounded-full blur-2xl -z-10 pointer-events-none" />
        
        <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-950 rounded-2xl flex items-center justify-center mx-auto mb-6 text-indigo-600">
          <ShieldCheck className="w-6 h-6" />
        </div>

        {/* Render Compulsory Reset Password state */}
        {mustReset ? (
          <div className="space-y-5">
            <div className="text-center">
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 rounded-full text-xs font-bold mb-3">
                <Lock className="w-3.5 h-3.5" />
                <span>Security Enforced: Compulsory Password Update</span>
              </span>
              <h1 className="text-xl font-black text-slate-900 dark:text-white">Change Temporary Password</h1>
              <p className="text-xs text-slate-400 mt-2">
                To protect system telemetry records, provisioned users must replace their temporary credentials on first login.
              </p>
            </div>

            {resetError && (
              <div className="flex items-center space-x-2 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-405 border border-red-100 dark:border-red-900/20 p-3.5 rounded-2xl text-xs animate-in fade-in">
                <AlertTriangle className="w-4.5 h-4.5 flex-shrink-0" />
                <span>{resetError}</span>
              </div>
            )}

            {resetSuccess ? (
              <div className="bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-450 p-4 rounded-2xl text-center border border-emerald-100 dark:border-emerald-900/20 space-y-2 animate-in fade-in">
                <CheckCircle className="w-10 h-10 text-emerald-500 mx-auto animate-bounce" />
                <h3 className="text-xs font-bold">Password Updated Successfully!</h3>
                <p className="text-[10px] text-slate-600 dark:text-slate-400">
                  Securing credentials in Local Storage & dispatching audit mail. Redirecting to dashboard...
                </p>
              </div>
            ) : (
              <form onSubmit={handleCompulsoryPasswordChange} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">New Password</label>
                  <input
                    type="password"
                    required
                    placeholder="Minimum 6 characters"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full text-xs px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Confirm Password</label>
                  <input
                    type="password"
                    required
                    placeholder="Verify new password"
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    className="w-full text-xs px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-amber-500 to-indigo-600 hover:from-amber-600 hover:to-indigo-700 text-white font-bold text-xs rounded-xl shadow-lg transition-all"
                >
                  Commit Security Change
                </button>
              </form>
            )}
          </div>
        ) : (
          <>
            <div className="text-center mb-8">
              <h1 className="text-xl font-black text-slate-900 dark:text-white">Admin Control Portal</h1>
              <p className="text-xs text-slate-450 dark:text-slate-400 mt-1">
                Access secure system settings, blog editor, analytics charts, and chat log directories.
              </p>
            </div>

            {error && (
              <div className="flex items-center space-x-2 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-405 border border-red-100 dark:border-red-900/20 p-3.5 rounded-2xl text-xs mb-6 animate-in shake duration-305">
                <AlertTriangle className="w-4.5 h-4.5 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {successMessage ? (
              <div className="bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-450 p-4 rounded-2xl text-center border border-emerald-100 dark:border-emerald-900/20 space-y-2 animate-in fade-in">
                <CheckCircle className="w-10 h-10 text-emerald-500 mx-auto animate-bounce" />
                <h3 className="text-xs font-bold">Login Successful!</h3>
                <p className="text-[10px] text-slate-600 dark:text-slate-400">
                  You have been authenticated successfully. Redirecting to the admin dashboard...
                </p>
              </div>
            ) : (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@aisolutions.com"
                      className="w-full text-xs pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase mb-1">Authorization Key</label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full text-xs pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-slate-850 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-gradient-to-r from-indigo-650 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-xs rounded-xl shadow-lg transition-all disabled:opacity-50 flex items-center justify-center space-x-2"
                >
                  <span>{loading ? 'Verifying JWT Credentials...' : 'Authenticate Login'}</span>
                </button>
              </form>
            )}

            {/* Protected Secure Admin Portal */}
          </>
        )}

      </div>
    </div>
  );
}
