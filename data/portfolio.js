/**
 * Centralized Portfolio Configuration — Dzaka Muhammad
 * ----------------------------------------------------
 * All personal details, contact links, CV file path, and image placeholders
 * are centralized here so you can update them in one place.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Dzaka Muhammad",
    wordmark: "DZAKA MUHAMMAD",
    kicker: "GLOBAL BUSINESS · ENTREPRENEURSHIP · TECHNOLOGY · PUBLIC SPEAKING",
    heroTitle: "Turning Ideas Into Intelligent Impact.",
    supportingStatement: "Building Ideas. Connecting People. Creating Impact.",
    heroIntro:
      "I'm Dzaka Muhammad, a Global Business student, entrepreneur, and technology advocate passionate about the intersection of business, innovation, and artificial intelligence. Through entrepreneurship, leadership, and public engagement, I explore how ideas can become meaningful opportunities and real-world impact.",
    location: "Indonesia",
    educationLine: "Global Business Student at President University, Indonesia",
    availabilityLabel: "OPEN TO SPEAKING & COLLABORATION",
    cvFilePath: "public/cv/Dzaka-Muhammad-CV.pdf",

    // Contact Configuration (replace placeholders with your preferred public links)
    contact: {
      email: "mdzakanuralam@gmail.com", // Editable: [INSERT PROFESSIONAL EMAIL]
      emailNote: "Verified from CV — update in data/portfolio.js if using a separate speaker email",
      linkedinUrl: "https://www.linkedin.com/in/dzaka-nuralam?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
      linkedinLabel: "linkedin.com/in/dzaka-nuralam",
      instagramUrl: "https://www.instagram.com/dzakanuralam?avpt=YmdhemVqejhoZHZk&utm_source=qr",
      instagramLabel: "@dzakanuralam",
      whatsappUrl: "", // [INSERT WHATSAPP BUSINESS LINK] — e.g. https://wa.me/62...
      whatsappLabel: "[INSERT WHATSAPP BUSINESS LINK]"
    }
  },

  /**
   * CENTRALIZED IMAGE PLACEHOLDERS
   * Drop your files into `/public/images/...` with the suggested filenames below,
   * or upload them directly in the browser using Studio Mode.
   */
  imageSlots: {
    heroPortrait: {
      id: "hero-portrait",
      src: "public/images/profile/dzaka-hero-cutout.png",
      label: "[UPLOAD YOUR PROFESSIONAL PORTRAIT HERE]",
      format: "4:5 Vertical Portrait",
      resolution: "1200 × 1500 px (PNG cutout or clean portrait)",
      filename: "public/images/profile/dzaka-hero-portrait.jpg",
      purpose: "Main professional portrait (natural lighting, formal or smart-casual outfit)."
    },
    aboutCampus: {
      id: "about-campus",
      src: "public/images/profile/dzaka-campus.jpg",
      label: "[UPLOAD UNIVERSITY / CAMPUS PHOTO]",
      format: "4:3 or 3:2 Landscape",
      resolution: "1200 × 900 px",
      filename: "public/images/profile/dzaka-campus.jpg",
      purpose: "President University campus life or academic engagement."
    },
    aboutEvent: {
      id: "about-event",
      src: "public/images/profile/dzaka-event.jpg",
      label: "[UPLOAD PROFESSIONAL EVENT PHOTO]",
      format: "4:3 or 3:2 Landscape",
      resolution: "1200 × 900 px",
      filename: "public/images/profile/dzaka-event.jpg",
      purpose: "Professional conference, forum, or institutional event photo."
    },
    aboutEditorial: {
      id: "about-editorial",
      src: "public/images/profile/dzaka-editorial.jpg",
      label: "[UPLOAD PERSONAL EDITORIAL PHOTO]",
      format: "3:4 Vertical Editorial",
      resolution: "1000 × 1333 px",
      filename: "public/images/profile/dzaka-editorial.jpg",
      purpose: "Editorial portrait communicating leadership and smart-casual poise."
    }
  },

  about: {
    headline: "Business Mindset. Global Perspective. Purposeful Action.",
    paragraphs: [
      "I am Dzaka Muhammad, a Global Business student at President University, Indonesia, exploring how artificial intelligence, technology, and strategic thinking can create practical business solutions and meaningful societal impact.",
      "My work spans founding early-stage technology initiatives like D-BOOST and Pharmasis, leading marketing direction at Maqna.ID, and serving in student and faculty leadership roles.",
      "Beyond entrepreneurship, I am deeply engaged in public speaking, conference moderation, and cross-cultural communication—connecting universities, communities, and organizations around ideas that matter."
    ],
    pillars: [
      {
        title: "Global Business & Strategy",
        detail: "President University Global Business student focused on international commerce, strategy, and market opportunities."
      },
      {
        title: "Founder & Startup Experience",
        detail: "Building practical ventures from concept to execution across MSME digitalization, health tech, and digital media."
      },
      {
        title: "AI & Technology Advocacy",
        detail: "Translating artificial intelligence into everyday productivity and accessible business workflows."
      },
      {
        title: "Public Speaking & Moderation",
        detail: "Moderating diplomatic lectures and speaking to civil servants, students, and youth communities."
      },
      {
        title: "Organizational Leadership",
        detail: "Coordinating cohorts and people development as Vice Batch Leader and PUFA Human Resources."
      }
    ]
  },

  /**
   * SECTION 03 — PROFESSIONAL EXPERIENCE
   * No invented dates or unverified metrics. Editable date labels where needed.
   */
  experience: [
    {
      id: "exp-dboost",
      organization: "D-BOOST",
      role: "Founder & CEO",
      period: "2025 – Present (Editable)",
      location: "Indonesia",
      description:
        "A business management platform designed to help Indonesian MSMEs digitize their operations through business management tools, financial tracking, inventory management, digital storefronts, and AI-assisted business support.",
      imageSlot: {
        id: "exp-dboost-img",
        src: "public/images/experience/dboost-dashboard.png",
        label: "[UPLOAD D-BOOST PRODUCT SCREENSHOT]",
        format: "16:9 Landscape",
        resolution: "1600 × 900 px",
        filename: "public/images/experience/dboost-dashboard.png",
        purpose: "Demonstrate the D-BOOST product interface or platform concept."
      }
    },
    {
      id: "exp-pharmasis",
      organization: "Pharmasis",
      role: "Co-Founder & Head of Marketing",
      period: "2026 – Present (Editable)",
      location: "Indonesia",
      description:
        "An AI-powered health and medicine information platform focused on making health-related information more accessible through digital technology.",
      imageSlot: {
        id: "exp-pharmasis-img",
        src: "public/images/experience/pharmasis-project.jpg",
        label: "[UPLOAD PHARMASIS PROJECT PHOTO]",
        format: "16:9 Landscape",
        resolution: "1600 × 900 px",
        filename: "public/images/experience/pharmasis-project.jpg",
        purpose: "Show Pharmasis product UI, pitch, or team collaboration."
      }
    },
    {
      id: "exp-maqna",
      organization: "Maqna.ID",
      role: "Chief Marketing Officer",
      period: "2024 – Present (Editable)",
      location: "Indonesia",
      description:
        "An Islamic travel agency focused on meaningful travel experiences and international destinations.",
      imageSlot: {
        id: "exp-maqna-img",
        src: "public/images/experience/maqna-campaign.jpg",
        label: "[UPLOAD MAQNA.ID BRAND / CAMPAIGN PHOTO]",
        format: "16:9 Landscape",
        resolution: "1600 × 900 px",
        filename: "public/images/experience/maqna-campaign.jpg",
        purpose: "Highlight Maqna.ID digital campaign, website, or international tour documentation."
      }
    },
    {
      id: "exp-vbl",
      organization: "President University",
      role: "Vice Batch Leader, Business Administration",
      period: "2025 – Present (Editable)",
      location: "Jababeka, Indonesia",
      description:
        "Contributing to batch coordination, student communication, and organizational development.",
      imageSlot: {
        id: "exp-org-img",
        src: "public/images/experience/presuniv-organization.jpg",
        label: "[UPLOAD UNIVERSITY ORGANIZATION PHOTO]",
        format: "16:9 Landscape",
        resolution: "1600 × 900 px",
        filename: "public/images/experience/presuniv-organization.jpg",
        purpose: "Batch leadership or Faculty of Business coordination activity."
      }
    },
    {
      id: "exp-pufa",
      organization: "President University Faculty Association",
      role: "Human Resources",
      period: "2026 – Present (Editable)",
      location: "Jababeka, Indonesia",
      description:
        "Supporting human resources and organizational activities.",
      imageSlot: null
    }
  ],

  /**
   * SECTION 04 — VENTURES & SELECTED PROJECTS
   */
  projects: [
    {
      id: "proj-dboost",
      number: "01",
      name: "D-BOOST",
      subtitle: "Digital Business Management for MSMEs",
      category: "MSME Digitalization",
      role: "Founder & CEO",
      status: "Ongoing Venture",
      problem:
        "Many Indonesian MSMEs still rely on fragmented manual processes for bookkeeping, inventory, and customer follow-ups, limiting operational visibility and growth.",
      solution:
        "An integrated business management platform combining financial tracking, inventory management, digital storefronts, and AI-assisted business support.",
      contribution:
        "Leading overall vision, business strategy, product direction, go-to-market planning, and team coordination.",
      linkLabel: "dboost.id",
      linkUrl: "https://dboost.id",
      imageSlots: [
        {
          id: "proj-dboost-cover",
          src: "public/images/projects/dboost-cover.jpg",
          label: "[UPLOAD PROJECT COVER IMAGE]",
          format: "16:9 Landscape",
          resolution: "1600 × 900 px",
          filename: "public/images/projects/dboost-cover.jpg",
          purpose: "Main visual cover representing D-BOOST."
        },
        {
          id: "proj-dboost-screen",
          src: "public/images/projects/dboost-screenshot.png",
          label: "[UPLOAD PRODUCT SCREENSHOT]",
          format: "16:9 Landscape",
          resolution: "1600 × 900 px",
          filename: "public/images/projects/dboost-screenshot.png",
          purpose: "Deby AI Assistant mobile interface."
        },
        {
          id: "proj-dboost-mobile",
          src: "public/images/projects/dboost-mobile.jpg",
          label: "[UPLOAD MOBILE APP VIEW]",
          format: "16:9 Landscape",
          resolution: "1600 × 900 px",
          filename: "public/images/projects/dboost-mobile.jpg",
          purpose: "D-BOOST pocket business consultant mobile overview."
        }
      ]
    },
    {
      id: "proj-pharmasis",
      number: "02",
      name: "Pharmasis",
      subtitle: "AI and Digital Health Innovation",
      category: "Health Technology",
      role: "Co-Founder & Head of Marketing",
      status: "In Development / Ongoing Initiative",
      problem:
        "Everyday users often struggle to find clear, accessible information about medicines, interactions, and preliminary health guidance.",
      solution:
        "An AI-powered health and medicine information platform designed to improve information accessibility responsibly (informational support, not a substitute for professional medical diagnosis).",
      contribution:
        "Contributing to strategic vision, user research, product positioning, and marketing direction.",
      linkLabel: "pharmasis.biz.id",
      linkUrl: "https://pharmasis.biz.id",
      imageSlots: [
        {
          id: "proj-pharmasis-cover",
          src: "public/images/projects/pharmasis-cover.jpg",
          label: "[UPLOAD PROJECT COVER IMAGE]",
          format: "16:9 Landscape",
          resolution: "1600 × 900 px",
          filename: "public/images/projects/pharmasis-cover.jpg",
          purpose: "Pharmasis MediCore AI screening interface."
        }
      ]
    },
    {
      id: "proj-matajalan",
      number: "03",
      name: "MATA JALAN",
      subtitle: "Public Infrastructure Reporting and Accountability Initiative",
      category: "Civic & Public Tech",
      role: "Initiator / Contributor",
      status: "Concept / In Development",
      problem:
        "Public road and infrastructure issues often lack structured, transparent community reporting channels that connect citizens with actionable follow-up.",
      solution:
        "A digital reporting and accountability concept enabling structured documentation of public infrastructure issues to support transparency and civic responsiveness.",
      contribution:
        "Developing the core concept, problem framing, and product/impact presentation.",
      linkLabel: "Concept Deck [ADD LINK WHEN READY]",
      linkUrl: "",
      imageSlots: [
        {
          id: "proj-matajalan-pres",
          src: "public/images/projects/mata-jalan-presentation.jpg",
          label: "[UPLOAD PROJECT PRESENTATION PHOTO]",
          format: "16:9 Landscape",
          resolution: "1600 × 900 px",
          filename: "public/images/projects/mata-jalan-presentation.jpg",
          purpose: "Pitch deck slide or presentation photo of MATA JALAN."
        }
      ]
    }
  ],

  /**
   * SECTION 05 — SPEAKING & PUBLIC ENGAGEMENT
   */
  speaking: {
    headline: "Ideas Worth Sharing. Conversations That Create Impact.",
    supportingText:
      "From business and artificial intelligence to leadership and global opportunities, I enjoy sharing perspectives, facilitating meaningful conversations, and connecting ideas with people.",
    topics: [
      "Artificial Intelligence for Productivity and Career Development",
      "AI, Technology, and the Future of Business",
      "Digital Transformation for Indonesian MSMEs",
      "Entrepreneurship and Building Innovative Ideas",
      "Youth Leadership and Global Opportunities",
      "Personal Branding and Professional Communication",
      "International Business and Global Perspectives"
    ],
    formats: [
      "Keynote Speaker",
      "Seminar Speaker",
      "Panelist",
      "Workshop Facilitator",
      "Event Moderator",
      "Podcast or Radio Guest",
      "University and Corporate Guest Speaker"
    ],
    engagements: [
      {
        id: "spk-ai-civils",
        title: "AI Productivity and Career Development",
        role: "Speaker",
        context: "Kinerja Produktif Dengan AI — Practical AI adoption & productivity session",
        detail: "Shared practical workflows on leveraging AI tools responsibly for productivity and career readiness."
      },
      {
        id: "spk-aus-amb",
        title: "President University Ambassador Lecture",
        role: "Moderator",
        context: "With H.E. Roderick Brazier, Ambassador of Australia to Indonesia",
        detail: "Moderated a high-level diplomatic lecture exploring bilateral relations between Australia and Indonesia."
      },
      {
        id: "spk-multilateral",
        title: "Indonesia and the Multilateral Trading System",
        role: "Moderator",
        context: "With Ms. Aritta Gracia Lily Girsang, PhD",
        detail: "Facilitated an academic and policy discussion on global commerce and Indonesia's role in multilateral trade."
      },
      {
        id: "spk-radio",
        title: "Fourty Five Radio UPNVJ",
        role: "Radio Guest",
        context: "Bintang Siang — Cool Yeah Segment",
        detail: "Discussed multilingual communication, youth leadership, public speaking, and student-athlete balance."
      },
      {
        id: "spk-ehef",
        title: "European Higher Education Fair (EHEF)",
        role: "President University Student Representative",
        context: "Astra Tower, Jakarta",
        detail: "Represented President University students in an international higher education forum."
      }
    ],
    imageSlots: [
      {
        id: "spk-main-photo",
        src: "public/images/speaking/dzaka-speaking-event.jpg",
        label: "[UPLOAD MAIN SPEAKER PHOTO — LANDSCAPE]",
        format: "16:9 Landscape",
        resolution: "1920 × 1080 px",
        filename: "public/images/speaking/dzaka-speaking-event.jpg",
        purpose: "Main speaker profile image."
      },
      {
        id: "spk-stage-photo",
        src: "public/images/speaking/dzaka-stage-presenting.jpg",
        label: "[UPLOAD PHOTO WHILE PRESENTING ON STAGE]",
        format: "16:9 Landscape",
        resolution: "1600 × 900 px",
        filename: "public/images/speaking/dzaka-stage-presenting.jpg",
        purpose: "Delivering a keynote, seminar, or workshop on stage."
      },
      {
        id: "spk-moderator-photo",
        src: "public/images/speaking/dzaka-moderator-panel.jpg",
        label: "[UPLOAD MODERATOR / PANEL DISCUSSION PHOTO]",
        format: "16:9 Landscape",
        resolution: "1600 × 900 px",
        filename: "public/images/speaking/dzaka-moderator-panel.jpg",
        purpose: "Moderating a panel or Ambassador Lecture."
      },
      {
        id: "spk-radio-photo",
        src: "public/images/speaking/dzaka-radio-podcast.jpg",
        label: "[UPLOAD RADIO OR PODCAST APPEARANCE]",
        format: "16:9 Landscape",
        resolution: "1600 × 900 px",
        filename: "public/images/speaking/dzaka-radio-podcast.jpg",
        purpose: "On-mic hosting & live broadcast engagement."
      },
      {
        id: "spk-audience-photo",
        src: "public/images/speaking/dzaka-audience-event.jpg",
        label: "[UPLOAD AUDIENCE OR EVENT PHOTO]",
        format: "16:9 Landscape",
        resolution: "1600 × 900 px",
        filename: "public/images/speaking/dzaka-audience-event.jpg",
        purpose: "Wide shot showing audience engagement and event atmosphere."
      }
    ]
  },

  /**
   * SECTION 06 — LEADERSHIP & RECOGNITION
   */
  leadershipRecognition: {
    items: [
      {
        id: "lead-abnon",
        title: "Finalist — Abang None Jakarta Kepulauan Seribu 2026",
        category: "Cultural & Public Representation",
        period: "2026",
        detail: "Selected finalist representing Kepulauan Seribu in public speaking, cultural advocacy, and regional tourism engagement."
      },
      {
        id: "lead-vbl",
        title: "Vice Batch Leader — Business Administration, President University",
        category: "Academic Cohort Leadership",
        period: "2025 – Present",
        detail: "Coordinating student communication, collective engagement, and alignment across the Global Business batch."
      },
      {
        id: "lead-pufa",
        title: "Human Resources — President University Faculty Association (PUFA)",
        category: "Organizational Leadership",
        period: "2026 – Present",
        detail: "Supporting member recruitment, organizational development, and internal team coordination."
      },
      {
        id: "lead-basketball",
        title: "President University Basketball Association",
        category: "Student-Athlete & Campus Sports",
        period: "2025 – Present",
        detail: "Active member and student-athlete contributor within the President University Basketball Association."
      },
      {
        id: "lead-theater",
        title: "Stage & Theater Performer",
        category: "Performing Arts & Stage Expression",
        period: "Ongoing",
        detail: "Applying dramatic storytelling, stage presence, vocal projection, and live audience engagement across theatrical and cultural productions."
      },
      {
        id: "lead-commercial",
        title: "Commercial Talent & Brand Visual Representative",
        category: "Commercial Media & Brand Campaigns",
        period: "Ongoing",
        detail: "Representing brands and creative productions as on-camera commercial talent, video presenter, and editorial model."
      },
      {
        id: "lead-verified-awards",
        title: "Verified Public Speaking, Athletic & Tech Recognitions",
        category: "Achievements",
        period: "2024 – 2026",
        detail:
          "International Arabic Public Speaking Award Recipient (INOQS Silver Medal, 2024); Jababeka Student Athlete Scholarship; Google Developer Competition — Pharmasis team semifinalist (subject to verification of official competition status)."
      }
    ],
    imageSlots: [
      {
        id: "rec-abnon-img",
        src: "public/images/leadership/abang-none-2026.jpg",
        label: "[UPLOAD ABANG NONE PHOTO]",
        format: "4:3 Landscape",
        resolution: "1200 × 900 px",
        filename: "public/images/leadership/abang-none-2026.jpg",
        purpose: "Abang None Jakarta Kepulauan Seribu 2026 stage or cultural attire photo."
      },
      {
        id: "rec-org-img",
        src: "public/images/leadership/pufa-leadership.jpg",
        label: "[UPLOAD LEADERSHIP / ORGANIZATION PHOTO]",
        format: "4:3 Landscape",
        resolution: "1200 × 900 px",
        filename: "public/images/leadership/pufa-leadership.jpg",
        purpose: "Stage, theater, or organization leadership moment."
      },
      {
        id: "rec-bball-img",
        src: "public/images/recognition/basketball-competition.jpg",
        label: "[UPLOAD BASKETBALL PHOTO]",
        format: "4:3 Landscape",
        resolution: "1200 × 900 px",
        filename: "public/images/recognition/basketball-competition.jpg",
        purpose: "President University Basketball Association activity photo."
      },
      {
        id: "rec-award-img",
        src: "public/images/recognition/award-certificate.jpg",
        label: "[UPLOAD AWARD OR CERTIFICATE PHOTO]",
        format: "4:3 Landscape",
        resolution: "1200 × 900 px",
        filename: "public/images/recognition/award-certificate.jpg",
        purpose: "Verified trophy, medal, or official certificate photo."
      }
    ]
  },

  /**
   * SECTION 06B — VISUAL CAREER: MODELING, COMMERCIAL & VIDEO TALENT (8 ABSTRACT FRAMES)
   */
  visualTalent: {
    headline: "Modeling, Commercial & Video Talent.",
    supportingText:
      "Editorial lookbooks, commercial brand campaigns, on-camera video talent, and visual storytelling—combining expressive presence with strategic brand alignment.",
    roles: [
      "Editorial & Fashion Modeling",
      "Commercial Brand Talent",
      "On-Camera Video Presenter",
      "Campaign & Lookbook Visuals"
    ],
    frames: [
      {
        id: "talent-01",
        src: "public/images/talent/talent-01.jpg",
        shape: "frame-tall",
        ratioClass: "ratio-4-5",
        label: "[FRAME 01 · EDITORIAL HERO LOOK]",
        format: "4:5 Vertical",
        resolution: "1200 × 1500 px",
        filename: "public/images/talent/talent-01.jpg",
        purpose: "Primary editorial or fashion modeling look."
      },
      {
        id: "talent-02",
        src: "public/images/talent/talent-02.jpg",
        shape: "frame-offset-sm",
        ratioClass: "ratio-1-1",
        label: "[FRAME 02 · COMMERCIAL VIDEO / CAMPAIGN]",
        format: "1:1 Square",
        resolution: "1200 × 1200 px",
        filename: "public/images/talent/talent-02.jpg",
        purpose: "Dramatic studio profile look."
      },
      {
        id: "talent-03",
        src: "public/images/talent/talent-03.jpg",
        shape: "frame-square-red",
        ratioClass: "ratio-3-4",
        label: "[FRAME 03 · CLOSE-UP / PORTRAIT LOOK]",
        format: "3:4 Vertical",
        resolution: "1000 × 1333 px",
        filename: "public/images/talent/talent-03.jpg",
        purpose: "Smart-casual editorial look."
      },
      {
        id: "talent-04",
        src: "public/images/talent/talent-04.jpg",
        shape: "frame-offset-xs",
        ratioClass: "ratio-1-1",
        label: "[FRAME 04 · RUNWAY / FULL-BODY STANCE]",
        format: "1:1 Square",
        resolution: "1200 × 1200 px",
        filename: "public/images/talent/talent-04.jpg",
        purpose: "Outerwear commercial pose."
      },
      {
        id: "talent-05",
        src: "public/images/talent/talent-05.jpg",
        shape: "frame-lift-sm",
        ratioClass: "ratio-1-1",
        label: "[FRAME 05 · ON-SET / BEHIND THE SCENES]",
        format: "1:1 Square",
        resolution: "1200 × 1200 px",
        filename: "public/images/talent/talent-05.jpg",
        purpose: "Studio commercial portrait."
      },
      {
        id: "talent-06",
        src: "public/images/talent/talent-06.jpg",
        shape: "frame-offset-xs",
        ratioClass: "ratio-4-5",
        label: "[FRAME 06 · BRAND STORYTELLING / REEL]",
        format: "4:5 Vertical",
        resolution: "1200 × 1500 px",
        filename: "public/images/talent/talent-06.jpg",
        purpose: "Full-body seated editorial lookbook."
      },
      {
        id: "talent-07",
        src: "public/images/talent/talent-07.jpg",
        shape: "frame-square-accent",
        ratioClass: "ratio-1-1",
        label: "[FRAME 07 · THEATER / EXPRESSIVE POSE]",
        format: "1:1 Square",
        resolution: "1200 × 1200 px",
        filename: "public/images/talent/talent-07.jpg",
        purpose: "Brown suede editorial look."
      },
      {
        id: "talent-08",
        src: "public/images/talent/talent-08.jpg",
        shape: "frame-lift-xs",
        ratioClass: "ratio-3-4",
        label: "[FRAME 08 · SIGNATURE LOOKBOOK]",
        format: "3:4 Vertical",
        resolution: "1000 × 1333 px",
        filename: "public/images/talent/talent-08.jpg",
        purpose: "Seated studio editorial lookbook."
      }
    ]
  },

  /**
   * SECTION 07 — COLLABORATION
   */
  collaboration: {
    headline: "Let's Build Something Meaningful.",
    supportingText:
      "I'm open to connecting with organizations, brands, institutions, and individuals who share an interest in business, technology, innovation, and meaningful impact.",
    categories: [
      {
        number: "01",
        title: "Corporate & Brand Partnerships",
        detail: "Campaign storytelling, brand ambassadorship, and youth-market digital strategy."
      },
      {
        number: "02",
        title: "Startup & Business Collaboration",
        detail: "Early-stage venture ideation, business development, and MSME ecosystem initiatives."
      },
      {
        number: "03",
        title: "Technology & Innovation Projects",
        detail: "AI productivity workflows, digital transformation concepts, and product marketing."
      },
      {
        number: "04",
        title: "Youth, Education & Community Initiatives",
        detail: "University forums, leadership programs, and cross-cultural youth engagement."
      }
    ]
  }
};
