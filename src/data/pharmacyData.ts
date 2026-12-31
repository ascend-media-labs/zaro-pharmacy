export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  kicker: string;
  headline: string;
  description: string;
  imagePosition?: string;
}

export interface AdvisoryItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  details: string[];
  icon: 'pill' | 'clipboard' | 'heart' | 'info' | 'book' | 'headphones';
  reminder: string;
}

export interface SpeakingTopic {
  id: string;
  number: string;
  title: string;
  summary: string;
  keyPoints: string[];
  icon: 'shield' | 'check' | 'alert' | 'sun' | 'activity' | 'users';
}

export type ArticleCategory =
  | 'All'
  | 'Health & Wellness'
  | 'Medicine Awareness'
  | 'Nutrition & Healthy Living'
  | 'Preventive Healthcare'
  | 'Seasonal Health Tips'
  | 'Pharmacy Education';

export interface ArticleItem {
  id: string;
  title: string;
  category: Exclude<ArticleCategory, 'All'>;
  readTime: string;
  excerpt: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  paragraphs: string[];
  takeaways: string[];
}

export type ProductFilter = 'All' | 'Prescription-Only' | 'OTC & Wellness';

export type ProductIconKey =
  | 'fileMedical'
  | 'tablets'
  | 'sparkles'
  | 'droplet'
  | 'baby'
  | 'firstAid'
  | 'stethoscope'
  | 'leaf'
  | 'syringe'
  | 'heartHand';

export interface ProductCategoryItem {
  id: string;
  title: string;
  classification: 'Prescription-Only' | 'OTC & Wellness';
  summary: string;
  scopeNote: string;
  guidancePoints: string[];
  icon: ProductIconKey;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  icon: 'tag' | 'shieldCheck' | 'bookOpen' | 'handshake' | 'mapPin' | 'phone' | 'truck';
}

export interface LegalDocument {
  id: 'privacy' | 'terms';
  title: string;
  updated: string;
  sections: { heading: string; body: string }[];
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'zaro-storefront',
    image: '/src/assets/images/hero_zaro_storefront.webp',
    alt: 'Zaro Pharmcy retail generic pharmacy storefront in Andhra Pradesh',
    kicker: 'Retail Generic Pharmacy Chain · Andhra Pradesh',
    headline: 'Quality medicines. Honest prices. Close to home.',
    description:
      'Zaro Pharmcy is a retail generic pharmacy chain serving families across Andhra Pradesh. Visit a store, or order by phone or WhatsApp and get home delivery anywhere in Andhra Pradesh.',
    imagePosition: 'center 8%',
  },
  {
    id: 'modern-pharmacy',
    image: '/src/assets/images/hero_pharmacy_interior_1798605637460.webp',
    alt: 'Bright modern Zaro Pharmcy interior with organized healthcare shelves and customer service counter',
    kicker: 'Retail Generic Pharmacy Chain · Andhra Pradesh',
    headline: 'Quality medicines. Honest prices. Close to home.',
    description:
      'Zaro Pharmcy is a retail generic pharmacy chain serving families across Andhra Pradesh. Visit a store, or order by phone or WhatsApp and get home delivery anywhere in Andhra Pradesh.',
    imagePosition: 'center 8%',
  },
  {
    id: 'pharmacist-support',
    image: '/src/assets/images/hero_pharmacist_consultation_1798605637661.webp',
    alt: 'Professional pharmacist having an attentive conversation with a customer across a clean pharmacy counter',
    kicker: 'Customer-Focused Guidance · Six Neighbourhood Stores',
    headline: 'Quality medicines. Honest prices. Close to home.',
    description:
      'Clear prices, a clean and organised store, and friendly staff who take time to explain your medicines in simple language.',
    imagePosition: 'center 25%',
  },
  {
    id: 'wellness-essentials',
    image: '/src/assets/images/hero_wellness_essentials_1798605637187.webp',
    alt: 'Neatly organized white and soft-blue pharmacy shelves displaying wellness essentials and daily healthcare supplies',
    kicker: 'Healthcare & Wellness Essentials',
    headline: 'Everyday Care, Organized.',
    description:
      'Essential wellness categories, medicine safety tips and customer support.',
    imagePosition: 'center center',
  },
];

