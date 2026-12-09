// Buyer Discovery & Connectivity Service (Prototype: Demo Buyers)
// Future Integration: Supabase buyer verification workflow + KYC document checks.

import { DEMO_BUYERS } from '../data/buyers';

export const buyerService = {
  getBuyers(filters = {}) {
    const { commodityId = '', status = '', search = '' } = filters;
    return DEMO_BUYERS.filter((b) => {
      if (commodityId && !b.interestedCommodities.includes(commodityId)) return false;
      if (status && b.verificationStatus !== status) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const hay = `${b.businessName} ${b.location} ${b.buyerType} ${b.gradeRequirements}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  },
};
