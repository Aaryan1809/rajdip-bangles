/* ==========================================================================
   RAJDIP BANGLES — SITE CONFIG
   --------------------------------------------------------------------------
   This is the ONE file to edit for shop details. Phone, address, hours,
   rates, reviews and the savings scheme are all read from here and shown
   everywhere on the site automatically.
   ========================================================================== */

window.SITE = {
  brand: {
    name: "Rajdip Bangles",
    name_gu: "રાજદીપ બેંગલ્સ",
    tagline: "Precision with Speed",
    tagline_gu: "ચોકસાઈ, ઝડપ સાથે",
    monogram: "RB",
    founded: 2000,
    founder: "Mihir Soni",
  },

  contact: {
    phoneDisplay: "+91 98240 88931",
    phone: "+919824088931",          // used for "Call" buttons
    whatsapp: "919824088931",        // country code + number, no "+" or spaces
    email: "",                       // leave empty to hide
    address: "F-4, Jani Seri, Ghadiyali Pole, Mandvi, Vadodara, Gujarat",
    address_gu: "F-4, જાની શેરી, ઘડિયાળી પોળ, માંડવી, વડોદરા, ગુજરાત",
    mapLink: "https://maps.app.goo.gl/PTFV8SzdrXAH3S9dA",
    mapEmbed: "https://www.google.com/maps?q=Ghadiyali+Pole,+Mandvi,+Vadodara,+Gujarat&output=embed",
    instagram: "https://www.instagram.com/aaryansilver23",
    instagramHandle: "@aaryansilver23",
    facebook: "",
    youtube: "",
  },

  /* Opening hours, 24h clock. 0 = Sunday … 6 = Saturday. null = closed. */
  hours: {
    0: [9, 21],   // Sunday
    1: [10, 20],  // Monday (shorter day)
    2: [9, 21],
    3: [9, 21],
    4: [9, 21],
    5: [9, 21],
    6: [9, 21],
  },

  /* ---------------------------------------------------------------------
     GOLD & SILVER RATES
     mode "auto"   → estimated from the international spot price (updates daily)
     mode "manual" → shows exactly the numbers you type in `manual` below
     The India factors convert the international price to the local market
     price (import duty + premium). They were calibrated on 18 Nov 2026
     (24K Vadodara ≈ ₹13,331/g). If the site drifts from your board rate,
     nudge these numbers up or down a little.
     --------------------------------------------------------------------- */
  rates: {
    mode: "auto",
    indiaFactorGold: 1.176,
    indiaFactorSilver: 1.75,
    refreshMinutes: 30,
    manual: {            // ₹ per gram — used in manual mode, and as a fallback if the internet feed fails
      gold24: 13331,
      gold22: 12220,
      gold18: 9999,
      silver: 244,
      date: "2026-11-18",
    },
  },

  /* Gold savings scheme — example terms. Change to your real terms. */
  scheme: {
    months: 11,              // customer pays this many monthly instalments
    bonusInstalments: 1,     // shop adds this many instalments as a bonus
    minMonthly: 1000,
    maxMonthly: 50000,
    defaultMonthly: 5000,
  },

  /* Reviews — replace these SAMPLE texts with real reviews from Google.
     Set `sample: false` once a review is real (removes the "sample" tag). */
  googleRating: null,        // e.g. 4.8  (null hides the rating badge)
  googleReviewsLink: "https://maps.app.goo.gl/PTFV8SzdrXAH3S9dA",
  reviews: [
    {
      sample: true,
      name: "Customer name",
      place: "Vadodara",
      text: "Ordered a pair of CNC-cut bangles for my daughter's wedding. The finish was flawless and they were ready faster than promised.",
      text_gu: "દીકરીના લગ્ન માટે CNC કટ બંગડીની જોડી બનાવડાવી. ફિનિશિંગ એકદમ સરસ અને સમય કરતાં પહેલાં તૈયાર થઈ ગઈ.",
    },
    {
      sample: true,
      name: "Retailer name",
      place: "Anand",
      text: "We have sourced bangles wholesale from Rajdip for years. Consistent weight, sharp designs and quick turnaround every single time.",
      text_gu: "અમે વર્ષોથી રાજદીપ પાસેથી હોલસેલમાં બંગડી લઈએ છીએ. દર વખતે ચોક્કસ વજન, સુંદર ડિઝાઇન અને ઝડપી ડિલિવરી.",
    },
    {
      sample: true,
      name: "Customer name",
      place: "Vadodara",
      text: "Exchanged my old gold and got a new design made to order. Transparent rates and very honest people.",
      text_gu: "જૂનું સોનું બદલીને નવી ડિઝાઇન ઓર્ડરથી બનાવડાવી. પારદર્શક ભાવ અને ખૂબ પ્રામાણિક લોકો.",
    },
  ],
};
