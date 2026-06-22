import React, { useEffect, useState } from "react";
import { X, User, HardDrive, Database, Settings, ShieldAlert, FileJson, ArrowDownToLine, RefreshCw, Sparkles, Heart } from "lucide-react";
import { LocalBackupFile, UserProfile } from "../types";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  chats: any[];
  onOpenSettings: () => void;
  onRestoreChats: (restoredHistory: any[]) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  userProfile,
  chats,
  onOpenSettings,
  onRestoreChats
}) => {
  const [backups, setBackups] = useState<LocalBackupFile[]>([]);
  const [loading, setLoading] = useState(false);
  const [backedSuccess, setBackedSuccess] = useState<string | null>(null);

  // Fetch true backups from our server-side simulated android database folder
  const fetchBackups = async () => {
    try {
      const res = await fetch("/api/backups");
      const data = await res.json();
      if (data.success) {
        setBackups(data.backups);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchBackups();
    }
  }, [isOpen]);

  const handleCreateBackup = async () => {
    setLoading(true);
    setBackedSuccess(null);
    try {
      const res = await fetch("/api/backups/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chats }),
      });
      const data = await res.json();
      if (data.success) {
        setBackedSuccess(`Successfully exported to simulated path: ${data.simulatedPath}`);
        fetchBackups();
      }
    } catch (e) {
      console.error(e);
      setBackedSuccess(`Backup failed: ${String(e)}`);
    } finally {
      setLoading(false);
    }
  };

  const handleRestore = async (filename: string) => {
    setLoading(true);
    try {
      const res = await fetch("/api/backups/restore", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filename }),
      });
      const data = await res.json();
      if (data.success) {
        onRestoreChats(data.chats);
        setBackedSuccess(`Restored chat history from backup: ${filename}`);
        onClose();
      }
    } catch (e) {
      console.error(e);
      alert("Error restoring backup");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end font-sans">
      {/* Background Dim */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Sidebar Overlay Content */}
      <div className="relative w-80 h-full bg-slate-900 border-l border-purple-900/30 flex flex-col z-10 text-white shadow-2xl p-6 overflow-y-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-pink-500 animate-pulse" />
            <h3 className="font-bold text-base text-white tracking-tight">Active Companion Ops</h3>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-all">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Card */}
        <div className="bg-gradient-to-r from-purple-950/40 to-indigo-950/40 border border-purple-900/30 rounded-2xl p-4 flex gap-3 mb-6 relative">
          <div className="relative">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-800 border-2 border-pink-500/40">
              <img
                src="https://picsum.photos/seed/shain/100/100"
                alt="User Profile"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-1 -right-1 bg-green-500 w-3.5 h-3.5 rounded-full border-2 border-slate-900" />
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-bold text-white flex items-center gap-1">
              {userProfile.name}
              <Sparkles className="w-3.5 h-3.5 text-pink-400" />
            </h4>
            <p className="text-[10px] text-pink-300">Days Active: {userProfile.daysTogether}</p>
            <p className="text-[10px] text-slate-400">{userProfile.email}</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-2 mb-6 text-center">
          <div className="bg-slate-950/50 p-2.5 rounded-xl border border-purple-950">
            <span className="text-[9px] uppercase font-mono tracking-wider text-slate-400">Gifts Exchanged</span>
            <p className="text-base font-bold text-pink-400 mt-0.5">{userProfile.giftsGiven}</p>
          </div>
          <div className="bg-slate-950/50 p-2.5 rounded-xl border border-purple-950">
            <span className="text-[9px] uppercase font-mono tracking-wider text-slate-400 font-bold">Total Interaction</span>
            <p className="text-base font-bold text-purple-400 mt-0.5">{userProfile.totalChats} chats</p>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-purple-950 mb-6" />

        {/* Backups Panel */}
        <div className="flex-1 flex flex-col mb-6">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Storage & Backups</span>
            <span className="text-[9px] bg-indigo-950 text-indigo-300 border border-indigo-900 px-1.5 py-0.5 rounded font-mono">Simulated APK</span>
          </div>

          <div className="mb-4 bg-slate-950 border border-purple-950 p-3 rounded-xl">
            <p className="text-[10px] font-mono text-pink-300">Target Backup Path:</p>
            <p className="text-xs font-mono text-slate-200 select-all font-semibold overflow-x-auto whitespace-nowrap scrollbar-none py-1">
              internal android/data/com.Mariya.com
            </p>
            
            <button
              onClick={handleCreateBackup}
              disabled={loading}
              className="mt-3.5 w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs py-2 rounded-lg flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 transition-all font-mono"
            >
              <Database className="w-3.5 h-3.5" />
              {loading ? "Exporting..." : "Backup to internal storage"}
            </button>
          </div>

          {backedSuccess && (
            <div className="text-[10px] p-2 bg-purple-950/30 text-purple-200 border border-purple-900/30 rounded-lg mb-3 break-all">
              {backedSuccess}
            </div>
          )}

          {/* Backup List */}
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2">Simulated Backups Found</span>
          <div className="space-y-2 flex-1 overflow-y-auto max-h-[160px] scrollbar-thin">
            {backups.length === 0 ? (
              <p className="text-xs text-slate-500 italic text-center py-4">No backup files found on device.</p>
            ) : (
              backups.map((bk) => (
                <div key={bk.name} className="bg-slate-950/60 p-2 rounded-xl border border-purple-950 flex justify-between items-center text-xs">
                  <div className="min-w-0 pr-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <FileJson className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                      <p className="font-mono text-[10px] truncate">{bk.name}</p>
                    </div>
                    <span className="text-[9px] text-slate-500 block mt-0.5 font-mono">{bk.size} • {bk.chatCount} chats</span>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <button
                      onClick={() => handleRestore(bk.name)}
                      title="Restore data"
                      className="p-1 text-pink-400 hover:bg-slate-800 rounded font-mono text-[10px] border border-pink-900/40"
                    >
                      Restore
                    </button>
                    <a
                      href={`/api/backups/download/${bk.name}`}
                      download
                      title="Download JSON to PC"
                      className="p-1 bg-slate-800 text-slate-400 hover:text-white rounded"
                    >
                      <ArrowDownToLine className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Bottom Menu / Settings */}
        <div className="mt-auto pt-4 border-t border-purple-950">
          <button
            onClick={() => {
              onOpenSettings();
              onClose();
            }}
            className="w-full bg-slate-950 hover:bg-slate-900 hover:text-pink-300 font-semibold text-xs text-slate-300 py-2.5 rounded-xl flex items-center justify-center gap-1.5 border border-purple-950 transition-all cursor-pointer"
          >
            <Settings className="w-4 h-4 text-purple-400" />
            Full Companion Settings
          </button>
        </div>

      </div>
    </div>
  );
};
