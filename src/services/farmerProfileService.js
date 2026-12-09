import { supabase } from './supabase';

const PROFILE_COLUMNS =
  'id, user_id, Farmer_name, Phone, Village, District, State, Preferred_language';

function cleanOptional(value) {
  if (value === undefined || value === null) return null;
  const trimmed = String(value).trim();
  return trimmed.length > 0 ? trimmed : null;
}

export const farmerProfileService = {
  async getOwnProfile(userId) {
    if (!userId) return { profile: null, error: null };

    const { data, error } = await supabase
      .from('farmer_profiles')
      .select(PROFILE_COLUMNS)
      .eq('user_id', userId)
      .maybeSingle();

    if (error) return { profile: null, error };

    return { profile: data || null, error: null };
  },

  async createOwnProfileIfMissing(user, explicitFields = {}) {
    if (!user?.id) {
      return {
        profile: null,
        error: new Error('Authenticated user session required.'),
      };
    }

    const existing = await this.getOwnProfile(user.id);

    if (existing.profile) {
      return { profile: existing.profile, error: null };
    }

    if (existing.error) {
      return { profile: null, error: existing.error };
    }

    const meta = user.user_metadata || {};

    const farmerName = cleanOptional(
      explicitFields.fullName ?? meta.full_name
    ) || cleanOptional(user.email);

    if (!farmerName) {
      return {
        profile: null,
        error: new Error('Farmer name is required.'),
      };
    }

    const payload = {
      user_id: user.id,
      Farmer_name: farmerName,
      Phone: cleanOptional(
        explicitFields.mobileNumber ?? meta.mobile_number
      ),
      Village: cleanOptional(
        explicitFields.village ?? meta.village
      ),
      District: cleanOptional(
        explicitFields.district ?? meta.district
      ),
      State: cleanOptional(
        explicitFields.state ?? meta.state
      ),
      Preferred_language: cleanOptional(
        explicitFields.preferredLanguage ?? meta.preferred_language
      ),
    };

    const { data, error } = await supabase
      .from('farmer_profiles')
      .insert(payload)
      .select(PROFILE_COLUMNS)
      .single();

    if (error) {
      if (error.code === '23505') {
        return await this.getOwnProfile(user.id);
      }

      return { profile: null, error };
    }

    return { profile: data, error: null };
  },
};