export const ABOUT_IMAGE = {
  src: '/src/assets/images/about_pharmacy_team_1798605637780.webp',
  alt: 'Pharmacist speaking attentively with a visitor inside a bright consultation room',
};

export const SPEAKING_IMAGE = {
  src: '/src/assets/images/speaking_health_awareness_1798605637580.webp',
  alt: 'Healthcare educator presenting a community health awareness session in a bright modern room',
};

export const ABOUT_PILLARS = [
  {
    title: 'Who We Are',
    body: 'Zaro Pharmcy is a community-oriented healthcare destination focused on clear communication, approachable service, and organized access to everyday pharmacy categories.',
  },
  {
    title: 'Our Mission',
    body: 'To support individuals and families with dependable pharmacy service, accurate general health education, and attentive assistance for everyday wellness questions.',
  },
  {
    title: 'Our Vision',
    body: 'To serve as a calm, modern, and trusted health partner where customers feel respected, informed, and supported in every interaction.',
  },
  {
    title: 'Our Commitment to Healthcare',
    body: 'We prioritize responsible medicine awareness, clear labeling understanding, and directing customers toward qualified medical professionals whenever clinical evaluation is needed.',
  },
];

export const ADVISORY_ITEMS: AdvisoryItem[] = [
  {
    id: 'medication-guidance',
    number: '01',
    title: 'Medication Guidance',
    summary:
      'General educational information to help you understand product labels, storage habits, and common questions to ask a licensed healthcare professional.',
    details: [
      'Always read the active ingredient list, dosing instructions, and caution statements printed on the original packaging before using any product.',
      'Keep an up-to-date list of all medicines and supplements you take so your physician or dispensing pharmacist can check for potential overlap.',
      'Store products away from direct heat, humidity, and children unless packaging specifies refrigeration or special handling.',
    ],
    icon: 'pill',
    reminder:
      'General educational guidance only. Speak with a qualified doctor or licensed pharmacist for advice specific to your health.',
  },
  {
    id: 'prescription-assistance',
    number: '02',
    title: 'Prescription Assistance',
    summary:
      'Straightforward help navigating prescription-only requirements, refill preparation, and what documents to bring when visiting in person.',
    details: [
      'Prescription-only medicines require a valid prescription from an authorized medical practitioner and cannot be purchased online through this website.',
      'Check expiry dates and remaining refill notes on your documentation before planning an in-person pharmacy visit.',
      'Ask the dispensing pharmacist to review timing, food considerations, and expected follow-up steps during pickup.',
    ],
    icon: 'clipboard',
    reminder:
      'Prescription medicines are supplied strictly in accordance with valid medical authorization and local pharmacy regulations.',
  },
  {
    id: 'general-wellness',
    number: '03',
    title: 'General Wellness Guidance',
    summary:
      'Everyday lifestyle foundations covering hydration, balanced routines, rest, and knowing when professional medical evaluation is appropriate.',
    details: [
      'Consistent daily habits—balanced nutrition, adequate sleep, regular physical activity, and hydration—form the basis of everyday wellbeing.',
      'Supplements and wellness products are intended to complement, not replace, a varied diet or prescribed medical care.',
      'Seek prompt clinical attention for persistent, worsening, or unusual symptoms rather than self-managing indefinitely.',
    ],
    icon: 'heart',
    reminder:
      'Wellness information provided here is educational and does not diagnose, treat, or prevent medical conditions.',
  },
  {
    id: 'product-information',
    number: '04',
    title: 'Product Information',
    summary:
      'Clear explanations of over-the-counter categories, personal care essentials, and basic home health devices to support informed browsing.',
    details: [
      'Compare products by active ingredients and intended use rather than packaging style alone.',
      'Verify age suitability and sensitivity notes for children, older adults, or individuals managing ongoing conditions.',
      'Read device user manuals carefully and check calibration or battery status before relying on home measurements.',
    ],
    icon: 'info',
    reminder:
      'Product category information does not indicate stock availability, pricing, or personal suitability.',
  },
  {
    id: 'medicine-usage',
    number: '05',
    title: 'Medicine Usage Info',
    summary:
      'Practical safety habits for measuring liquid doses, maintaining consistent schedules, and responsibly disposing of unused items.',
    details: [
      'Use calibrated dosing syringes or cups supplied with liquid products instead of household spoons.',
      'Do not share prescription medicines with others, even if symptoms appear similar.',
      'Discard expired or damaged medicines responsibly through appropriate local pharmacy or municipal disposal channels.',
    ],
    icon: 'book',
    reminder:
      'Never alter or stop a prescribed regimen without consulting your prescribing clinician.',
  },
  {
    id: 'pharmacy-support',
    number: '06',
    title: 'Pharmacy Support',
    summary:
      'Responsive customer assistance for general inquiries about store hours, product categories, and finding the right educational resources.',
    details: [
      'Reach out using our inquiry form for general questions about Zaro Pharmcy categories and awareness topics.',
      'Prepare a brief list of non-urgent questions ahead of your visit to make the most of your conversation at the counter.',
      'For urgent medical emergencies, contact your local emergency services or nearest hospital immediately.',
    ],
    icon: 'headphones',
    reminder:
      'Do not submit sensitive personal medical records through static web contact forms.',
  },
];

