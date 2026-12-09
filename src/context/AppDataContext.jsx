import React, { createContext, useContext, useState } from 'react';
import { collectiveSellingService } from '../services/collectiveSellingService';
import { orderService } from '../services/orderService';
import { INITIAL_NOTIFICATIONS } from '../data/knowledge';

const AppDataContext = createContext(null);

export function AppDataProvider({ children }) {
  const [lots, setLots] = useState(() => collectiveSellingService.getInitialLots());
  const [orders, setOrders] = useState(() => orderService.getInitialOrders());
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [buyerRequests, setBuyerRequests] = useState([]);

  const addNotification = (notif) => {
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        time: 'Just now',
        read: false,
        tag: 'DEMO',
        ...notif,
      },
      ...prev,
    ]);
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const createCollectiveLot = ({ fpoName, fpoLocation, commodityId, variety, grade, pickupLocation, targetQuantityQtl, initialFarmerName, initialVillage, initialQtyQtl }) => {
    const newLot = {
      id: `LOT-DEMO-${Math.floor(1000 + Math.random() * 9000)}`,
      fpoName,
      fpoLocation,
      commodityId,
      variety,
      grade,
      pickupLocation,
      targetQuantityQtl: Number(targetQuantityQtl),
      stageIndex: 1,
      createdDate: '2026-12-09',
      dataStatus: 'DEMO SIMULATION',
      contributions: initialFarmerName
        ? [
            {
              id: `c-${Date.now()}`,
              farmerName: initialFarmerName,
              village: initialVillage || 'Cluster Village',
              quantityQtl: Number(initialQtyQtl || 15),
              moistureOrQualityNote: 'Added via demo form',
            },
          ]
        : [],
      bids: [],
      selectedBidId: null,
    };
    setLots((prev) => [newLot, ...prev]);
    addNotification({
      type: 'collective',
      title: `Demo Collective Lot ${newLot.id} Created`,
      message: `${fpoName} opened a ${targetQuantityQtl} qtl pooling lot (${variety}).`,
    });
    return newLot;
  };

  const addContributionToLot = (lotId, { farmerName, village, quantityQtl, note }) => {
    setLots((prev) =>
      prev.map((lot) => {
        if (lot.id !== lotId) return lot;
        const updatedContributions = [
          ...lot.contributions,
          {
            id: `c-${Date.now()}`,
            farmerName,
            village,
            quantityQtl: Number(quantityQtl),
            moistureOrQualityNote: note || 'Sorted sample stock',
          },
        ];
        return {
          ...lot,
          stageIndex: Math.max(lot.stageIndex, 1),
          contributions: updatedContributions,
        };
      })
    );
    addNotification({
      type: 'collective',
      title: `Contribution Added to ${lotId}`,
      message: `${farmerName} added ${quantityQtl} qtl (Demo simulation).`,
    });
  };

  const submitBidToLot = (lotId, { buyerId, buyerName, buyerStatus, pricePerQtl, pickupIncluded, notes }) => {
    const newBid = {
      id: `bid-${Date.now()}`,
      buyerId: buyerId || 'buyer-demo',
      buyerName,
      buyerStatus: buyerStatus || 'Demo Buyer',
      pricePerQtl: Number(pricePerQtl),
      pickupIncluded: Boolean(pickupIncluded),
      notes: notes || 'Standard demo bid terms',
      timestamp: '2026-12-09 Just now',
    };
    setLots((prev) =>
      prev.map((lot) => {
        if (lot.id !== lotId) return lot;
        return {
          ...lot,
          stageIndex: Math.max(lot.stageIndex, 2),
          bids: [newBid, ...lot.bids],
        };
      })
    );
    addNotification({
      type: 'bid',
      title: `New Demo Bid on ${lotId}`,
      message: `${buyerName} bid ₹${pricePerQtl}/qtl.`,
    });
  };

  const selectOfferForLot = (lotId, bidId) => {
    setLots((prev) =>
      prev.map((lot) => {
        if (lot.id !== lotId) return lot;
        return {
          ...lot,
          selectedBidId: bidId,
          stageIndex: Math.max(lot.stageIndex, 3),
        };
      })
    );
    addNotification({
      type: 'collective',
      title: `Offer Selected on ${lotId} (Demo)`,
      message: `FPO coordinator selected a winning demo bid for member review.`,
    });
  };

  const advanceOrderStep = (orderId) => {
    const steps = orderService.getOrderSteps();
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id !== orderId) return ord;
        const nextIdx = Math.min(steps.length - 1, ord.currentStepIndex + 1);
        if (nextIdx === ord.currentStepIndex) return ord;
        return {
          ...ord,
          currentStepIndex: nextIdx,
          timeline: [
            ...ord.timeline,
            {
              step: steps[nextIdx],
              date: '2026-12-09 Demo',
              note: `Stage updated to "${steps[nextIdx]}" in prototype simulator.`,
            },
          ],
        };
      })
    );
    addNotification({
      type: 'order',
      title: `Demo Order ${orderId} Updated`,
      message: 'Order progressed to next milestone in demo tracker.',
    });
  };

  const createBuyerContactRequest = (req) => {
    setBuyerRequests((prev) => [{ id: `req-${Date.now()}`, date: '2026-12-09', ...req }, ...prev]);
    addNotification({
      type: 'bid',
      title: `Contact Request Sent (Demo)`,
      message: `Demo inquiry logged for ${req.buyerName} (${req.quantityQtl} qtl).`,
    });
  };

  return (
    <AppDataContext.Provider
      value={{
        lots,
        orders,
        notifications,
        buyerRequests,
        markAllNotificationsRead,
        createCollectiveLot,
        addContributionToLot,
        submitBidToLot,
        selectOfferForLot,
        advanceOrderStep,
        createBuyerContactRequest,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData must be used within AppDataProvider');
  return ctx;
}
