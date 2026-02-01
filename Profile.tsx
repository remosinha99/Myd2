import React, { useState, useEffect } from 'react';
import { supabase } from '../services/supabase';
import { LogOut, Loader2, Camera } from 'lucide-react';
import { UserProfile, Contribution } from '../types';
import { WordCard } from './WordCard';
import { DICTIONARY_DATA } from '../constants';

interface ProfileProps {
  savedWords: string[];
  onToggleSave: (key: string) => void;
}

export const Profile: React.FC<ProfileProps> = ({ savedWords, onToggleSave }) => {
  const [profileData, setProfileData] = useState<UserProfile | null>(null);
  const [contributions, setContributions] = useState<Contribution[]>([]);
  const [activeTab, setActiveTab] = useState<'saved' | 'contributions'>('saved');
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);

  const fetchProfile = async () => {
    setIsLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    
    if (user) {
        // 1. Fetch User Profile
        const { data: profile, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', user.id)
            .single();
        
        if (profile) {
             setProfileData({
                 userId: user.id,
                 name: profile.name,
                 firstName: profile.first_name,
                 lastName: profile.last_name,
                 email: profile.email,
                 uniqueId: profile.unique_id,
                 // Note: Ensure your Supabase profile table has an avatar_url column
                 avatar_url: profile.avatar_url 
             } as any);
        } else if (error) {
            console.warn("Error fetching profile:", error);
        }

        // 2. Fetch User Contributions
        const { data: userContribs, error: contribError } = await supabase
            .from('contributions')
            .select('*')
            .eq('userId', user.id)
            .order('timestamp', { ascending: false });

        if (userContribs) {
            setContributions(userContribs as unknown as Contribution[]);
        }
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const handleAvatarUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files || event.target.files.length === 0 || !profileData) {
      return;
    }

    setIsUploading(true);
    const file = event.target.files[0];
    const fileExt = file.name.split('.').pop();
    const fileName = `${profileData.userId}-${Math.random()}.${fileExt}`;
    const filePath = `${fileName}`;

    try {
      // 1. Upload to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // 2. Get Public URL
      const { data: { publicUrl } } = supabase.storage
        .from('avatars')
        .getPublicUrl(filePath);

      // 3. Update Profile
      const { error: updateError } = await supabase
        .from('profiles')
        .update({ avatar_url: publicUrl })
        .eq('id', profileData.userId);

      if (updateError) throw updateError;
      
      alert('Avatar updated successfully!');
      fetchProfile(); // Refresh profile

    } catch (error: any) {
      console.error('Error uploading avatar:', error);
      alert('Error uploading avatar: ' + error.message);
    } finally {
      setIsUploading(false);
    }
  };

  // Resolve Saved Words
  const savedEntries = savedWords
    .map(key => Object.values(DICTIONARY_DATA).find(entry => entry.english === key))
    .filter((entry): entry is typeof DICTIONARY_DATA[keyof typeof DICTIONARY_DATA] => !!entry);

  if (isLoading && !profileData) {
    return (
        <div className="flex justify-center items-center h-40">
            <Loader2 className="w-6 h-6 text-primary animate-spin" />
        </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-2 pt-2 pb-20 text-white">
      {/* --- Minimal Header --- */}
      <div className="flex justify-between items-start border-b border-white/10 pb-6 mb-6">
        <div className="flex items-center gap-4">
             {/* Avatar Section */}
            <div className="relative group">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center border-2 border-primary/30 overflow-hidden">
                    {(profileData as any)?.avatar_url ? (
                        <img src={(profileData as any).avatar_url} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                        <span className="text-2xl font-bold text-primary">
                            {profileData?.firstName ? profileData.firstName[0] : 'U'}
                        </span>
                    )}
                </div>
                <label className="absolute bottom-0 right-0 bg-dark-lighter rounded-full p-1 border border-white/20 cursor-pointer hover:bg-white/10 transition-colors">
                    <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleAvatarUpload} 
                        className="hidden" 
                        disabled={isUploading}
                    />
                    {isUploading ? <Loader2 className="w-3 h-3 animate-spin text-white" /> : <Camera className="w-3 h-3 text-white" />}
                </label>
            </div>

            <div>
                <h2 className="text-2xl font-bold font-heading">
                    {profileData?.firstName ? `${profileData.firstName} ${profileData.lastName}` : profileData?.name}
                </h2>
                <p className="text-gray-400 font-mono text-sm mt-1">{profileData?.uniqueId || "..."}</p>
            </div>
        </div>
        <button 
            onClick={handleLogout}
            className="text-red-400 text-sm hover:text-red-300 font-medium flex items-center gap-1"
        >
            <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>

      {/* --- Simple Stats --- */}
      <div className="flex gap-8 mb-8">
        <div>
            <span className="block text-2xl font-bold">{savedEntries.length}</span>
            <span className="text-xs text-gray-500 uppercase tracking-wide">Saved Words</span>
        </div>
        <div>
            <span className="block text-2xl font-bold">{contributions.length}</span>
            <span className="text-xs text-gray-500 uppercase tracking-wide">Contributions</span>
        </div>
      </div>

      {/* --- Simple Tabs --- */}
      <div className="flex border-b border-white/10 mb-6">
        <button
            onClick={() => setActiveTab('saved')}
            className={`pb-3 pr-6 text-sm font-medium transition-colors ${
                activeTab === 'saved' ? 'text-primary border-b-2 border-primary' : 'text-gray-400 hover:text-white'
            }`}
        >
            Saved Words
        </button>
        <button
            onClick={() => setActiveTab('contributions')}
            className={`pb-3 px-6 text-sm font-medium transition-colors ${
                activeTab === 'contributions' ? 'text-primary border-b-2 border-primary' : 'text-gray-400 hover:text-white'
            }`}
        >
            My Contributions
        </button>
      </div>

      {/* --- Content List --- */}
      <div className="space-y-4">
        {activeTab === 'saved' && (
            <>
                {savedEntries.length > 0 ? (
                    savedEntries.map((entry, idx) => (
                        <WordCard 
                            key={idx} 
                            entry={entry} 
                            index={idx} 
                            isSaved={true} 
                            onToggle={() => onToggleSave(entry.english)} 
                        />
                    ))
                ) : (
                    <div className="py-8 text-center text-gray-500 text-sm">
                        No saved words.
                    </div>
                )}
            </>
        )}

        {activeTab === 'contributions' && (
            <>
                {contributions.length > 0 ? (
                    contributions.map((item) => (
                        <div key={item.id} className="py-3 border-b border-white/5 last:border-0">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h4 className="font-bold text-base">{item.word}</h4>
                                    <p className="text-sm text-gray-400">{item.meaning}</p>
                                </div>
                                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                                    item.status === 'approved' ? 'bg-green-900/30 text-green-400' : 
                                    item.status === 'rejected' ? 'bg-red-900/30 text-red-400' : 
                                    'bg-yellow-900/30 text-yellow-400'
                                }`}>
                                    {item.status}
                                </span>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="py-8 text-center text-gray-500 text-sm">
                        No contributions yet.
                    </div>
                )}
            </>
        )}
      </div>
    </div>
  );
};