export const SPEAKING_TOPICS: SpeakingTopic[] = [
  {
    id: 'health-awareness',
    number: '01',
    title: 'Health Awareness',
    summary:
      'Building everyday health literacy so families understand basic preventive habits and know when to consult healthcare professionals.',
    keyPoints: [
      'Recognizing reliable, evidence-informed health education sources.',
      'Preparing clear questions before routine medical or pharmacy visits.',
      'Understanding the complementary role of pharmacists alongside physicians.',
    ],
    icon: 'shield',
  },
  {
    id: 'responsible-use',
    number: '02',
    title: 'Responsible Medicine Use',
    summary:
      'Practical reminders on following prescribed directions, completing advised courses, and avoiding unnecessary self-medication.',
    keyPoints: [
      'Checking active ingredients to prevent unintended duplication across OTC items.',
      'Understanding why antibiotics require a valid prescription and proper completion.',
      'Consulting a qualified professional before combining supplements with regular medicines.',
    ],
    icon: 'check',
  },
  {
    id: 'safety-awareness',
    number: '03',
    title: 'Medication Safety',
    summary:
      'Simple home organization practices that reduce dosing errors, accidental exposure, and improper storage.',
    keyPoints: [
      'Keeping all medicines in original labeled containers out of reach of children.',
      'Reviewing expiration dates periodically and separating discarded items safely.',
      'Using appropriate measuring devices rather than kitchen utensils.',
    ],
    icon: 'alert',
  },
  {
    id: 'healthy-lifestyle',
    number: '04',
    title: 'Healthy Lifestyle',
    summary:
      'Accessible educational themes around nutrition balance, sleep hygiene, daily movement, and practical stress care.',
    keyPoints: [
      'Sustaining small, realistic daily habits rather than extreme short-term regimens.',
      'Supporting regular hydration and balanced meals throughout busy schedules.',
      'Recognizing how rest and steady routines contribute to daily energy.',
    ],
    icon: 'sun',
  },
  {
    id: 'preventive-care',
    number: '05',
    title: 'Preventive Healthcare',
    summary:
      'Encouraging regular check-ups, basic hygiene practices, and informed seasonal preparation throughout the year.',
    keyPoints: [
      'Scheduling routine health screenings as recommended by a qualified physician.',
      'Practicing consistent hand hygiene and basic home first-aid readiness.',
      'Keeping essential home monitoring tools clean and in working order.',
    ],
    icon: 'activity',
  },
  {
    id: 'community-education',
    number: '06',
    title: 'Community Health Education',
    summary:
      'Sharing plain-language healthcare awareness topics tailored for everyday households, caregivers, and local audiences.',
    keyPoints: [
      'Explaining common healthcare terms clearly without confusing jargon.',
      'Supporting caregivers who assist older adults with daily wellness routines.',
      'Promoting respectful, open conversations about general wellbeing.',
    ],
    icon: 'users',
  },
];

export const ARTICLE_CATEGORIES: ArticleCategory[] = [
  'All',
  'Health & Wellness',
  'Medicine Awareness',
  'Nutrition & Healthy Living',
  'Preventive Healthcare',
  'Seasonal Health Tips',
  'Pharmacy Education',
];

