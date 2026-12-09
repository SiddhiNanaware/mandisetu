import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabasePublishableKey) {
  const missing = [];
  if (!supabaseUrl) missing.push('VITE_SUPABASE_URL');
  if (!supabasePublishableKey) missing.push('VITE_SUPABASE_PUBLISHABLE_KEY');

  throw new Error(
    `Missing required Supabase environment variable(s): ${missing.join(', ')}. ` +
      'Please define them in your .env file before initializing the Supabase client.'
  );
}

export const supabase = createClient(supabaseUrl, supabasePublishableKey);

export default supabase;
