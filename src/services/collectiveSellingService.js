// Smart Collective Sauda Service (Frontend Demo State Wrapper)
// Future Integration: Connects to Supabase PostgreSQL tables (fpos, collective_lots, lot_contributions, bids).

import { INITIAL_COLLECTIVE_LOTS, COLLECTIVE_STAGES } from '../data/collectiveLots';

export const collectiveSellingService = {
  getInitialLots() {
    return INITIAL_COLLECTIVE_LOTS;
  },

  getStages() {
    return COLLECTIVE_STAGES;
  },

  computeLotMetrics(lot) {
    const totalContributedQtl = lot.contributions.reduce((sum, c) => sum + Number(c.quantityQtl || 0), 0);
    const highestBid = lot.bids.length
      ? [...lot.bids].sort((a, b) => b.pricePerQtl - a.pricePerQtl)[0]
      : null;
    const activeBid = lot.selectedBidId
      ? lot.bids.find((b) => b.id === lot.selectedBidId) || highestBid
      : highestBid;

    const estimatedGrossPoolValue = activeBid ? Math.round(totalContributedQtl * activeBid.pricePerQtl) : 0;

    const memberPayouts = lot.contributions.map((c) => {
      const sharePct = totalContributedQtl > 0 ? (c.quantityQtl / totalContributedQtl) * 100 : 0;
      const estimatedMemberGross = activeBid ? Math.round(c.quantityQtl * activeBid.pricePerQtl) : 0;
      // Estimated 1.5% FPO grading & handling coordination fee (demo assumption)
      const estimatedFpoServiceFee = Math.round(estimatedMemberGross * 0.015);
      const estimatedNetPayout = estimatedMemberGross - estimatedFpoServiceFee;
      return {
        ...c,
        sharePct: Number(sharePct.toFixed(1)),
        estimatedMemberGross,
        estimatedFpoServiceFee,
        estimatedNetPayout,
      };
    });

    return {
      totalContributedQtl,
      fillPercent: Math.min(100, Math.round((totalContributedQtl / (lot.targetQuantityQtl || 1)) * 100)),
      highestBid,
      activeBid,
      estimatedGrossPoolValue,
      memberPayouts,
    };
  },
};