export const EDITORIAL_ARTICLES: ArticleItem[] = [
  {
    id: 'everyday-preventive-habits',
    title: 'Building a Practical Home Healthcare Routine',
    category: 'Preventive Healthcare',
    readTime: '4 min read',
    featured: true,
    image: '/src/assets/images/editorial_preventive_care_1798605636594.webp',
    imageAlt:
      'Glass water carafe, amber vitamin bottle, folded bandage, digital thermometer, and herbal tea on white and pale blue linen',
    excerpt:
      'A well-organized home cabinet, reliable temperature tools, and steady daily hydration help households stay prepared without unnecessary clutter.',
    paragraphs: [
      'Everyday health preparation works best when it is simple and consistent. Setting aside one cool, dry drawer or cabinet—well out of the reach of children—helps keep essential items easy to locate and away from bathroom humidity.',
      'Review your home first-aid and basic wellness items once or twice a year. Check expiration dates on bandages, antiseptic wipes, and over-the-counter items, and replace batteries in digital thermometers so they are ready when needed.',
      'Just as important as keeping supplies organized is knowing your limits at home. Simple tools support observation and minor care, while ongoing, severe, or unfamiliar symptoms should always be evaluated by a qualified healthcare professional.',
    ],
    takeaways: [
      'Store healthcare items in a cool, dry place rather than steamy bathrooms.',
      'Keep original boxes and printed leaflets together for reference.',
      'Inspect expiration dates and home device batteries regularly.',
    ],
  },
  {
    id: 'reading-otc-labels',
    title: 'How to Read Over-the-Counter Labels with Confidence',
    category: 'Medicine Awareness',
    readTime: '3 min read',
    excerpt:
      'Understanding active ingredients, purpose lines, and warning sections helps prevent accidental duplication when choosing everyday products.',
    paragraphs: [
      'Many multi-symptom products share identical active ingredients under different brand names. Checking the active ingredient panel before combining two items is one of the simplest ways to stay safe.',
      'Pay close attention to the intended age group, suggested timing, and maximum daily limits listed on the packaging. If any instruction feels unclear, ask a pharmacist to walk through the label with you before using the item.',
    ],
    takeaways: [
      'Always compare products by active ingredients rather than front-label themes.',
      'Follow age-specific directions carefully.',
      'Ask a pharmacist whenever combining two or more products.',
    ],
  },
  {
    id: 'hydration-and-daily-nutrition',
    title: 'Everyday Hydration and Balanced Nutrition Basics',
    category: 'Nutrition & Healthy Living',
    readTime: '3 min read',
    excerpt:
      'Practical reminders on pairing whole foods, steady fluid intake, and realistic meal routines for consistent daytime energy.',
    paragraphs: [
      'A varied diet rich in vegetables, fruits, whole grains, legumes, and quality protein provides most foundational nutrients needed in daily life. Consistent water intake across the day further supports comfort and focus.',
      'When considering general vitamins or dietary supplements, treat them as a complement to food rather than a substitute. Discuss long-term supplementation with a healthcare professional, especially if you take regular medications.',
    ],
    takeaways: [
      'Prioritize whole foods and regular water intake before adding supplements.',
      'Avoid stacking multiple supplements with overlapping nutrients.',
      'Confirm suitability with a qualified clinician during pregnancy or ongoing care.',
    ],
  },
  {
    id: 'seasonal-comfort-preparation',
    title: 'Preparing Your Household for Seasonal Weather Changes',
    category: 'Seasonal Health Tips',
    readTime: '3 min read',
    excerpt:
      'Shifts in temperature and humidity affect skin comfort, hydration habits, and everyday hygiene across every age group.',
    paragraphs: [
      'Changing seasons are a helpful prompt to refresh everyday routines: gentle skin moisturizing during dry weather, sun protection when spending time outdoors, and regular handwashing when commuting or visiting crowded spaces.',
      'Keeping comfortable sleep habits, breathable clothing, and a tidy first-aid kit supports smoother seasonal transitions for the whole household.',
    ],
    takeaways: [
      'Adjust skin care and sun protection routines as weather shifts.',
      'Maintain steady hydration even during cooler months.',
      'Keep basic hygiene supplies stocked for everyday travel and home care.',
    ],
  },
  {
    id: 'preparing-for-pharmacy-visit',
    title: 'Questions Worth Bringing to Your Next Pharmacy Visit',
    category: 'Pharmacy Education',
    readTime: '3 min read',
    excerpt:
      'A short checklist of questions makes conversations about storage, timing, and product comparisons clearer and more helpful.',
    paragraphs: [
      'When picking up a prescription or choosing an over-the-counter product, it helps to bring a brief list of everything you currently use—including vitamins or herbal items—along with any known allergies.',
      'Consider asking whether the item should be taken with food, what common mild effects to expect, how to store it properly, and what signs mean you should contact your physician promptly.',
    ],
    takeaways: [
      'Keep a current list of allergies and medicines on hand.',
      'Ask about food timing, storage, and missed-dose guidance.',
      'Clarify which symptoms warrant a prompt follow-up with a doctor.',
    ],
  },
  {
    id: 'sleep-and-daily-wellbeing',
    title: 'Simple Sleep and Rest Habits for Everyday Wellbeing',
    category: 'Health & Wellness',
    readTime: '3 min read',
    excerpt:
      'Consistent bedtimes, calmer evening lighting, and mindful caffeine timing support steadier rest without complex routines.',
    paragraphs: [
      'Quality rest plays a central role in daily mood, concentration, and overall comfort. Small environmental adjustments—such as keeping the bedroom cool, quiet, and dim before sleep—often yield more lasting value than rigid routines.',
      'If sleep disruption lasts for an extended period or interferes with daytime safety, consult a qualified healthcare professional to explore underlying factors.',
    ],
    takeaways: [
      'Aim for a consistent sleep and wake window across the week.',
      'Limit heavy late-evening meals and stimulating drinks close to bedtime.',
      'Discuss ongoing sleep difficulties with a qualified physician.',
    ],
  },
];

