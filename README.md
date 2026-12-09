# MANDISETU

**Tagline:** *"Right Market. Fair Price. Stronger Farmers."*

AI-Powered Agricultural Market Intelligence & Collective Selling Platform (Frontend Prototype Phase).

---

## Key Capabilities Demonstrated in This Prototype

1. **Multilingual Accessibility (English, मराठी, हिंदी):** Instant language switching across navigation, forms, market tables, dashboards, and knowledge cards (`src/i18n/en.json`, `mr.json`, `hi.json`).
2. **Market Price Intelligence (`DEMO DATA`):** Filter 10 commodities across major APMCs by state, district, market, variety, grade, unit (`quintal`, `kg`, `tonne`), and date, plus 14-day sample price trend charts.
3. **Smart Market Comparison Engine:** Deterministic application-logic calculation of Gross Value, Freight Cost, Handling Cost, Mandi Fees, and Estimated Net Realization.
4. **Gemini-Ready Smart Selling Advisor:** Grounded contextual recommendations separating demo/verified data from AI suggestion previews.
5. **Krishi Mitra Voice Assistant:** Multilingual farmer query interface with simulated voice capture UI and browser speech synthesis support.
6. **Smart Collective Sauda:** FPO pooling workflow where farmers combine lots, buyers submit bids, FPO managers select offers, and member-wise payout splits are computed transparently.
7. **Buyer Discovery & Order Tracking:** Clear verification status labels (`Demo Buyer`, `Verification Pending`), 8-step order milestone tracker, and downloadable demo receipt.
8. **Role-Based Dashboards:** Demo role switcher for **Farmer**, **FPO Coordinator**, and **Buyer** workspaces, featuring the **Farmer Market Readiness Score** and **Smart Transport Cost Estimator**.

---

## Important Prototype & Transparency Notice

- **No Live Database or External APIs Yet:** All market prices, buyer profiles, bids, and transactions are clearly labelled **DEMO DATA** for frontend prototype demonstration.
- **Future Architecture Ready:** Modular service files (`src/services/*.js`) are structured for future integration with **Supabase PostgreSQL**, **Supabase Auth**, **Python Flask**, **Agmarknet / e-NAM feeds**, and **Gemini API**.

---

## Setup & Run Commands

```bash
cd mandisetu
npm install
npm run dev
```

For production build verification:

```bash
npm run build
npm run preview
```
