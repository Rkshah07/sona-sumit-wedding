/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║          SONA & SUMIT — WEDDING CONFIGURATION FILE               ║
 * ║                                                                  ║
 * ║  Edit the details below to update your entire wedding website!   ║
 * ║  No coding knowledge needed — just change text inside quotes "". ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

window.WEDDING_CONFIG = {
  // Couple & Monogram
  couple: {
    brideFirst: "Sona",
    brideFull: "Sona Gupta",
    brideParents: "Daughter of Basanti Devi & Om Prakash Gupta",

    groomFirst: "Sumit",
    groomFull: "Sumit Prakash",
    groomParents: "Son of Neelu Devi & Ashok Prakash",

    monogram: "S & S",
    hashtag: "#SonaKiSumit", // Update if you have a wedding hashtag
    shloka: "॥ श्री गणेशाय नमः ॥",
    openingBlessing: "शुभ विवाह",
  },

  // Primary Wedding Date & Location Summary
  weddingDate: {
    iso: "2027-01-19",
    countdownISO: "2027-01-19T19:00:00+05:30", // Target date/time for live countdown (IST)
    display: "19 January 2027",
    shortYear: "2027",
    monthName: "January",
    monthIndex: 0, // 0 = January
    year: 2027,
    cityLabel: "Dhanbad, Jharkhand",
    heroLocation: "19 January 2027 • Dhanbad",
  },

  // Invitation Letter Copy
  invitation: {
    heading: "Our invitation",
    greeting: "Dear family and friends,",
    body: "Come celebrate the beginning of our forever with us. We would be truly honoured to have your love and blessings as we take our seven steps together.",
    closing: "With love,",
    signedBy: "Both our families",
  },

  // Wedding Events (in chronological order)
  events: [
    {
      id: "haldi-home",
      dayOfMonth: 17,
      title: "Haldi & Mandapachhadan",
      titleHi: "हल्दी एवं मण्डपाच्छादन",
      shortTitle: "Haldi & Mandap",
      pillLabel: "17 Jan · Haldi & Mandapachhadan",
      dateLabel: "Sun 17 Jan",
      fullDateLabel: "Sunday, 17 January 2027",
      timeLabel: "11:00 am",
      startISO: "2027-01-17T11:00:00",
      endISO: "2027-01-17T14:30:00",
      venueName: "Etwari Nagar, Telipara",
      venueAddress: "Etwari Nagar, Telipara, Hirapur, Dhanbad, Jharkhand",
      venueNote: "Pre-wedding & home ceremonies held here",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Etwari+Nagar+Telipara+Hirapur+Dhanbad+Jharkhand",
      description: "Sacred mandap setup bathed in turmeric & marigolds",
      theme: "haldi", // Gold / marigold fan palette
      dressCode: "Sunshine Yellow & Ivory",
      swatchColors: ["#f7c948", "#f4a21e", "#fff4c9"],
    },
    {
      id: "mehendi-sangeet",
      dayOfMonth: 18,
      title: "Mehendi & Sangeet",
      titleHi: "मेहंदी एवं संगीत",
      shortTitle: "Mehendi & Sangeet",
      pillLabel: "18 Jan · Mehendi & Sangeet",
      dateLabel: "Mon 18 Jan",
      fullDateLabel: "Monday, 18 January 2027",
      timeLabel: "6:00 pm",
      startISO: "2027-01-18T18:00:00",
      endISO: "2027-01-18T23:00:00",
      venueName: "Etwari Nagar, Telipara",
      venueAddress: "Etwari Nagar, Telipara, Hirapur, Dhanbad, Jharkhand",
      venueNote: "Pre-wedding & home ceremonies held here",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Etwari+Nagar+Telipara+Hirapur+Dhanbad+Jharkhand",
      description: "Henna swirls, family performances, music & dancing",
      theme: "sangeet", // Emerald teal & royal lavender fan palette
      dressCode: "Emerald Green, Lilac & Jewel Tones",
      swatchColors: ["#2f8f83", "#7b5ea7", "#c9b3e8"],
    },
    {
      id: "haldi-morning",
      dayOfMonth: 19,
      title: "Haldi",
      titleHi: "हल्दी (सुबह)",
      shortTitle: "Haldi · 19 Jan",
      pillLabel: "19 Jan · Haldi (Morning)",
      dateLabel: "Tue 19 Jan · Morning",
      fullDateLabel: "Tuesday, 19 January 2027",
      timeLabel: "10:00 am",
      startISO: "2027-01-19T10:00:00",
      endISO: "2027-01-19T13:00:00",
      venueName: "Milano Hotel & Banquet",
      venueAddress: "Near Memco More, Hirak Road, Dhanbad, Jharkhand 826010",
      venuePhoto: "assets/milano-hotel.jpg",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Milano+Hotel+%26+Banquet+Near+Memco+More+Hirak+Road+Dhanbad+Jharkhand+826010",
      description: "A golden wedding-morning shower of turmeric & blooms",
      theme: "haldi", // Gold / marigold fan palette
      dressCode: "Marigold Yellow, Mustard & Gold",
      swatchColors: ["#f4b930", "#e69214", "#fef1b8"],
    },
    {
      id: "wedding",
      dayOfMonth: 19,
      title: "Wedding / Phera",
      titleHi: "शुभ विवाह / फेरे",
      shortTitle: "Wedding / Phera",
      pillLabel: "19 Jan · Wedding / Phera",
      dateLabel: "Tue 19 Jan · Evening",
      fullDateLabel: "Tuesday, 19 January 2027",
      timeLabel: "7:00 pm",
      startISO: "2027-01-19T19:00:00",
      endISO: "2027-01-20T01:00:00",
      venueName: "Milano Hotel & Banquet",
      venueAddress: "Near Memco More, Hirak Road, Dhanbad, Jharkhand 826010",
      venuePhoto: "assets/milano-hotel.jpg",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Milano+Hotel+%26+Banquet+Near+Memco+More+Hirak+Road+Dhanbad+Jharkhand+826010",
      description: "Sacred vows under the mandap followed by dinner",
      theme: "wedding", // Royal plum, blush rose & lavender fan palette
      dressCode: "Royal Pastels, Blush Rose & Gold",
      swatchColors: ["#8e3b72", "#d89bb8", "#e8d5f2"],
    },
  ],

  // Scrollable Photo Reel with Prev/Next Buttons (inside Little Moments)
  scrollPhotos: [
    {
      image: "assets/couple-proposal.jpg",
      caption: "A moment to remember",
      alt: "Sumit Prakash kneeling with a flower bouquet for Sona Gupta",
      fit: "contain",
    },
    {
      image: "assets/couple-studio.jpg",
      caption: "Forever yours",
      alt: "Sumit and Sona smiling together in a studio portrait",
      fit: "contain",
    },
    {
      image: "assets/sona-saree.jpg",
      caption: "Radiant in silk",
      alt: "Sona Gupta portrait in a pink and gold Banarasi silk saree",
      fit: "cover",
      objectPosition: "center 18%",
    },
  ],

  // Little Moments gallery cards (uses your real couple photos + curated bridal details)
  moments: [
    {
      image: "assets/couple-photo.jpg",
      caption: "Forever begins here",
      alt: "Sona Gupta and Sumit Prakash smiling together wearing floral garlands",
      objectPosition: "center 20%",
    },
    {
      image: "assets/couple-hands.jpg",
      caption: "A promise in every glance",
      alt: "Sona smiling as she takes Sumit's hand on the floral stage",
      objectPosition: "center 18%",
    },
    {
      image: "assets/couple-portrait.jpg",
      caption: "Side by side, always",
      alt: "Sumit Prakash and Sona Gupta standing arm in arm beneath hanging florals",
      objectPosition: "center 16%",
    },
    {
      image: "assets/moment-mehendi.jpg",
      caption: "The first lines of mehendi",
      alt: "Bridal henna mehendi hands in pastel lavender light",
      objectPosition: "center center",
    },
    {
      image: "assets/moment-bangles.jpg",
      caption: "Bridal bangles & blooms",
      alt: "Indian bridal bangles, jhumkas and maang tikka on lilac silk",
      objectPosition: "center center",
    },
    {
      image: "assets/moment-dupatta.jpg",
      caption: "Tied together",
      alt: "Lavender organza dupatta tied in a sacred gathbandhan knot",
      objectPosition: "center center",
    },
  ],

  // Primary Venue Section Copy
  venueSection: {
    headingPrefix: "Meet us in",
    headingAccent: "Dhanbad",
    illustration: "assets/venue-illustration.jpg",
    note: "Join us with your family and blessings at Milano Hotel & Banquet for Haldi & Wedding, and at Etwari Nagar, Telipara, Hirapur for all other celebrations.",
  },

  // Family Contact / Inquiry Card (Bride's Younger Brother)
  inquiryContact: {
    heading: "For any inquiry",
    role: "Bride's Younger Brother",
    name: "Babulal Gupta",
    phoneDisplay: "+91 878 947 6039",
    phoneRaw: "+918789476039",
    whatsappRaw: "918789476039",
    whatsappText: "Hi! I have a quick inquiry regarding Sona & Sumit's wedding.",
    photo: "assets/brother-contact.jpg",
    photoPosition: "44% 12%", // Frames face cleanly inside the portrait ring
    note: "Feel free to call or WhatsApp for directions, stay, or schedule details.",
  },

  // RSVP Configuration
  rsvp: {
    deadlineText: "Kindly reply by 5 January 2027",
    defaultGuests: 2,
    maxGuests: 10,
    /**
     * Mode priority:
     *   1. googleSheetUrl — Paste your Google Apps Script Web App URL (ending in /exec).
     *      See google-sheets-script.js for the 2-minute setup instructions!
     *   2. formEndpoint   — Or paste a Formspree endpoint (e.g., "https://formspree.io/f/xxxxxxx")
     *   3. whatsappNumber — Or add your WhatsApp number with country code (e.g., "919876543210")
     *   If all three are blank, the form runs in interactive preview mode.
     */
    googleSheetUrl: "https://script.google.com/macros/s/AKfycby_pxuoqFIPP1JJxvU5R_bcLSp3QDDQzjE5xGfswoDn_7X5LFfLVBosX8dm-gJOwPN3LQ/exec",
    formEndpoint: "",
    whatsappNumber: "",
  },

  // Background Music (Madhaniyan)
  music: {
    title: "Madhaniyan",
    /**
     * Place your MP3 file at:  assets/madhaniyan.mp3
     * (or paste a direct HTTPS .mp3 URL below).
     * If the file isn't added yet, the site gently falls back to a built-in
     * soft Indian instrumental melody so the music button always works.
     */
    src: "assets/madhaniyan.mp3",
    volume: 0.65,
  },

  // Footer
  footer: {
    message: "See you at the celebrations",
    backLabel: "Back to the beginning",
  },
};