export const PRODUCT_CATEGORIES: ProductCategoryItem[] = [
  {
    id: 'medicines',
    title: 'Medicines',
    classification: 'Prescription-Only',
    summary:
      'Generic and branded medicines: tablets, capsules, syrups, drops, inhalers, injections, creams and ointments, for everyday and long-term needs.',
    scopeNote:
      'Availability may vary by store. Please call your nearest store to check. Prescription medicines are supplied only against a valid prescription.',
    guidancePoints: [
      'Quality generic medicines contain the same active ingredients as branded equivalents at a much lower price.',
      'Prescription medicines require a valid prescription from a licensed medical practitioner.',
      'Our team explains dosing instructions and generic options in simple language.',
    ],
    icon: 'tablets',
  },
  {
    id: 'vaccines',
    title: 'Vaccines',
    classification: 'Prescription-Only',
    summary:
      'Vaccines supplied against a doctor’s prescription, subject to availability.',
    scopeNote:
      'Supplied strictly against a valid doctor’s prescription and subject to cold-chain availability at the store.',
    guidancePoints: [
      'Call your nearest Zaro Pharmcy store in advance to confirm vaccine availability.',
      'Bring a valid doctor’s prescription when visiting the store.',
      'Maintained under proper storage conditions at our neighbourhood stores.',
    ],
    icon: 'syringe',
  },
  {
    id: 'surgical-and-first-aid',
    title: 'Surgical and first aid',
    classification: 'OTC & Wellness',
    summary:
      'Bandages, gauze, cotton, dressings, surgical tape, gloves, masks, syringes, needles, IV sets, catheters, antiseptics.',
    scopeNote:
      'Availability may vary by store. Please call your nearest store to check stock.',
    guidancePoints: [
      'Essential surgical consumables and wound-care dressings stocked under one roof.',
      'Clean minor scrapes gently before covering with sterile gauze or bandages.',
      'Seek professional medical care for deep wounds or surgical follow-ups.',
    ],
    icon: 'firstAid',
  },
  {
    id: 'health-devices',
    title: 'Health devices',
    classification: 'OTC & Wellness',
    summary:
      'BP monitors, glucometers and test strips, thermometers, pulse oximeters, nebulisers, weighing scales.',
    scopeNote:
      'Home monitoring devices support routine observation and do not replace clinical diagnosis.',
    guidancePoints: [
      'Reliable home health monitors for blood pressure, blood glucose, and temperature.',
      'Read the enclosed manufacturer guide before first use for accurate readings.',
      'Share unusual or repeated readings with your doctor promptly.',
    ],
    icon: 'stethoscope',
  },
  {
    id: 'supports-and-home-care',
    title: 'Supports and home care',
    classification: 'OTC & Wellness',
    summary:
      'Knee, back and wrist supports, crepe bandages, hot water bags, walking sticks, adult diapers, underpads.',
    scopeNote:
      'Availability may vary by store. Call your nearest store for sizing and home delivery options.',
    guidancePoints: [
      'Orthopaedic supports and everyday home-care essentials for recovery and elder care.',
      'Ask store staff for assistance with selecting comfortable support sizes.',
      'Home delivery available anywhere in Andhra Pradesh via phone or WhatsApp.',
    ],
    icon: 'heartHand',
  },
  {
    id: 'healthy-food-and-nutrition',
    title: 'Healthy food and nutrition',
    classification: 'OTC & Wellness',
    summary:
      'Protein powders, health drinks, vitamins and minerals, sugar-free products, oats, honey, ORS and energy drinks.',
    scopeNote:
      'Nutritional products complement balanced daily meals. Discuss supplements with your doctor if taking regular medicines.',
    guidancePoints: [
      'Everyday nutrition, hydration (ORS), and sugar-free options for the whole family.',
      'Check serving directions and ingredient labels for dietary needs.',
      'Consult a physician before starting long-term vitamin or mineral supplementation.',
    ],
    icon: 'sparkles',
  },
  {
    id: 'ayurvedic-products',
    title: 'Ayurvedic products',
    classification: 'OTC & Wellness',
    summary:
      'Chyawanprash, churnas, herbal juices, herbal tablets, massage oils, balms, herbal cough syrups.',
    scopeNote:
      'Availability may vary by store. Consult your doctor if combining herbal items with prescription medicines.',
    guidancePoints: [
      'Trusted traditional wellness formulations for seasonal and daily routines.',
      'Read dosage instructions carefully and store away from direct heat.',
      'Inform your doctor or pharmacist about all herbal products you use.',
    ],
    icon: 'leaf',
  },
  {
    id: 'mother-and-baby-care',
    title: 'Mother and baby care',
    classification: 'OTC & Wellness',
    summary:
      'Baby food, diapers, wipes, baby soap, lotion and powder, feeding bottles.',
    scopeNote:
      'Verify age-appropriate labeling and consult a pediatrician for infant nutrition or health questions.',
    guidancePoints: [
      'Gentle daily essentials for mothers, infants, and toddlers.',
      'Always check age suitability on baby food and feeding products.',
      'Available in-store and for home delivery across Andhra Pradesh.',
    ],
    icon: 'baby',
  },
  {
    id: 'personal-care-and-hygiene',
    title: 'Personal care and hygiene',
    classification: 'OTC & Wellness',
    summary:
      'Skin care, hair care, oral care, sanitary pads, handwash, sanitisers.',
    scopeNote:
      'Everyday hygiene and personal care essentials stocked across our stores.',
    guidancePoints: [
      'Daily skin, hair, oral, and hand hygiene essentials for the household.',
      'Check ingredient lists if you have sensitive skin or allergies.',
      'Consistent hand hygiene helps protect the whole family.',
    ],
    icon: 'droplet',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'affordable-prices',
    title: 'Affordable prices',
    description: 'Save on everyday and long-term medicines.',
    icon: 'tag',
  },
  {
    id: 'quality-generics',
    title: 'Quality generics',
    description: 'Medicines sourced from trusted manufacturers.',
    icon: 'shieldCheck',
  },
  {
    id: 'clear-guidance',
    title: 'Clear guidance',
    description: 'We explain your medicines in simple language.',
    icon: 'bookOpen',
  },
  {
    id: 'respectful-service',
    title: 'Respectful service',
    description: 'Every customer is treated like family.',
    icon: 'handshake',
  },
  {
    id: 'close-to-home',
    title: 'Close to home',
    description: 'Neighbourhood stores that are easy to reach.',
    icon: 'mapPin',
  },
  {
    id: 'easy-ordering',
    title: 'Easy ordering',
    description: 'Call your nearest store or send your prescription on WhatsApp.',
    icon: 'phone',
  },
  {
    id: 'home-delivery',
    title: 'Home delivery',
    description: 'Delivered from our stores to anywhere in Andhra Pradesh.*',
    icon: 'truck',
  },
];

