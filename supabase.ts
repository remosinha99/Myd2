import { createClient } from '@supabase/supabase-js'

// Use VITE_ prefix for Vite/Netlify compatibility
// We prioritize environment variables, but fallback to the provided keys 
// to ensure the app doesn't crash (White Screen) if .env isn't loaded correctly.

const FALLBACK_URL = 'https://ypkrtaxtjvzdcotcolfb.supabase.co';
const FALLBACK_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlwa3J0YXh0anZ6ZGNvdGNvbGZiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUxNzEzNzUsImV4cCI6MjA4MDc0NzM3NX0.9mTrC76b0XYns2trr1AQrmVSDqvU7MFYD57etvzz6sE';

const getEnvVar = (key: string) => {
  try {
    return (import.meta as any).env?.[key];
  } catch (e) {
    return undefined;
  }
};

const supabaseUrl = getEnvVar('VITE_SUPABASE_URL') || FALLBACK_URL;
const supabaseKey = getEnvVar('VITE_SUPABASE_ANON_KEY') || FALLBACK_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('Supabase keys are missing. Application may not function correctly.');
}

export const supabase = createClient(supabaseUrl || '', supabaseKey || '');
