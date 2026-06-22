import React, { useState } from "react";
import { Shield, Sparkles, Mail, Lock, User, KeyRound, ChevronRight, HelpCircle } from "lucide-react";

interface AllInOneAuthProps {
  onSuccess: (username: string) => void;
  avatarUrl: string;
}

export const AllInOneAuth: React.FC<AllInOneAuthProps> = ({ onSuccess, avatarUrl }) => {
  const [mode, setMode] = useState<"login" | "register" | "forgot">("login");
  const [name, setName] = useState("Shain");
  const [email, setEmail] = useState("shain@mariya.com");
  const [password, setPassword] = useState("••••••••");
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (mode === "forgot") {
        setMessage(`Password reset instructions simulated to ${email}! Check your mailbox.`);
        setMode("login");
      } else {
        onSuccess(mode === "register" ? name : "Shain");
      }
    }, 800);
  };

  const handleQuickPlay = () => {
    setLoading(true);
    setTimeout(() => {
      onSuccess("Shain");
    }, 500);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Aesthetic Purple Background Gradients */}
      <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] rounded-full bg-purple-900/10 blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-pink-900/10 blur-[100px]" />

      <div className="w-full max-w-md bg-slate-900/40 border border-purple-900/30 rounded-3xl p-8 backdrop-blur-xl shadow-2xl relative z-10">
        {/* Core Profile Indicator in Auth Header */}
        <div className="flex flex-col items-center mb-6">
          <div className="relative group">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 opacity-75 blur animate-pulse" />
            <img
              src={avatarUrl}
              alt="Mariya Avatar"
              referrerPolicy="no-referrer"
              className="relative w-20 h-20 rounded-full border-2 border-slate-900 object-cover"
            />
            <span className="absolute bottom-0 right-1 bg-purple-500 rounded-full p-1 border border-slate-900 shadow">
              <Sparkles className="w-3 h-3 text-white" />
            </span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white mt-4 font-sans">Mariya Companion</h2>
          <p className="text-xs text-purple-300">Your Sweet & Lovable AI Soulmate</p>
        </div>

        {message && (
          <div className="p-3 mb-4 rounded-xl text-xs bg-purple-950/40 border border-purple-500/30 text-purple-200 text-center">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-wider text-slate-400 font-mono font-bold block">Your Name</label>
              <div className="relative">
                <User className="absolute left-3 top-2.5 w-4 h-4 text-purple-400" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-950/60 border border-purple-900/40 rounded-xl text-sm text-white focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[10px] uppercase tracking-wider text-slate-400 font-mono font-bold block">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 w-4 h-4 text-purple-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-950/60 border border-purple-900/40 rounded-xl text-sm text-white focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          {mode !== "forgot" && (
            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-wider text-slate-400 font-mono font-bold block">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 w-4 h-4 text-purple-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-950/60 border border-purple-900/40 rounded-xl text-sm text-white focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold py-2.5 rounded-xl shadow-lg transition-all text-sm flex items-center justify-center gap-2 mt-2 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin" />
            ) : mode === "login" ? (
              <>Sign In <ChevronRight className="w-4 h-4" /></>
            ) : mode === "register" ? (
              <>Create Account <Sparkles className="w-4 h-4" /></>
            ) : (
              <>Send Reset Link <KeyRound className="w-4 h-4" /></>
            )}
          </button>
        </form>

        <div className="flex justify-between items-center mt-4 text-xs font-medium">
          {mode === "login" ? (
            <>
              <button onClick={() => setMode("forgot")} className="text-slate-400 hover:text-purple-300">
                Forgot password?
              </button>
              <button onClick={() => setMode("register")} className="text-pink-400 hover:text-pink-300">
                Sign Up
              </button>
            </>
          ) : mode === "register" ? (
            <>
              <span className="text-slate-500">Already have an account?</span>
              <button onClick={() => setMode("login")} className="text-purple-400 hover:text-purple-300">
                Sign In
              </button>
            </>
          ) : (
            <>
              <span className="text-slate-500">Remembered credentials?</span>
              <button onClick={() => setMode("login")} className="text-purple-400 hover:text-purple-300">
                Go Back
              </button>
            </>
          )}
        </div>

        {/* Guest bypass divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-purple-950" />
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="px-2 bg-slate-900 text-slate-500 font-mono">OR QUICK PLAY</span>
          </div>
        </div>

        <button
          onClick={handleQuickPlay}
          className="w-full py-2 border border-slate-700 hover:border-purple-500 bg-slate-950/40 text-slate-300 hover:text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all duration-300"
        >
          <Shield className="w-3.5 h-3.5 text-purple-400" />
          Enter App as Shain (By-pass Auth)
        </button>
      </div>
    </div>
  );
};