export const VISION_MISSION = {
  vision:
    'To make quality generic medicines affordable and within reach of every family in Andhra Pradesh and beyond.',
  mission:
    'To lower the cost of healthcare by providing quality generic medicines at honest prices, through well-run neighbourhood stores and caring staff who help every customer choose with confidence.',
};

export const HOW_WE_WORK: string[] = [
  'Offer quality generic medicines at fair, transparent prices.',
  'Open stores in the towns and villages that need them most.',
  'Build awareness of and trust in generic medicines.',
  'Serve every customer with care, honesty and respect.',
];

export const HOME_DELIVERY_STEPS: { step: string; title: string }[] = [
  {
    step: '01',
    title: 'Call your nearest store, or send your prescription to the store on WhatsApp.',
  },
  {
    step: '02',
    title: 'The store checks your prescription and confirms the medicines and price.',
  },
  {
    step: '03',
    title: 'The store delivers your medicines to your home.',
  },
];

export const DELIVERY_TERMS = {
  minimumOrder: '₹300 minimum order value',
  deliveryCharge: 'Free within 5 km of the store; nominal ₹30–₹50 charge beyond 5 km',
  deliveryTime: '2–4 hours locally (same day) · 1–2 business days across Andhra Pradesh',
  summary:
    '*Minimum order ₹300 · Free local delivery within 5 km (₹30–₹50 beyond) · Delivered in 2–4 hrs locally or 1–2 days across AP.',
};

