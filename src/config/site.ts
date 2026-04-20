// ============================================================================
// SITE CONFIG — edit per-client. Schema matches template-modern & template-warm.
// ============================================================================

export interface SiteConfig {
  business: {
    name: string;
    shortName?: string;
    tagline: string;
    established: string;
    phone: string;
    phoneRaw: string;
    email: string;
    address: {
      street: string;
      city: string;
      state: string;
      zip: string;
    };
    hours: Array<{ day: string; hours: string }>;
  };
  hero: {
    eyebrow: string;
    headline: string;
    lede: string;
    primaryCta: string;
    secondaryCta: string;
  };
  team?: Array<{
    name: string;
    role: string;
    bio: string;
  }>;
  services: Array<{
    title: string;
    description: string;
  }>;
  about: {
    eyebrow: string;
    headline: string;
    body: string[];
    pullQuote?: string;
  };
  reviews: Array<{
    name: string;
    patientSince?: string;
    text: string;
  }>;
  seo: {
    title: string;
    description: string;
  };
}

export const siteConfig: SiteConfig = {
  business: {
    name: "Hartwell Dental Group",
    shortName: "Hartwell",
    tagline:
      "A small dental practice in Westport, caring for the same families since 1978.",
    established: "1978",
    phone: "(203) 555-0114",
    phoneRaw: "+12035550114",
    email: "hello@hartwelldental.com",
    address: {
      street: "34 Riverside Avenue",
      city: "Westport",
      state: "CT",
      zip: "06880",
    },
    hours: [
      { day: "Monday", hours: "8:00 – 5:00" },
      { day: "Tuesday", hours: "8:00 – 5:00" },
      { day: "Wednesday", hours: "8:00 – 7:00" },
      { day: "Thursday", hours: "8:00 – 5:00" },
      { day: "Friday", hours: "8:00 – 2:00" },
    ],
  },

  hero: {
    eyebrow: "Practicing in Westport since 1978",
    headline:
      "Dentistry that treats the person on the other side of the chair.",
    lede:
      "A two-dentist practice serving three generations of Westport families. No upselling, no rotating staff, no televisions in the ceiling. Just careful, conservative dentistry — the way it used to be done, and still should be.",
    primaryCta: "Request an appointment",
    secondaryCta: "Meet the team",
  },

  team: [
    {
      name: "Dr. Margaret Hartwell",
      role: "Founding dentist",
      bio: "Columbia College of Dental Medicine, 1976. Opened Hartwell Dental in 1978. Teaches part-time at the UConn School of Dental Medicine.",
    },
    {
      name: "Dr. Thomas Hartwell",
      role: "Associate dentist",
      bio: "Tufts University School of Dental Medicine, 2008. Returned home to join his mother's practice in 2011. Certified in Invisalign and sleep apnea appliances.",
    },
  ],

  services: [
    {
      title: "Preventive & hygiene",
      description:
        "Cleanings, exams, and sealants by the same hygienist you'll see for the next twenty years. We still send hand-written birthday cards.",
    },
    {
      title: "Restorative",
      description:
        "Fillings, crowns, bridges, and implants placed with the goal of preserving as much natural tooth as possible. Second opinions welcomed.",
    },
    {
      title: "Cosmetic",
      description:
        "Professional whitening, bonding, and porcelain veneers — for when you want the work to look like no work was done at all.",
    },
    {
      title: "Invisalign & orthodontics",
      description:
        "Clear-aligner treatment for adults and teens, supervised directly by Dr. Thomas Hartwell.",
    },
    {
      title: "Pediatric",
      description:
        "Gentle first visits starting at age two. We still give out toothbrushes, stickers, and (sugar-free) lollipops.",
    },
    {
      title: "Sleep apnea & TMJ",
      description:
        "Custom oral appliances for snoring, mild-to-moderate obstructive sleep apnea, and jaw pain.",
    },
  ],

  about: {
    eyebrow: "The practice",
    headline: "A waiting room the size of our living room.",
    body: [
      "Margaret Hartwell opened the practice in 1978 in a small brick house on Riverside Avenue. The building has changed very little since — new chairs, new X-ray equipment, the same front desk — and that's by design.",
      "Our patient panel is capped. We see twelve patients a day between two dentists. Every appointment starts with a conversation, not a clipboard. When we recommend work, we walk you through the alternatives, including the option of doing nothing. We write everything down.",
      "If you're looking for a glass-and-chrome practice with eight operatories and promotional emails, we won't be a fit. If you want a dentist who knows your kids' names and will still be in the chair beside you in ten years, we may be.",
    ],
    pullQuote:
      "Careful, conservative dentistry — the way it used to be done, and still should be.",
  },

  reviews: [
    {
      name: "Eleanor B.",
      patientSince: "Patient since 1983",
      text: "I've been going to Hartwell for forty years. Margaret delivered my adult molars, as it were, and now Thomas is doing the same for my grandchildren. I wouldn't trust my mouth to anyone else.",
    },
    {
      name: "David C.",
      patientSince: "Patient since 2015",
      text: "Moved to Westport from New York and dreaded finding a new dentist. Walked in looking for a cleaning, ended up with a second opinion on a $4,000 treatment plan I'd been quoted elsewhere — Dr. Thomas said it wasn't necessary. Three years later, still fine.",
    },
    {
      name: "The Medeiros family",
      patientSince: "Patient since 2019",
      text: "Our son has sensory issues. The whole team — front desk, hygienist, Dr. Margaret — worked with him for months to build trust. He looks forward to appointments now. We will never go anywhere else.",
    },
  ],

  seo: {
    title: "Hartwell Dental Group — Westport, CT — Dentistry since 1978",
    description:
      "A small, careful dental practice in Westport, Connecticut. Two dentists, one practice, caring for families for three generations.",
  },
};
