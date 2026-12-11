/*
 * सारी विवाह-जानकारी यहीं है — नाम, तिथि, स्थान, कार्यक्रम, संपर्क, गीत, फ़ोटो।
 * All wedding information lives in this one object. Edit here; the page reads everything from it.
 */
window.WEDDING = {
  couple: {
    groomShort: "Nitish",
    brideShort: "Kalpana",
    groomShortHi: "नितीश",
    brideShortHi: "कल्पना"
  },

  groom: {
    name: "Nitish Chaudhary",
    hindiName: "नितीश चौधरी",
    relation: "सुपुत्र",
    father: "श्री देवतानन्द चौधरी",
    mother: "श्रीमती पुनीता चौधरी",
    address: "A-780/9 Jaitpur Extn Part-2, Badarpur, New Delhi - 110044",
    addressLines: ["A-780/9, Jaitpur Extn Part-2,", "Badarpur, New Delhi - 110044"]
  },

  bride: {
    name: "Kalpana Pathak",
    hindiName: "कल्पना पाठक",
    relation: "सुपुत्री",
    father: "श्री अजय पाठक",
    mother: "श्रीमती सुनन्या पाठक",
    address: "A-56 Gali No-3, Jaitpur Extn, Near Gurudwara, Badarpur, New Delhi - 110044",
    addressLines: ["A-56, Gali No. 3,", "Jaitpur Extension, Near Gurudwara,", "Badarpur, New Delhi - 110044"]
  },

  wedding: {
    date: "2027-02-15",
    // Countdown target. No ceremony time has been announced, so it counts to the start of the day (IST).
    // When the muhurat is known, change only the time part, e.g. "2027-02-15T19:30:00+05:30".
    startsAt: "2027-02-15T00:00:00+05:30",
    day: "सोमवार",
    dateHi: "15 फरवरी 2027",
    dateFullHi: "सोमवार, 15 फरवरी 2027",
    dateShort: "15 • 02 • 2027",
    venue: "Ojas Garden",
    address: "I-85/11, Friday Market Road, Hari Nagar-Badarpur, Delhi-110044",
    addressLines: ["I-85/11, Friday Market Road,", "Hari Nagar-Badarpur,", "Delhi - 110044"]
  },

  // Ceremony cards. Set `time` (e.g. "सायं 7:00 बजे") once confirmed; null shows "शीघ्र सूचित किया जाएगा".
  // `icon` is one of: peacock, lotus, kalash, fish, paan, sun, moon, diya.
  events: [
    { title: "बारात स्वागत", description: "वर पक्ष एवं बारातियों का पारम्परिक स्वागत", time: null, icon: "peacock" },
    { title: "वरमाला", description: "वर-वधू द्वारा एक-दूसरे को जयमाला पहनाने की मंगल रस्म", time: null, icon: "lotus" },
    { title: "शुभ विवाह", description: "अग्नि को साक्षी मानकर पवित्र विवाह संस्कार", time: null, icon: "kalash" },
    { title: "आशीर्वाद समारोह", description: "नवदम्पति को बड़ों एवं प्रियजनों का आशीर्वाद", time: null, icon: "fish" }
  ],

  // Add a name to any contact (e.g. name: "श्री देवतानन्द चौधरी") and it shows on the card.
  contacts: [
    { name: "", phone: "8587929002" },
    { name: "", phone: "9205433471" },
    { name: "", phone: "9910528624" },
    { name: "", phone: "6369617875" }
  ],

  music: {
    // The song starts when the card is opened ("संगीत के साथ खोलें"), plays in the background while
    // guests scroll, loops, and stops only when the round music button is pressed.
    src: "assets/audio/mithila-wedding-song.mp3",
    startAt: 50,                                   // seconds: skip the intro; looping also restarts here
    songTitle: "मंगलमय दिन आजु हे · कुमकुम मिश्रा"    // shown in the phone's lock-screen controls
  },

  invitationCard: {
    src: "assets/images/invitation-card.jpg",
    alt: "नितीश चौधरी एवं कल्पना पाठक का विवाह निमंत्रण पत्र"
  },

  // Description saved with the "कैलेंडर में जोड़ें" entry.
  calendar: {
    details: "नितीश एवं कल्पना के शुभ विवाह समारोह में आपका सादर आमंत्रण है।\nसोमवार, 15 फरवरी 2027\nOjas Garden, Badarpur, New Delhi"
  },

  text: {
    timePending: "समय शीघ्र सूचित किया जाएगा",
    countdownToday: "आज शुभ विवाह का मंगल दिवस है! 🪔",
    countdownDone: "शुभ विवाह सम्पन्न हुआ — आपके स्नेह और आशीर्वाद के लिए हृदय से आभार।"
  },

  // Language switch (मैथिली / English). Only what differs from the Hindi above is listed;
  // anything missing falls back to Hindi. Please have the English spellings of the parents' names checked.
  translations: {
    mai: {
      wedding: { dateFullHi: "सोम दिन, 15 फरवरी 2027" },
      events: [
        { title: "बरियातीक स्वागत", description: "वर पक्ष आ बरियातीक पारम्परिक स्वागत" },
        { title: "वरमाला", description: "वर-कनियाँ द्वारा एक-दोसराकेँ जयमाला पहिरएबाक मंगल रस्म" },
        { title: "शुभ विवाह", description: "अग्निकेँ साक्षी मानि पवित्र विवाह संस्कार" },
        { title: "आशीर्वाद समारोह", description: "नवदम्पतिकेँ बड़-बुजुर्ग आ प्रियजनक आशीर्वाद" }
      ],
      text: {
        timePending: "समय शीघ्र सूचित कएल जाएत",
        countdownToday: "आइ शुभ विवाहक मंगल दिन अछि! 🪔",
        countdownDone: "शुभ विवाह सम्पन्न भेल — अहाँक स्नेह आ आशीर्वाद लेल हृदयसँ आभार।"
      }
    },
    en: {
      couple: { groomShortHi: "Nitish", brideShortHi: "Kalpana" },
      groom: { hindiName: "Nitish Chaudhary", relation: "Son of", father: "Shri Devtanand Chaudhary", mother: "Smt. Punita Chaudhary" },
      bride: { hindiName: "Kalpana Pathak", relation: "Daughter of", father: "Shri Ajay Pathak", mother: "Smt. Sunanya Pathak" },
      wedding: { dateHi: "15 February 2027", dateFullHi: "Monday, 15 February 2027" },
      events: [
        { title: "Baraat Swagat", description: "Traditional welcome of the groom's family and baraat" },
        { title: "Varmala", description: "The bride and groom exchange garlands" },
        { title: "Shubh Vivah", description: "The sacred wedding rites, with the holy fire as witness" },
        { title: "Ashirwad Samaroh", description: "Elders and loved ones bless the newly-weds" }
      ],
      music: { songTitle: "Mangalmay Din Aaju He · Kumkum Mishra" },
      invitationCard: { alt: "Wedding invitation card of Nitish Chaudhary and Kalpana Pathak" },
      text: {
        timePending: "Timing to be announced",
        countdownToday: "Today is the wedding day! 🪔",
        countdownDone: "The wedding has been solemnised — thank you for your love and blessings."
      }
    }
  }
};