export const LEGAL_DOCUMENTS: Record<'privacy' | 'terms', LegalDocument> = {
  privacy: {
    id: 'privacy',
    title: 'Privacy Policy',
    updated: 'Zaro Pharmcy LLP · Effective 2026',
    sections: [
      {
        heading: 'Information You Share With Us',
        body: 'When you contact a Zaro Pharmcy store by phone, WhatsApp, email (zaropharmcy@gmail.com), or through our inquiry form, we only use your name, phone number, delivery address, and prescription details to verify medicine availability, confirm pricing, and arrange store pickup or home delivery.',
      },
      {
        heading: 'Prescription & Health Confidentiality',
        body: 'Prescriptions shared via WhatsApp or in person at our stores are reviewed solely by qualified store staff for dispensing compliance under Form 20 and Form 21 retail drug licences. We do not sell, rent, or share customer contact or health details with third-party marketers.',
      },
      {
        heading: 'Website Browsing & Inquiries',
        body: 'This website does not run third-party advertising trackers or store user accounts. Inquiries submitted through the "Let\'s Talk" form are sent directly by you via WhatsApp or email to our team.',
      },
    ],
  },
  terms: {
    id: 'terms',
    title: 'Terms & Conditions',
    updated: 'Zaro Pharmcy LLP',
    sections: [
      {
        heading: 'Orders',
        body: 'Orders are taken by phone or WhatsApp and handled by the store you contact.',
      },
      {
        heading: 'Prescriptions',
        body: 'Prescription medicines are supplied only against a valid prescription.',
      },
      {
        heading: 'Delivery',
        body: 'Minimum order: ₹300 · Charge: Free within 5 km (₹30–₹50 beyond 5 km) · Time: 2–4 hrs locally (same day), 1–2 days across Andhra Pradesh.',
      },
      {
        heading: 'Returns and complaints',
        body: 'For returns, exchanges, or complaints, contact the store you ordered from, email zaropharmcy@gmail.com, or call B. Sriramulu (Ramesh) at 9885 337 337.',
      },
    ],
  },
};

export interface StoreLocation {
  id: string;
  number: string;
  name: string;
  address: string;
  phone: string;
  email?: string;
  image?: string;
  mapUrl: string;
  form20Licence: string;
  form21Licence: string;
}

