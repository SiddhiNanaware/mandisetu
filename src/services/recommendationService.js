// Smart Selling Recommendation Service (Prototype: Deterministic Context + AI Preview)
// Future Integration: Python Flask backend passes verified/demo Supabase market calculations
// as grounded context to Gemini API. Gemini never invents prices or performs core math.

import { COMMODITIES } from '../data/commodities';
import { MARKET_PRICES, MARKETS } from '../data/markets';
import { calculateNetRealization } from '../utils/calculations';
import { formatINR } from '../utils/formatters';

export const recommendationService = {
  /**
   * Generates a grounded contextual advisory response using deterministic calculations
   * over the sample dataset. Clearly separates sample data facts from advisory suggestions.
   */
  generateContextualAdvice({ query, commodityId = 'onion', quantityQtl = 20, pickupHubId = 'pune-rural', language = 'en' }) {
    const detectedCommodity = detectCommodityFromQuery(query) || commodityId;
    const detectedQty = detectQuantityFromQuery(query) || quantityQtl;
    const commodity = COMMODITIES.find((c) => c.id === detectedCommodity) || COMMODITIES[0];

    const matchingPrices = MARKET_PRICES.filter((p) => p.commodityId === commodity.id);
    const comparisons = matchingPrices
      .map((priceRow) => {
        const calc = calculateNetRealization({
          commodityId: commodity.id,
          marketId: priceRow.marketId,
          modalPricePerQtl: priceRow.modalPrice,
          quantityQtl: detectedQty,
          grade: priceRow.grade,
          pickupHubId,
        });
        return {
          ...calc,
          date: priceRow.date,
          source: priceRow.source,
          dataStatus: priceRow.dataStatus,
          variety: priceRow.variety,
          arrivalTonnes: priceRow.arrivalTonnes,
        };
      })
      .sort((a, b) => b.netRealization - a.netRealization);

    const topOption = comparisons[0];
    const secondOption = comparisons[1];
    const localOption = comparisons.find((c) => c.distanceKm <= 100) || comparisons[comparisons.length - 1];
    const shouldSuggestCollective = detectedQty < 50;

    const missingInfo = [
      'Exact harvest moisture % and sorting grade at your farm',
      'Confirmed vehicle freight quote from your village road',
      'Whether immediate same-day cash settlement is required',
    ];

    const spread = topOption && localOption ? topOption.netRealization - localOption.netRealization : 0;

    return {
      id: `adv-${Date.now()}`,
      query,
      commodity,
      quantityQtl: detectedQty,
      comparisons,
      topOption,
      secondOption,
      localOption,
      spread,
      shouldSuggestCollective,
      missingInfo,
      dataDate: topOption?.date || '2026-12-09',
      dataSource: topOption?.source || 'Demo Agmarknet Snapshot',
      summaryText: buildLocalizedSummary({
        language,
        commodity,
        detectedQty,
        topOption,
        localOption,
        spread,
        shouldSuggestCollective,
      }),
    };
  },
};

function detectCommodityFromQuery(query = '') {
  const q = query.toLowerCase();
  if (q.includes('onion') || q.includes('कांद') || q.includes('प्याज')) return 'onion';
  if (q.includes('tomato') || q.includes('टोमॅट') || q.includes('टमाटर')) return 'tomato';
  if (q.includes('potato') || q.includes('बटाट') || q.includes('आलू')) return 'potato';
  if (q.includes('soybean') || q.includes('सोयाबीन')) return 'soybean';
  if (q.includes('wheat') || q.includes('गहू') || q.includes('गेहूं')) return 'wheat';
  if (q.includes('rice') || q.includes('तांद') || q.includes('चावल')) return 'rice';
  if (q.includes('cotton') || q.includes('कापूस') || q.includes('कपास')) return 'cotton';
  if (q.includes('maize') || q.includes('मका') || q.includes('मक्का')) return 'maize';
  if (q.includes('grape') || q.includes('द्राक्ष') || q.includes('अंगूर')) return 'grapes';
  if (q.includes('pomegranate') || q.includes('डाळिंब') || q.includes('अनार')) return 'pomegranate';
  return null;
}

function detectQuantityFromQuery(query = '') {
  const match = query.match(/(\d+(?:\.\d+)?)\s*(quintal|qtl|क्विंटल|tonne|ton|टन)?/i);
  if (!match) return null;
  const val = parseFloat(match[1]);
  const unit = (match[2] || '').toLowerCase();
  if (unit.includes('ton') || unit.includes('टन')) return val * 10;
  return val;
}

function buildLocalizedSummary({ language, commodity, detectedQty, topOption, localOption, spread, shouldSuggestCollective }) {
  if (!topOption) {
    return 'No matching demo market price rows found for this selection.';
  }

  if (language === 'mr') {
    return `डेमो बाजार नोंदीनुसार (${topOption.date}), ${detectedQty} क्विंटल ${commodity.name.mr} साठी ${topOption.marketName} मध्ये अंदाजे निव्वळ उत्पन्न ${formatINR(topOption.netRealization)} (खर्च वजा करून) दिसत आहे. जवळच्या ${localOption?.marketName || 'स्थानिक बाजारा'} पेक्षा हा फरक अंदाजे ${formatINR(spread)} आहे. ${shouldSuggestCollective ? 'तुमचा माल ५० क्विंटलपेक्षा कमी असल्याने FPO सामूहिक सौदा (Collective Sauda) मधून वाहतूक खर्च वाचवणे फायदेशीर ठरू शकते.' : 'मोठ्या प्रमाणामुळे थेट खरेदीदाराशी सौदा करणे योग्य ठरू शकते.'} (ही डेमो माहिती आहे, अंतिम निर्णय स्थानिक वाहतूक व पिकाच्या दर्जानुसार घ्यावा.)`;
  }

  if (language === 'hi') {
    return `डेमो मंडी रिकॉर्ड (${topOption.date}) के अनुसार, ${detectedQty} क्विंटल ${commodity.name.hi} के लिए ${topOption.marketName} में अनुमानित शुद्ध आय ${formatINR(topOption.netRealization)} (भाड़ा और खर्च घटाने के बाद) बन रही है। नजदीकी ${localOption?.marketName || 'स्थानीय मंडी'} की तुलना में यह अंतर लगभग ${formatINR(spread)} है। ${shouldSuggestCollective ? 'आपकी मात्रा 50 क्विंटल से कम है, इसलिए FPO के साथ सामूहिक सौदा (Collective Sauda) करने से परिवहन लागत कम हो सकती है।' : 'बड़ी मात्रा होने के कारण सीधे खरीदार से बोली लेना लाभकारी हो सकता है।'} (यह डेमो डेटा आधारित सुझाव है, वास्तविक बिक्री से पहले मंडी भाव और भाड़ा जांचें।)`;
  }

  return `Based on current DEMO DATA (${topOption.date}), for ${detectedQty} quintals of ${commodity.name.en}, ${topOption.marketName} shows the highest estimated net realization at ${formatINR(topOption.netRealization)} (${formatINR(topOption.netPerQtl)}/qtl after estimated freight & mandi deductions). Compared with ${localOption?.marketName || 'the nearest market'}, that is an estimated difference of ${formatINR(spread)}. ${shouldSuggestCollective ? 'Because your lot is under 50 quintals, pooling into an FPO Collective Sauda lot may lower per-quintal transport cost and improve buyer bargaining power.' : 'With bulk volume, direct collective or verified buyer bidding is feasible.'} Note: AI recommendations are decision-support suggestions, not price guarantees.`;
}