export const STORES: StoreLocation[] = [
  {
    id: 'visakhapatnam-arilova',
    number: '01',
    name: 'Visakhapatnam – Arilova',
    address:
      'D.No. 13-1480/1A, BC Colony, opp. Apollo Pharmacy, Arilova, Visakhapatnam – 530040',
    phone: '96181 34566',
    email: 'zaropharmcy@gmail.com',
    image: '/src/assets/images/store_arilova.webp',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Zaro+Pharmcy+Arilova&query_place_id=ChIJOyytb0ldOToR8YgQJ6PdiNg',
    form20Licence: 'RLF20AP2026004433',
    form21Licence: 'RLF21AP2026004404',
  },
  {
    id: 'pasarlapudi',
    number: '02',
    name: 'Pasarlapudi',
    address:
      'Shop No. 1, D.No. 4-221, opp. Kondalamma Temple, Pasarlapudi, Mamidikuduru Mandal – 533247',
    phone: '96184 34566',
    email: 'zaropasarlapudi@gmail.com',
    image: '/src/assets/images/store_pasarlapudi.webp',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Zaro+Pharmcy+Pasarlapudi&query_place_id=ChIJf90posvnNzoRw4TiLcgGzY0',
    form20Licence: 'RLF20AP2026004492',
    form21Licence: 'RLF21AP2026004463',
  },
  {
    id: 'kothapeta',
    number: '03',
    name: 'Kothapeta',
    address: 'Shop No. 3, D.No. 8-23, Main Road, near Fire Station, Kothapeta – 533223',
    phone: '96187 34566',
    email: 'zarokothapeta@gmail.com',
    image: '/src/assets/images/store_kothapeta.webp',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Zaro+Pharmcy+Kothapeta&query_place_id=ChIJ03BBYmfrNzoRDBtXiRc8jDo',
    form20Licence: 'RLF20AP2026004493',
    form21Licence: 'RLF21AP2026004464',
  },
  {
    id: 'amalapuram-college',
    number: '04',
    name: 'Amalapuram – College Road',
    address:
      'Shop No. 1, D.No. 3-4-92/3, College Road, near Aditya Junior College, Amalapuram – 533201',
    phone: '96185 34566',
    email: 'zaroamp1@gmail.com',
    image: '/src/assets/images/store_amalapuram_college.webp',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Zaro+Pharmcy+Amalapuram&query_place_id=ChIJVfrPN1vvNzoRgSEPC1FZ26M',
    form20Licence: 'RLF20AP2026005297',
    form21Licence: 'RLF21AP2026005275',
  },
  {
    id: 'amalapuram-main',
    number: '05',
    name: 'Amalapuram – Main Road',
    address: 'D.No. 1-4-11, KNF Road, near ICICI Bank, Amalapuram – 533201',
    phone: '96186 34566',
    email: 'zaroamp2@gmail.com',
    image: '/src/assets/images/store_amalapuram_main.webp',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Zaro+Pharmcy+Amalapuram&query_place_id=ChIJmYkZ_ZPvNzoRCg96Fim0Lx0',
    form20Licence: 'RLF20AP2026005295',
    form21Licence: 'RLF21AP2026005273',
  },
  {
    id: 'mummidivaram',
    number: '06',
    name: 'Mummidivaram',
    address:
      'D.No. 10-154/1, opp. State Bank of India, beside Saranya Hospital, Mummidivaram – 533216',
    phone: '96188 34566',
    image: '/src/assets/images/store_mummidivaram.webp',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Zaro+Pharmcy+Mummidivaram&query_place_id=ChIJX_qBn5HxNzoRog5fefHie1g',
    form20Licence: 'RLF20AP2026009412',
    form21Licence: 'RLF21AP2026009408',
  },
];

export const COMPANY_INFO = {
  legalName: 'Zaro Pharmcy LLP',
  llpId: 'ACW-9073',
  gstin: '37AAEFZ4120E1ZD',
  principalAddress:
    '2nd Floor, Building No. 2, 4-11, Tamaram Village, Makavarapalem, Anakapalli District, Andhra Pradesh – 531113',
  email: 'zaropharmcy@gmail.com',
  workingHours: '8:30 AM to 10:00 PM',
  partners: [
    { name: 'B. Sriramulu (Ramesh)', phone: '9885 337 337' },
    { name: 'B.V Brunda', phone: '76589 54123' },
  ],
  footerNote:
    'The information on this website is for general awareness and does not replace medical advice. Please consult your doctor before starting, stopping or changing any medicine. Prescription medicines are sold only against a valid prescription, including for home delivery. Zaro Pharmcy does not sell medicines online; all orders are handled by our stores.',
};
