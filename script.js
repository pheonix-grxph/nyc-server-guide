// Lets CSS hide .reveal elements only when JavaScript is running
document.documentElement.classList.add("js");

/* =========================================================================
   0. TAILWIND THEME CONFIG
   (must run right after the Tailwind CDN script, before the page renders)
   ========================================================================= */
// Guarded so the rest of the app still runs if the Tailwind CDN is blocked or offline
if (window.tailwind) tailwind.config = {
  theme: {
    extend: {
      colors: {
        nyc: {
          cream: "#F7F7F2",
          soft: "#EFF2E8",
          border: "#DCE2D5",
          forest: "#1D3B2A",
          forestDark: "#142A1E",
          forestLight: "#2B563E",
          lime: "#C9E265",
          yellow: "#EBD400",
          emerald: "#1C9C57",
          coral: "#E05A47",
          ink: "#16261D",
          muted: "#54665B"
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Devanagari"', "system-ui", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        mono: ['"JetBrains Mono"', "monospace"]
      }
    }
  }
};

/* =========================================================================
   1. SERVER CONFIGURATION & STORAGE KEYS
   ========================================================================= */
const SERVER_CONFIG = {
  serverId: "1497903477819445318",
  // Welcome invite: used by "Join Server" and by every channel without its own link below
  inviteUrl: "https://discord.gg/5R2yBdRMv",
  // Channel-specific invite links (keyed by the channelId used in SERVER_STRUCTURE)
  channelLinks: {
    CHANNEL_ID_WELCOME: "https://discord.gg/5R2yBdRMv",
    CHANNEL_ID_RULES: "https://discord.gg/not-your-college-1497903477819445318",
    CHANNEL_ID_ROLES: "https://discord.gg/HvuUKK8tW"
  },
  // Optional: set to "./logo.png" if hosting a static image file; leave "" to use the inline SVG logo
  customLogoUrl: ""
};

const STORAGE_KEYS = {
  lang: "nyc_guide_lang",
  checklist: "nyc_guide_checklist_v1",
  i18nPrefix: "nyc_guide_i18n_v10_"
};

/* =========================================================================
   2. INLINE NYC SVG LOGO GENERATOR
   ========================================================================= */
function getNycLogoSvg() {
  if (SERVER_CONFIG.customLogoUrl) {
    return `<img src="${escapeHtml(SERVER_CONFIG.customLogoUrl)}" alt="NYC Logo" class="h-full w-auto object-contain" />`;
  }
  const uid = "nycMask" + Math.random().toString(36).slice(2, 7);
  return `
    <svg viewBox="0 0 210 110" class="h-full w-auto overflow-visible" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="NYC Logo">
      <defs>
        <mask id="${uid}-y">
          <rect width="210" height="110" fill="white" />
          <path d="M104 54 L128 62 L119 69 L126 77 L119 82 L112 74 L106 81 Z" fill="black" stroke="black" stroke-width="5" stroke-linejoin="round" />
        </mask>
        <mask id="${uid}-bulb">
          <rect width="210" height="110" fill="white" />
          <path d="M172 78 L182 67 C185 64 189 67 186 71 C183 74 179 71 182 67 M177 83 L187 72" stroke="black" stroke-width="2.6" stroke-linecap="round" fill="none" />
          <line x1="164" y1="74" x2="177" y2="87" stroke="black" stroke-width="2.8" />
          <line x1="160" y1="79" x2="172" y2="91" stroke="black" stroke-width="2.6" />
        </mask>
      </defs>
      <!-- </> Code Tag above N & Y -->
      <g fill="#EBD400">
        <path d="M46 11 L32 23 L46 35 L51 30 L42 23 L51 16 Z" />
        <rect x="57" y="7" width="7" height="31" rx="3" transform="rotate(-14 57 7)" />
        <path d="M74 10 L88 22 L74 34 L69 29 L78 22 L69 15 Z" />
      </g>
      <!-- Chunky N -->
      <path d="M14 38 L31 37 L44 63 L46 31 L63 40 L63 87 L46 84 L32 58 L28 103 L10 103 Z" fill="#EBD400" />
      <!-- Chunky Y with masked cursor arrow -->
      <path d="M67 35 L89 31 L93 60 L96 28 L119 20 L114 66 L93 99 L63 99 L81 67 Z" fill="#EBD400" mask="url(#${uid}-y)" />
      <!-- Mouse Cursor Arrow -->
      <path d="M105 56 L126 63 L118 69 L124 76 L119 80 L113 73 L107 79 Z" fill="#EBD400" />
      <!-- Chunky C -->
      <path d="M167 38 C168 20 156 17 141 19 C125 22 120 35 119 52 C118 69 124 76 144 76 C163 76 168 65 170 48 L153 49 C152 57 149 60 144 60 C138 60 137 55 138 46 C139 36 142 33 147 33 C152 33 153 36 153 41 Z" fill="#EBD400" />
      <!-- Tilted Lightbulb -->
      <g mask="url(#${uid}-bulb)" fill="#EBD400">
        <circle cx="184" cy="65" r="14" />
        <path d="M172 68 L161 79 L172 90 L183 79 Z" />
        <rect x="157" y="83" width="12" height="6" rx="2.5" transform="rotate(45 157 83)" />
      </g>
    </svg>
  `;
}

function renderBrandLogos() {
  document.querySelectorAll(".nyc-brand-logo").forEach((el) => {
    el.innerHTML = getNycLogoSvg();
  });
}

/* =========================================================================
   3. SUPPORTED LANGUAGES (EN, HI, HINGLISH + 8 CURATED FOREIGN LANGUAGES)
   ========================================================================= */
const FOREIGN_LANGUAGES = [
  { code: "es", name: "Spanish", native: "Español", short: "ES" },
  { code: "fr", name: "French", native: "Français", short: "FR" },
  { code: "de", name: "German", native: "Deutsch", short: "DE" },
  { code: "ja", name: "Japanese", native: "日本語", short: "JA" },
  { code: "ko", name: "Korean", native: "한국어", short: "KO" },
  { code: "zh-CN", name: "Mandarin", native: "中文", short: "ZH" },
  { code: "pt", name: "Portuguese", native: "Português", short: "PT" },
  { code: "ru", name: "Russian", native: "Русский", short: "RU" }
];

const VALID_LANG_CODES = new Set(["en", "hi", "hinglish", ...FOREIGN_LANGUAGES.map((l) => l.code)]);

/* =========================================================================
   4. SERVER STRUCTURE (9 CATEGORIES, 39 CHANNELS, ROLES, COMMANDS)
   ========================================================================= */
const SERVER_STRUCTURE = {
  onboardingSteps: [
    { id: "step-rules", channelName: "rules", channelId: "CHANNEL_ID_RULES" },
    { id: "step-verify", channelName: "verification", channelId: "CHANNEL_ID_VERIFICATION" },
    { id: "step-roles", channelName: "get-your-roles", channelId: "CHANNEL_ID_ROLES" },
    { id: "step-intro", channelName: "introductions", channelId: "CHANNEL_ID_INTRO" }
  ],
  categories: [
    {
      id: "cat-stages",
      icon: "🎙️",
      channels: [
        { id: "ch-stage", name: "Stage", emoji: "🎙️", type: "stage", access: "public", channelId: "CHANNEL_ID_STAGE", tags: ["live", "ama", "workshop", "townhall"] },
        { id: "ch-events-bs", name: "Events Beyond Sigma", emoji: "🎙️", type: "stage", access: "role-gated", channelId: "CHANNEL_ID_EVENTS_BS", tags: ["beyond sigma", "cohort", "live", "session"] }
      ]
    },
    {
      id: "cat-entry",
      icon: "🦢",
      channels: [
        { id: "ch-rules", name: "rules", emoji: "🦢", type: "text", access: "public", channelId: "CHANNEL_ID_RULES", tags: ["guidelines", "conduct", "safety"] },
        { id: "ch-welcome", name: "welcome", emoji: "🦢", type: "text", access: "public", channelId: "CHANNEL_ID_WELCOME", tags: ["join", "arrivals", "new"] },
        { id: "ch-how-to-verify", name: "how-to-verify", emoji: "🦢", type: "text", access: "public", channelId: "CHANNEL_ID_HOW_TO_VERIFY", tags: ["verify", "guide", "tutorial", "help"] },
        { id: "ch-verification", name: "verification", emoji: "🦢", type: "text", access: "public", channelId: "CHANNEL_ID_VERIFICATION", tags: ["verify", "unlock", "mr bot", "notyourcollege"] },
        { id: "ch-general-chat", name: "general-chat", emoji: "🦢", type: "text", access: "public", channelId: "CHANNEL_ID_GENERAL_CHAT", tags: ["chat", "lobby", "newbies"] },
        { id: "ch-get-your-roles", name: "get-your-roles", emoji: "🦢", type: "text", access: "public", channelId: "CHANNEL_ID_ROLES", tags: ["roles", "tech lab", "pings", "year"] }
      ]
    },
    {
      id: "cat-announcements",
      icon: "🪐",
      channels: [
        { id: "ch-server-updates", name: "server-updates", emoji: "🪐", type: "text", access: "public", channelId: "CHANNEL_ID_SERVER_UPDATES", tags: ["news", "changelog", "events"] },
        { id: "ch-harsh-updates", name: "harsh-bhaiya-updates", emoji: "🪐", type: "text", access: "public", channelId: "CHANNEL_ID_HARSH_UPDATES", tags: ["founder", "harsh", "announcements"] },
        { id: "ch-youtube", name: "youtube-uploads", emoji: "🪐", type: "text", access: "public", channelId: "CHANNEL_ID_YT", tags: ["youtube", "videos", "tutorials"] },
        { id: "ch-side-quest", name: "side-quest-updates", emoji: "🪐", type: "text", access: "public", channelId: "CHANNEL_ID_SIDE_QUEST", tags: ["challenges", "events", "competitions"] }
      ]
    },
    {
      id: "cat-beyond-sigma",
      icon: "🌟",
      channels: [
        { id: "ch-course-ann", name: "course-announcement", emoji: "🌟", type: "text", access: "role-gated", channelId: "CHANNEL_ID_COURSE_ANN", tags: ["beyond sigma", "cohort", "schedule"] },
        { id: "ch-course-chat", name: "course-chat", emoji: "🌟", type: "text", access: "role-gated", channelId: "CHANNEL_ID_COURSE_CHAT", tags: ["beyond sigma", "doubts", "students"] },
        { id: "ch-find-teams", name: "find-teams", emoji: "🌟", type: "text", access: "role-gated", channelId: "CHANNEL_ID_FIND_TEAMS", tags: ["squad", "hackathon", "teammates"] },
        { id: "ch-teams-hub", name: "teams-hub", emoji: "🌟", type: "forum", access: "role-gated", channelId: "CHANNEL_ID_TEAMS_HUB", tags: ["squad", "showcase", "projects"] },
        { id: "ch-create-team-vc", name: "Create Team VC", emoji: "🪄", type: "voice", access: "role-gated", channelId: "CHANNEL_ID_TEAM_VC", tags: ["voice", "squad", "call"] },
        { id: "ch-create-vc-bs", name: "Create VC", emoji: "🪄", type: "voice", access: "role-gated", channelId: "CHANNEL_ID_BS_VC", tags: ["voice", "study", "cohort"] }
      ]
    },
    {
      id: "cat-community",
      icon: "☄️",
      channels: [
        { id: "ch-general", name: "general", emoji: "☄️", type: "text", access: "public", channelId: "CHANNEL_ID_GENERAL", tags: ["hangout", "chat", "college"] },
        { id: "ch-media", name: "media", emoji: "☄️", type: "text", access: "public", channelId: "CHANNEL_ID_MEDIA", tags: ["memes", "screenshots", "setup", "art"] },
        { id: "ch-projects", name: "projects-section", emoji: "☄️", type: "forum", access: "public", channelId: "CHANNEL_ID_PROJECTS", tags: ["showcase", "github", "feedback", "portfolio"] },
        { id: "ch-opportunity", name: "opportunity", emoji: "☄️", type: "text", access: "public", channelId: "CHANNEL_ID_OPPORTUNITY", tags: ["internships", "hackathons", "jobs", "open source"] },
        { id: "ch-introductions", name: "introductions", emoji: "☄️", type: "forum", access: "public", channelId: "CHANNEL_ID_INTRO", tags: ["intro", "networking", "bio"] },
        { id: "ch-profiles", name: "profiles", emoji: "☄️", type: "forum", access: "public", channelId: "CHANNEL_ID_PROFILES", tags: ["card", "mr bot", "github", "socials"] }
      ]
    },
    {
      id: "cat-tech-lab",
      icon: "🍁",
      channels: [
        { id: "ch-web-app", name: "web-and-app-dev", emoji: "🍁", type: "text", access: "role-gated", channelId: "CHANNEL_ID_WEB_APP", tags: ["react", "nextjs", "flutter", "backend", "frontend"] },
        { id: "ch-game-dev", name: "game-dev", emoji: "🍁", type: "text", access: "role-gated", channelId: "CHANNEL_ID_GAME_DEV", tags: ["unity", "unreal", "godot", "shaders"] },
        { id: "ch-ai-ml", name: "ai-ml-ds", emoji: "🍁", type: "text", access: "role-gated", channelId: "CHANNEL_ID_AI_ML", tags: ["python", "pytorch", "llm", "data science"] },
        { id: "ch-cyber", name: "cybersecurity", emoji: "🍁", type: "text", access: "role-gated", channelId: "CHANNEL_ID_CYBER", tags: ["ctf", "infosec", "pentesting", "linux"] },
        { id: "ch-robotics", name: "robotics", emoji: "🍁", type: "text", access: "role-gated", channelId: "CHANNEL_ID_ROBOTICS", tags: ["ros", "arduino", "mechatronics", "bots"] },
        { id: "ch-iot", name: "iot-and-embedded-systems", emoji: "🍁", type: "text", access: "role-gated", channelId: "CHANNEL_ID_IOT", tags: ["esp32", "raspberry pi", "firmware", "hardware"] }
      ]
    },
    {
      id: "cat-extras",
      icon: "⚡",
      channels: [
        { id: "ch-bot-terminal", name: "bot-terminal", emoji: "☄️", type: "text", access: "public", channelId: "CHANNEL_ID_BOT_TERM", tags: ["commands", "rank", "daily", "mr bot"] },
        { id: "ch-level-ups", name: "level-ups", emoji: "☄️", type: "text", access: "public", channelId: "CHANNEL_ID_LEVEL_UPS", tags: ["xp", "levels", "milestones"] }
      ]
    },
    {
      id: "cat-voice-hub",
      icon: "🎧",
      channels: [
        { id: "ch-lobby", name: "Lobby", emoji: "⚓", type: "voice", access: "public", channelId: "CHANNEL_ID_LOBBY", tags: ["voice", "chill", "hangout"] },
        { id: "ch-music-1", name: "Music 1", emoji: "🎸", type: "voice", access: "public", channelId: "CHANNEL_ID_MUSIC1", tags: ["music", "lofi", "study"] },
        { id: "ch-music-2", name: "Music 2", emoji: "🎺", type: "voice", access: "public", channelId: "CHANNEL_ID_MUSIC2", tags: ["music", "chill", "jam"] },
        { id: "ch-create-vc", name: "Create Your VC", emoji: "🪄", type: "voice", access: "public", channelId: "CHANNEL_ID_CREATE_VC", tags: ["temp vc", "study room", "custom"] }
      ]
    },
    {
      id: "cat-support",
      icon: "🎟️",
      channels: [
        { id: "ch-get-support", name: "get-support", emoji: "🎟️", type: "text", access: "public", channelId: "CHANNEL_ID_SUPPORT", tags: ["ticket", "help", "mod", "issue"] },
        { id: "ch-feedback", name: "feedback", emoji: "🎟️", type: "text", access: "public", channelId: "CHANNEL_ID_FEEDBACK", tags: ["suggestions", "ideas", "improve"] },
        { id: "ch-site-bugs", name: "nyc-site-bugs-and-feedback", emoji: "☄️", type: "forum", access: "public", channelId: "CHANNEL_ID_SITE_BUGS", tags: ["website", "bug report", "notyourcollege"] }
      ]
    }
  ],
  finderIntents: [
    { id: "intent-verify", icon: "✅", channels: ["ch-verification", "ch-how-to-verify"] },
    { id: "intent-coding", icon: "💻", channels: ["ch-web-app", "ch-ai-ml", "ch-cyber", "ch-get-your-roles"] },
    { id: "intent-project", icon: "🚀", channels: ["ch-projects", "ch-profiles"] },
    { id: "intent-opportunity", icon: "💼", channels: ["ch-opportunity", "ch-side-quest"] },
    { id: "intent-voice", icon: "🎧", channels: ["ch-create-vc", "ch-lobby", "ch-music-1"] },
    { id: "intent-bot", icon: "🤖", channels: ["ch-bot-terminal", "ch-level-ups"] },
    { id: "intent-support", icon: "🎟️", channels: ["ch-get-support", "ch-site-bugs", "ch-feedback"] }
  ],
  roles: {
    executive: {
      owner: { id: "not-your-owner", name: "Not Your Owner", color: "#F1C40F" },
      coreLeaders: [
        { id: "not-your-server-manager", name: "Not Your Server Manager", color: "#E91E63" },
        { id: "not-your-founder", name: "Not Your Founder", color: "#E91E63" },
        { id: "not-your-sensei", name: "Not Your Sensei", color: "#00BCD4" },
        { id: "not-your-community-manager", name: "Not Your Community Manager", color: "#9B59B6" },
        { id: "not-your-manager", name: "Not Your Manager", color: "#A2C2F8" }
      ],
      umbrella: { id: "team-nyc", name: "Team NYC", color: "#B9BBBE" }
    },
    departments: [
      {
        id: "dept-mod",
        headerRole: { id: "moderation-department", name: "Moderation Department", color: "#E91E63" },
        icon: "🛡️",
        ladder: [
          { id: "not-your-head-mod", name: "Not Your Head Mod", color: "#E91E63", tier: "Head" },
          { id: "not-your-mod", name: "Not Your Mod", color: "#E91E63", tier: "Core" },
          { id: "not-your-mod-trainee", name: "Not Your Mod Trainee", color: "#FF8C00", tier: "Trainee" },
          { id: "not-your-mod-applicant", name: "Not Your Mod Applicant", color: "#B9BBBE", tier: "Applicant" }
        ]
      },
      {
        id: "dept-event",
        headerRole: { id: "event-department", name: "Event Department", color: "#B9BBBE" },
        icon: "🎉",
        ladder: [
          { id: "not-your-head-event-manager", name: "Not Your Head Event Manager", color: "#00FF00", tier: "Head" },
          { id: "not-your-event-manager", name: "Not Your Event Manager", color: "#00FF00", tier: "Core" },
          { id: "not-your-event-trainee", name: "Not Your Event Trainee", color: "#FF8C00", tier: "Trainee" },
          { id: "not-your-event-applicant", name: "Not Your Event Applicant", color: "#B9BBBE", tier: "Applicant" }
        ]
      },
      {
        id: "dept-mentor",
        headerRole: { id: "mentor-department", name: "Mentor Department", color: "#00E5FF" },
        icon: "🧠",
        ladder: [
          { id: "not-your-mentor", name: "Not Your Mentor", color: "#00E5FF", tier: "Core" },
          { id: "not-your-trainee", name: "Not Your Trainee", color: "#FFFFFF", tier: "Trainee" }
        ]
      }
    ],
    courseAndSpecial: [
      { id: "not-your-pal", name: "Not Your Pal", color: "#10B981" },
      { id: "the-honored-one", name: "The Honored One", color: "#9C27B0" },
      { id: "verified-cp", name: "Verified Competitive Programer", color: "#E67E22" },
      { id: "server-booster", name: "Server Booster", color: "#D946EF" },
      { id: "birthday", name: "Birthday !!!", color: "#FF6EC7" }
    ],
    techLab: [
      { id: "web-app-dev", name: "Web & App Dev", color: "#2ECC71" },
      { id: "game-dev", name: "Game Dev", color: "#0000FF" },
      { id: "ai-ml-ds", name: "AI, ML & Data Science", color: "#E67E22" },
      { id: "cybersecurity", name: "CyberSecurity", color: "#C27C0E" },
      { id: "robotics", name: "Robotics", color: "#E67E22" },
      { id: "iot-embedded", name: "IoT & Embedded Systems", color: "#E67E22" }
    ],
    academic: [
      { id: "pre-1st-year", name: "Pre-1st Year", color: "#2E8B57" },
      { id: "1st-year", name: "1st Year Student", color: "#2E8B57" },
      { id: "2nd-year", name: "2nd Year Student", color: "#2E8B57" },
      { id: "3rd-year", name: "3rd Year Student", color: "#2E8B57" },
      { id: "4th-year", name: "4th Year Student", color: "#2E8B57" },
      { id: "masters", name: "Masters", color: "#2E8B57" },
      { id: "working-pro", name: "Working Professional", color: "#2E8B57" }
    ],
    pingsAndIdentity: [
      { id: "event-ping", name: "Event Ping", color: "#607D8B" },
      { id: "announcement-ping", name: "Announcement Ping", color: "#607D8B" },
      { id: "youtube-ping", name: "YouTube Ping", color: "#607D8B" },
      { id: "not-your-gal", name: "Not Your Gal", color: "#FF6EC7" },
      { id: "not-your-guy", name: "Not Your Guy", color: "#2979FF" }
    ]
  },
  /* Member-facing Mr. Bot Commands (Moderation & Security excluded) */
  botCommandCategories: [
    {
      id: "cmdcat-teams",
      icon: "🛡️",
      commands: [
        {
          id: "cmd-myteam",
          syntax: "/myteam [overview|thread|post]",
          aliases: ["!myteam"],
          copyText: "/myteam overview",
          demoChannel: "# ☄️ | bot-terminal",
          demoInput: "/myteam overview",
          demoEmbed: {
            title: "🏆 ┃ NexaForge",
            description: "• **Status:** `FULL` • **Capacity:** `5/5` • **Leader:** @Aarav",
            sections: [
              {
                heading: "🎯 Goal",
                text: "To build a diverse, supportive, and ambitious community where people come together to share knowledge, exchange ideas, develop new skills, explore opportunities, collaborate on projects, and achieve personal and professional growth. Our goal is to learn together, create together, and succeed together."
              },
              {
                heading: "📜 Description",
                text: "🚀 **Welcome to NexaForge**\n\nWe're a community of curious minds, creative thinkers, ambitious learners, and passionate individuals who believe in growing together.\n\n**We're looking for:**\n💡 Creative thinkers and idea generators\n💻 Tech enthusiasts and developers\n📚 Learners and knowledge seekers\n💼 Entrepreneurs and business-minded people\n🎨 Designers, creators, and innovators\n🤝 Friendly, active, and supportive members\n\n**What we believe in:**\n• Collaboration over competition.\n• Sharing knowledge without hesitation.\n• Respecting everyone's ideas.\n• Learning from mistakes and improving.\n• Turning possibilities into achievements.\n\nWhether you're a beginner, experienced professional, or simply someone with big dreams, there's a place for you here."
              }
            ]
          }
        },
        {
          id: "cmd-jointeam",
          syntax: "/jointeam [teamname]",
          aliases: ["/team join [teamname]", "!jointeam"],
          copyText: "/jointeam",
          demoChannel: "# 🌟 | find-teams",
          demoInput: "/jointeam ByteBuilders",
          demoEmbed: {
            title: "📨 Squad Join Request Sent",
            lines: ["Target Squad: ByteBuilders (3/4 slots)", "✅ The squad leader has been notified to approve your request."],
            footer: "Mr. Bot • Recruiting Selector"
          }
        },
        {
          id: "cmd-team-invite",
          syntax: "/team invite <user>",
          aliases: ["!team invite"],
          copyText: "/team invite @",
          demoChannel: "# ☄️ | bot-terminal",
          demoInput: "/team invite @RohanDev",
          demoEmbed: {
            title: "✉️ Squad Invitation Dispatched",
            lines: ["Invited: @RohanDev to ByteBuilders", "⏳ Waiting for member confirmation via DM."],
            footer: "Mr. Bot • Squad Management"
          }
        },
        {
          id: "cmd-findmember",
          syntax: "/team findmember",
          aliases: ["/findmember"],
          copyText: "/findmember",
          demoChannel: "# 🌟 | find-teams",
          demoInput: "/findmember",
          demoEmbed: {
            title: "🔎 Free Agents Seeking a Squad",
            lines: ["1. @Ananya — React, Node.js, UI/UX (2nd Year)", "2. @Arnav — Python, PyTorch, FastAPI (1st Year)", "3. @Devika — Flutter, Firebase (2nd Year)"],
            footer: "Mr. Bot • Use /team invite <user> to recruit"
          }
        },
        {
          id: "cmd-findteam",
          syntax: "/team findteam",
          aliases: ["/findteam"],
          copyText: "/findteam",
          demoChannel: "# 🌟 | find-teams",
          demoInput: "/findteam",
          demoEmbed: {
            title: "🚀 Recruiting Squads (Open Slots)",
            lines: ["• ByteBuilders — 1 slot left (Need Backend)", "• NeuralNinjas — 2 slots left (AI/ML Track)", "• PixelForge — 1 slot left (Game Dev)"],
            footer: "Mr. Bot • Use /jointeam <name> to apply"
          }
        },
        {
          id: "cmd-team-tag",
          syntax: "/team tag <teamname>",
          aliases: ["/tag <teamname>"],
          copyText: "/tag ",
          demoChannel: "# ☄️ | bot-terminal",
          demoInput: "/tag ByteBuilders",
          demoEmbed: {
            title: "🏷️ Squad Showcase Card — ByteBuilders",
            lines: ["Stack: Next.js, TypeScript, Supabase", "Projects Shipped: 2 • Hackathon Wins: 1"],
            footer: "Mr. Bot • Squad Showcase"
          }
        },
        {
          id: "cmd-team-icon",
          syntax: "/team icon <image>",
          aliases: [],
          copyText: "/team icon",
          demoChannel: "# ☄️ | bot-terminal",
          demoInput: "/team icon squad_logo.png",
          demoEmbed: {
            title: "🎨 Squad Icon Updated",
            lines: ["✅ Custom icon saved for ByteBuilders.", "Visible across /myteam and /tag showcase cards."],
            footer: "Mr. Bot • Leader Customizer"
          }
        }
      ]
    },
    {
      id: "cmdcat-progression",
      icon: "🏆",
      commands: [
        {
          id: "cmd-profile-view",
          syntax: "/profile view [user]",
          aliases: ["!profile"],
          copyText: "/profile view",
          demoChannel: "# ☄️ | bot-terminal",
          demoInput: "/profile view @You",
          demoEmbed: {
            title: "🪪 Member Profile Card — @You",
            lines: ["Level 14 • 4,820 XP • Voice Time: 18h 40m", "Badges: Verified NYC, Web & App Dev, 2nd Year", "Links: GitHub • LinkedIn • Portfolio"],
            footer: "Mr. Bot • Progression & Identity"
          }
        },
        {
          id: "cmd-profile-banner",
          syntax: "/profile updatebanner <image>",
          aliases: [],
          copyText: "/profile updatebanner",
          demoChannel: "# ☄️ | bot-terminal",
          demoInput: "/profile updatebanner nyc_banner.png",
          demoEmbed: {
            title: "🖼️ Profile Banner Updated",
            lines: ["✅ Your custom showcase banner is now live on #profiles and /profile view!"],
            footer: "Mr. Bot • Identity Customizer"
          }
        },
        {
          id: "cmd-daily",
          syntax: "/daily",
          aliases: ["!daily", "!d"],
          copyText: "!d",
          demoChannel: "# ☄️ | bot-terminal",
          demoInput: "!d",
          demoEmbed: {
            title: "Daily Reward",
            description: "Claimed 50 XP!",
            fields: [
              { name: "Total Streak", value: "🔥 **1 days**" },
              { name: "Cycle Progress", value: "Day **1** of **7** (Cycle #1)" },
              { name: "XP Earned", value: "+50 XP" }
            ]
          }
        },
        {
          id: "cmd-rank",
          syntax: "/rank [user]",
          aliases: ["!rank", "!r"],
          copyText: "!r",
          demoChannel: "# ☄️ | bot-terminal",
          demoInput: "!r",
          // Sample values only
          demoEmbed: {
            rankCard: { handle: "@aarav.codes", level: 14, xp: "620", xpMax: "1.5K", rank: 37, progress: 41 }
          }
        },
        {
          id: "cmd-leaderboard",
          syntax: "!lb",
          aliases: ["!leaderboard", "/leaderboard"],
          copyText: "!lb",
          demoChannel: "# ☄️ | bot-terminal",
          demoInput: "!lb",
          // Sample data only — every name and handle here is made up.
          demoEmbed: {
            title: "Not Your College",
            board: {
              views: [
                {
                  key: "points", icon: "⭐", label: "Sigma Points",
                  rows: [
                    { name: "Kunal", handle: "kunal404", level: 18, value: "172 Sigma Points" },
                    { name: "Myra", handle: "myra.ux", level: 3, value: "141 Sigma Points" },
                    { name: "Sana", handle: "sana.cloud", level: 9, value: "118 Sigma Points" },
                    { name: "Rohan Dev", handle: "rohandev_07", level: 21, value: "104 Sigma Points" },
                    { name: "Vihaan_ai", handle: "vihaan_ai", level: 6, value: "97 Sigma Points" },
                    { name: "Tanya </>", handle: "tanya.js", level: 16, value: "92 Sigma Points" },
                    { name: "Arjun", handle: "arjun_cp", level: 11, value: "88 Sigma Points" },
                    { name: "Dev Sharma", handle: "devsharma.exe", level: 14, value: "84 Sigma Points" },
                    { name: "Riya", handle: "riya_writes", level: 12, value: "81 Sigma Points" },
                    { name: "Ishaan", handle: "ishaan_dsa", level: 20, value: "77 Sigma Points" }
                  ]
                },
                {
                  key: "level", icon: "🏆", label: "Level",
                  rows: [
                    { name: "Aarav", handle: "aarav.codes", xp: "2,412.5 XP", value: "LVL: 24", progress: 82 },
                    { name: "Priya", handle: "priya_builds", xp: "2,236.8 XP", value: "LVL: 23", progress: 74 },
                    { name: "Zoya", handle: "zoya.ml", xp: "140 XP", value: "LVL: 23", progress: 6 },
                    { name: "Rohan Dev", handle: "rohandev_07", xp: "1,604.2 XP", value: "LVL: 21", progress: 61 },
                    { name: "Ishaan", handle: "ishaan_dsa", xp: "1,871 XP", value: "LVL: 20", progress: 68 },
                    { name: "Neha K", handle: "nehak_designs", xp: "1,688.4 XP", value: "LVL: 20", progress: 57 },
                    { name: "Kunal", handle: "kunal404", xp: "1,220.6 XP", value: "LVL: 18", progress: 44 },
                    { name: "Tanya </>", handle: "tanya.js", xp: "602.3 XP", value: "LVL: 16", progress: 23 },
                    { name: "Dev Sharma", handle: "devsharma.exe", xp: "511.7 XP", value: "LVL: 14", progress: 20 },
                    { name: "Riya", handle: "riya_writes", xp: "744.1 XP", value: "LVL: 12", progress: 31 }
                  ]
                },
                {
                  key: "voice", icon: "🎙️", label: "Voice Time",
                  rows: [
                    { name: "Priya", handle: "priya_builds", level: 23, value: "19204 mins voice" },
                    { name: "Aarav", handle: "aarav.codes", level: 24, value: "17388 mins voice" },
                    { name: "Neha K", handle: "nehak_designs", level: 20, value: "16012 mins voice" },
                    { name: "Zoya", handle: "zoya.ml", level: 23, value: "15540 mins voice" },
                    { name: "Ishaan", handle: "ishaan_dsa", level: 20, value: "13877 mins voice" },
                    { name: "Arjun", handle: "arjun_cp", level: 11, value: "12960 mins voice" },
                    { name: "Sana", handle: "sana.cloud", level: 9, value: "12415 mins voice" },
                    { name: "Vihaan_ai", handle: "vihaan_ai", level: 6, value: "11730 mins voice" },
                    { name: "Kunal", handle: "kunal404", level: 18, value: "10652 mins voice" },
                    { name: "Dev Sharma", handle: "devsharma.exe", level: 14, value: "10088 mins voice" }
                  ]
                },
                {
                  key: "messages", icon: "💬", label: "Messages",
                  rows: [
                    { name: "Aarav", handle: "aarav.codes", level: 24, value: "25812 messages" },
                    { name: "Zoya", handle: "zoya.ml", level: 23, value: "17240 messages" },
                    { name: "Rohan Dev", handle: "rohandev_07", level: 21, value: "16105 messages" },
                    { name: "Riya", handle: "riya_writes", level: 12, value: "13660 messages" },
                    { name: "Priya", handle: "priya_builds", level: 23, value: "10322 messages" },
                    { name: "Tanya </>", handle: "tanya.js", level: 16, value: "8917 messages" },
                    { name: "Ishaan", handle: "ishaan_dsa", level: 20, value: "7745 messages" },
                    { name: "Kunal", handle: "kunal404", level: 18, value: "7490 messages" },
                    { name: "Neha K", handle: "nehak_designs", level: 20, value: "7311 messages" },
                    { name: "Myra", handle: "myra.ux", level: 3, value: "7064 messages" }
                  ]
                }
              ]
            }
          }
        },
        {
          id: "cmd-privacy",
          syntax: "/settings privacy <option>",
          aliases: ["!settings"],
          copyText: "/settings privacy",
          demoChannel: "# ☄️ | bot-terminal",
          demoInput: "/settings privacy hide-leaderboard",
          demoSuggestions: {
            prefix: "/settings privacy",
            options: [
              { name: "/settings privacy export-my-data", desc: "Get a copy of all your stored data" },
              { name: "/settings privacy hide-leaderboard", desc: "Hide yourself from public leaderboards" },
              { name: "/settings privacy hide-profile", desc: "Hide your profile from /profile lookups" },
              { name: "/settings privacy delete-my-data", desc: "Permanently delete all your progression data" },
              { name: "/settings privacy disable-xp", desc: "Stop earning XP from your messages" },
              { name: "/settings privacy enable-xp", desc: "Start earning XP from your messages again" },
              { name: "/settings privacy show-leaderboard", desc: "Show yourself on public leaderboards" },
              { name: "/settings privacy show-profile", desc: "Make your profile visible to others" }
            ]
          },
          demoEmbed: {
            title: "Hidden From Leaderboards",
            description: "You will no longer appear on public leaderboards.",
            accent: "#F0B232",
            ephemeral: true
          }
        },
        {
          id: "cmd-notifications",
          syntax: "/settings notifications <disable-levelup|enable-levelup>",
          aliases: [],
          copyText: "/settings notifications",
          demoChannel: "# ☄️ | bot-terminal",
          demoInput: "/settings notifications enable-levelup",
          demoEmbed: {
            title: "Level-Up Notifications Enabled",
            description: "You will be pinged when you level up.",
            accent: "#23A55A",
            ephemeral: true
          },
          demoVariants: [
            {
              demoInput: "/settings notifications enable-levelup",
              demoEmbed: { title: "Level-Up Notifications Enabled", description: "You will be pinged when you level up.", accent: "#23A55A", ephemeral: true }
            },
            {
              demoInput: "/settings notifications disable-levelup",
              demoEmbed: { title: "Level-Up Notifications Disabled", description: "You will no longer be pinged when you level up.", accent: "#F0B232", ephemeral: true }
            }
          ]
        }
      ]
    },
    {
      id: "cmdcat-voice",
      icon: "🎙️",
      commands: [
        {
          id: "cmd-voice-panel",
          syntax: "/voice controlpanel",
          aliases: ["!voice controlpanel"],
          copyText: "/voice controlpanel",
          demoChannel: "# 🪄 | Create Your VC",
          demoInput: "/voice controlpanel",
          demoEmbed: {
            title: "🎛️ Voice Room Control Panel",
            lines: ["Room: Study Sprint (2/6 users) • Status: Unlocked", "[ 🔒 Lock ]  [ ✏️ Rename ]  [ 👥 Limit ]  [ ➕ Trust ]"],
            footer: "Mr. Bot • 1-Click Temporary VC Controls"
          }
        },
        {
          id: "cmd-voice-manage",
          syntax: "/voice <name|limit|privacy|kick|trust|untrust|block|transfer|claim|region|chat>",
          aliases: [],
          copyText: "/voice limit 4",
          demoChannel: "# 🪄 | Create Your VC",
          demoInput: "/voice name DSA Grind • limit: 4",
          demoEmbed: {
            title: "🔊 Temporary VC Updated",
            lines: ["Name: DSA Grind • User Limit: 4", "Privacy: Trusted members & friends can join."],
            footer: "Mr. Bot • Voice Utilities"
          }
        },
        {
          id: "cmd-serverinfo",
          syntax: "/serverinfo",
          aliases: ["!serverinfo", "!si"],
          copyText: "/serverinfo",
          demoChannel: "# ☄️ | bot-terminal",
          demoInput: "/serverinfo",
          // Sample values only: placeholder ID, rounded counts, example date
          demoEmbed: {
            title: "🏰 Not Your College",
            subtitle: "Server Identity & Core Telemetry",
            thumbnail: "server",
            dividers: true,
            sections: [
              {
                heading: "👑 Ownership & Creation",
                text: "• **Server Owner:** @NotYourCollege (`server_owner`)\n• **Server ID:** `123456789012345678`\n• **Created On:** `Sunday, 1 March, 2026 12:00` (`9 months ago`)\n• **Description:** *Not Your College Learn, build, and grow with people who are actually doing something.*"
              },
              {
                heading: "👥 Population & Architecture",
                text: "• **Total Members:** `15,000+` members\n• **Channels (600+ total):** `40+` Text • `10+` Voice • `8+` Forum • `10+` Categories • `500+` Threads\n• **Server Roles:** `50+` roles\n• **Custom Emojis & Stickers:** `200+` emojis • `25+` stickers"
              },
              {
                heading: "🛡️ Boosts & Security Posture",
                text: "• **Server Boost Status:** Level 1 (`5+` boosts)\n• **Verification Level:** `Low (Verified Email)`\n• **Emergency Raid Mode:** 🟢 **Standby (Normal)**\n• **Security Audit Log:** <#📁 | audit-logs>"
              }
            ]
          }
        },
        {
          id: "cmd-help",
          syntax: "/help [category]",
          aliases: ["!help", "!h"],
          copyText: "/help",
          demoChannel: "# ☄️ | bot-terminal",
          demoInput: "/help",
          demoEmbed: {
            title: "Command & Sentinel Guide",
            subtitle: "Viewing as: **Member** | Guild Prefix: `!`",
            thumbnail: "bot",
            description: "• **Prefix Commands:** Type `!<cmd>` (e.g. `!help`, `!rank`, `!myteam`)\n• **Slash Commands:** Type `/` to view interactive Discord parameter menus",
            helpCatalog: true,
            dividers: true,
            ephemeral: true
          }
        }
      ]
    }
  ]
};

/* =========================================================================
   5. MULTILINGUAL DICTIONARIES (EN, HI, HINGLISH)
   ========================================================================= */
const I18N = {
  en: {
    modal: {
      title: "Choose your preferred language",
      subtitle: "Read the entire Not Your College Discord Server Guide in the language you're most comfortable with.",
      otherBtn: "Select another language (8 Foreign Languages)",
      foreignHeading: "Foreign Languages",
      searchPlaceholder: "Search Spanish, French, Japanese, Korean..."
    },
    nav: {
      startHere: "Start Here",
      verify: "Verify",
      channels: "Channels",
      finder: "Finder",
      roles: "Roles",
      commands: "Commands",
      faq: "FAQ",
      joinServer: "Join Server",
      website: "Website",
      menu: "Menu",
      close: "Close",
      cardNycTitle: "Not Your College",
      cardNycDesc: "Videos & the people behind NYC.",
      cardServerTitle: "NYC Server",
      cardServerDesc: "Start here, verify your account & master Mr. Bot.",
      cardInfoTitle: "Information",
      cardInfoDesc: "Channel finder, full directory, roles & Discord basics.",
      cardHelpTitle: "Help & Support",
      cardHelpDesc: "Open a support ticket or check quick answers."
    },
    hero: {
      ctaExplore: "Explore What's Inside",
      newToDiscord: "New to Discord? Learn the basics first →",
      scrollCue: "Scroll to explore",
      ctaWebsite: "Visit Website",
      pill: "Official Onboarding & Channel Directory • 15,000+ Members",
      badgeYou: "New Member",
      badgeMentor: "15k+ Builders",
      titleTop: "Navigate Not Your College",
      titleBottom: "like a builder from day one.",
      subtitle: "Find out how to verify your account, pick your Tech Lab roles, explore all 39 channels across 9 categories, and master Mr. Bot commands in minutes.",
      ctaDirectory: "Explore Channels",
      ctaVerify: "How to Verify",
      statMembers: "Community Members",
      statChannels: "Active Channels",
      statTracks: "Tech Lab Tracks",
      statSubs: "YouTube Subscribers"
    },
    onboarding: {
      badge: "First 2 Minutes",
      headingPrefix: "Start Here",
      headingAccent: "quick-start checklist.",
      progressLabel: "Progress",
      openChannel: "Open",
      steps: {
        "step-rules": { title: "Read Server Rules", desc: "Check #rules for community guidelines, zero-spam policies, and respectful conduct." },
        "step-verify": { title: "Verify with NYC", desc: "Link your Discord account in #verification using Mr. Bot to unlock the full server." },
        "step-roles": { title: "Pick Your Roles", desc: "Visit #get-your-roles to select your Tech Lab tracks, college year, and ping preferences." },
        "step-intro": { title: "Introduce Yourself", desc: "Drop your intro in #introductions and check your auto-created card in #profiles." }
      }
    },
    verify: {
      shotLabel: "What you'll see in #verification",
      videoLabel: "See the full flow, step by step",
      badge: "Step-by-Step Verification",
      headingPrefix: "How to Verify",
      headingAccent: "with Not Your College.",
      subtitle: "Linking your Discord account with your notyourcollege.com profile unlocks full server access, gives you the Not Your Pal role, and automatically creates your showcase card in #profiles.",
      openBtn: "Open #verification ↗",
      perkTitle: "Automatic #profiles Card",
      perkDesc: "Once verified, Mr. Bot automatically generates your personal card in #profiles where you can edit your bio, tags, banner, and GitHub/Instagram links.",
      helpTitle: "Stuck during verification?",
      helpDesc: "Check the visual guide in #how-to-verify or click the 'Verification Support' button inside #verification to reach our moderation team.",
      steps: [
        { num: "01", title: "Click 'Verify with NYC'", desc: "Open #verification and click the green 'Verify with NYC' button under the welcome embed." },
        { num: "02", title: "Open Mr. Bot's Link", desc: "Mr. Bot replies privately with an 'Account Verification' card. Click 'Verify Account ↗'." },
        { num: "03", title: "Sign In on Website", desc: "Sign in to your notyourcollege.com account, review your details, and click 'Verify with NYC →'." },
        { num: "04", title: "Return to Discord", desc: "Once 'Verification complete' appears, click 'Return to Discord'—all channels & roles unlock instantly." }
      ]
    },
    directory: {
      badge: "Channel Directory",
      headingPrefix: "All 39 Channels",
      headingAccent: "across 9 categories.",
      expandAll: "Expand All",
      collapseAll: "Collapse All",
      searchPlaceholder: "Search channels, topics, or keywords (e.g., projects, react, support)...",
      allCategories: "All Categories (9)",
      resetBtn: "Reset",
      emptyTitle: "No matching channels found",
      emptyDesc: "Try a different keyword or reset your filters to view all 39 channels.",
      showingCount: "Showing {shown} of {total} channels",
      copyLink: "Copy",
      copiedToast: "Channel link copied!",
      openDiscord: "Open ↗",
      dontPostLabel: "Don't post here:",
      accessLabels: { all: "All Access", public: "Public", "role-gated": "Role-Gated" },
      typeLabels: { all: "All Types", text: "Text", forum: "Forum", voice: "Voice", stage: "Stage" },
      categories: {
        "cat-stages": { name: "Live Stages", desc: "Townhalls, AMAs, workshops, and live cohort broadcasts." },
        "cat-entry": { name: "Entry Zone", desc: "Essential first-stop channels for rules, verification, and role selection." },
        "cat-announcements": { name: "Server Announcements", desc: "Official news from Harsh Bhaiya, YouTube uploads, and side-quests." },
        "cat-beyond-sigma": { name: "Beyond Sigma", desc: "Exclusive channels for enrolled Beyond Sigma course students and squads." },
        "cat-community": { name: "Community", desc: "Main hangouts, project showcases, internships, intros, and member profiles." },
        "cat-tech-lab": { name: "Tech Lab", desc: "Domain-specific engineering rooms unlocked via #get-your-roles." },
        "cat-extras": { name: "Extras", desc: "Mr. Bot command playground and XP level-up announcements." },
        "cat-voice-hub": { name: "Voice Hub", desc: "Open voice lobbies, music study rooms, and on-demand custom VCs." },
        "cat-support": { name: "Support & Feedback", desc: "Help tickets, server suggestions, and website bug reports." }
      },
      channels: {
        "ch-stage": { purpose: "Live community townhalls, guest AMAs, resume reviews, and open tech workshops." },
        "ch-events-bs": { purpose: "Live Stage sessions exclusively for Beyond Sigma cohort students and mentors." },
        "ch-rules": { purpose: "Core community guidelines, code of conduct, and moderation rules." },
        "ch-welcome": { purpose: "Automated arrival log welcoming new builders joining Not Your College." },
        "ch-how-to-verify": { purpose: "Quick visual walkthrough showing how to link your notyourcollege.com account." },
        "ch-verification": { purpose: "Click 'Verify with NYC' to authenticate via Mr. Bot and unlock the full server." },
        "ch-general-chat": { purpose: "Entry-level chat for newly joined members before unlocking all community rooms." },
        "ch-get-your-roles": { purpose: "Self-assign your Tech Lab domains, college year, ping alerts, and identity roles." },
        "ch-server-updates": { purpose: "Official server announcements, new features, events, and policy updates." },
        "ch-harsh-updates": { purpose: "Direct updates, insights, and important messages from Harsh Bhaiya." },
        "ch-youtube": { purpose: "Instant alerts whenever a new video drops on the Not Your College YouTube channel." },
        "ch-side-quest": { purpose: "Announcements for community side-quests, mini-hackathons, and coding challenges." },
        "ch-course-ann": { purpose: "Official Beyond Sigma cohort schedules, deadlines, and mentor announcements." },
        "ch-course-chat": { purpose: "Peer discussion and course-related Q&A for Beyond Sigma students." },
        "ch-find-teams": { purpose: "Recruit teammates or join an open squad for Beyond Sigma projects and sprints." },
        "ch-teams-hub": { purpose: "Forum directory where Beyond Sigma squads post their team cards and progress updates." },
        "ch-create-team-vc": { purpose: "Join to auto-spawn a private temporary voice room for your Beyond Sigma squad." },
        "ch-create-vc-bs": { purpose: "Join to create a custom study or discussion voice room for Beyond Sigma members." },
        "ch-general": { purpose: "Main verified community lounge for college life, tech banter, and daily discussions.", dont: "Bot commands (use #bot-terminal) or heavy coding doubts (use Tech Lab)." },
        "ch-media": { purpose: "Share tech memes, desk setups, design shots, and cool screenshots." },
        "ch-projects": { purpose: "Showcase your apps, GitHub repos, and portfolio builds to get peer & mentor feedback." },
        "ch-opportunity": { purpose: "Curated internships, hackathons, fellowships, and open-source opportunities." },
        "ch-introductions": { purpose: "Introduce yourself—share your college, year, tech stack, and what you're building." },
        "ch-profiles": { purpose: "Auto-generated Mr. Bot profile cards displaying your bio, badges, and social links." },
        "ch-web-app": { purpose: "Full-stack web (React, Next.js, Node) and mobile app (Flutter, React Native) doubts & builds." },
        "ch-game-dev": { purpose: "Unity, Unreal, Godot, game design, shaders, and indie game showcases." },
        "ch-ai-ml": { purpose: "Machine learning, LLMs, Python, PyTorch, data science, and AI project discussions." },
        "ch-cyber": { purpose: "Cybersecurity, CTFs, ethical hacking, networking, and Linux security discussions." },
        "ch-robotics": { purpose: "Robotics engineering, ROS, microcontrollers, kinematics, and autonomous bots." },
        "ch-iot": { purpose: "IoT & embedded systems—ESP32, Arduino, Raspberry Pi, sensors, and firmware." },
        "ch-bot-terminal": { purpose: "Run Mr. Bot slash & prefix commands like /rank, /daily, /leaderboard, and /profile." },
        "ch-level-ups": { purpose: "Automated feed celebrating member XP milestones and new server levels." },
        "ch-lobby": { purpose: "Open hangout voice channel to chill and network with other students." },
        "ch-music-1": { purpose: "Voice room for listening to lo-fi or study playlists together." },
        "ch-music-2": { purpose: "Second music voice channel for chill jam sessions and late-night coding." },
        "ch-create-vc": { purpose: "Join to automatically generate your own temporary voice room controlled via /voice." },
        "ch-get-support": { purpose: "Open a private support ticket for account, role, or moderation assistance." },
        "ch-feedback": { purpose: "Share ideas and constructive suggestions to improve the Discord server." },
        "ch-site-bugs": { purpose: "Forum to report bugs or UI/UX feedback for notyourcollege.com." }
      }
    },
    finder: {
      badge: "Smart Routing",
      headingPrefix: "Which channel",
      headingAccent: "should I use?",
      subtitle: "Pick what you want to do right now and we'll point you straight to the right place.",
      recommendedLabel: "Recommended Channel(s)",
      intents: {
        "intent-verify": { label: "Verify my account & unlock channels", reason: "Start in #verification to link your notyourcollege.com account via Mr. Bot, or check #how-to-verify if you need a visual guide." },
        "intent-coding": { label: "Ask a coding or engineering doubt", reason: "First grab your domain role in #get-your-roles, then post your question with error logs in the matching Tech Lab channel." },
        "intent-project": { label: "Showcase a project or update my profile", reason: "Post your live link and GitHub repo in #projects-section for feedback, and customize your auto-generated card in #profiles." },
        "intent-opportunity": { label: "Find internships, hackathons & challenges", reason: "Browse #opportunity for internships and fellowships, and follow #side-quest-updates for NYC coding challenges." },
        "intent-voice": { label: "Study on voice or listen to music", reason: "Hop into #Create Your VC to spin up a private study room, chill in #Lobby, or join #Music 1 for lo-fi coding." },
        "intent-bot": { label: "Check my XP, rank, or daily streak", reason: "Keep main chats clean by running /rank, /daily, and /leaderboard inside #bot-terminal." },
        "intent-support": { label: "Report a bug or contact moderators", reason: "Open a ticket in #get-support for Discord help, post website issues in #nyc-site-bugs-and-feedback, or drop ideas in #feedback." }
      }
    },
    roles: {
      badge: "Roles & Hierarchy",
      headingPrefix: "Roles, Staff &",
      headingAccent: "departments explained.",
      subtitle: "Every role in Not Your College—from executive leadership and separated departments to Tech Lab tracks, college stages, and ping roles.",
      filters: {
        all: "All Roles",
        staff: "Staff Hierarchy & Departments",
        special: "Course & Special",
        tech: "Tech Lab",
        community: "Academic & Pings"
      },
      sections: {
        execTitle: "Executive & Core Leadership Hierarchy",
        execSub: "Top-level server governance, vision, and cross-department management",
        deptsTitle: "Separated Staff Departments",
        deptsSub: "Specialized teams operating under Team NYC with clear rank ladders",
        specialTitle: "Course & Special Recognition",
        specialSub: "Earned via account verification, course enrollment, skill verification, boosting, or community honors",
        techTitle: "Tech Lab Tracks",
        techSub: "Self-assignable in #get-your-roles to unlock domain channels",
        academicTitle: "Academic & Career Stage",
        academicSub: "Self-assignable in #get-your-roles to connect with peers at your stage",
        pingsTitle: "Notification Pings & Identity",
        pingsSub: "Optional alerts and friendly community pronouns in #get-your-roles"
      },
      desc: {
        "not-your-owner": "Top-level server owner holding ultimate authority over Not Your College's Discord infrastructure.",
        "not-your-server-manager": "Oversees overall server architecture, bots, permissions, and operational stability.",
        "not-your-founder": "Founder of Not Your College leading the community's mission, courses, and vision.",
        "not-your-sensei": "Senior lead mentor guiding technical curriculum, high-level workshops, and mentorship.",
        "not-your-community-manager": "Drives member engagement, culture, partnerships, and community-wide initiatives.",
        "not-your-manager": "Coordinates staff workflows, department alignment, and day-to-day execution.",
        "team-nyc": "Unified umbrella badge worn by all official Not Your College staff and department members.",
        "moderation-department": "Protects server safety, enforces rules fairly, and handles member support tickets.",
        "event-department": "Plans and hosts hackathons, side-quests, workshops, AMAs, and community stages.",
        "mentor-department": "Guides students through coding doubts, project reviews, and engineering roadmaps.",
        "not-your-head-mod": "Leads the Moderation Department, handles escalations, and trains moderators.",
        "not-your-mod": "Active moderator enforcing rules, resolving tickets, and keeping chats healthy.",
        "not-your-mod-trainee": "Newly selected moderator currently completing hands-on training and evaluation.",
        "not-your-mod-applicant": "Candidate currently under review in the Moderation Department recruitment pipeline.",
        "not-your-head-event-manager": "Directs the Event Department, event calendar, and major community festivals.",
        "not-your-event-manager": "Organizes, promotes, and hosts live workshops, competitions, and stage sessions.",
        "not-your-event-trainee": "Event team recruit assisting with logistics while learning event operations.",
        "not-your-event-applicant": "Candidate currently under review in the Event Department recruitment pipeline.",
        "not-your-mentor": "Verified technical mentor helping students debug code, review projects, and grow.",
        "not-your-trainee": "Incoming mentor or staff trainee onboarding into NYC's support workflows.",
        "the-honored-one": "Prestigious honorary badge awarded to standout contributors and community legends.",
        "verified-cp": "Verified Competitive Programmer badge for members with proven algorithmic contest ratings.",
        "server-booster": "Awarded to generous members boosting the NYC server with Discord Nitro.",
        "birthday": "Special celebratory role highlighting members on their birthday!",
        "web-app-dev": "Unlocks #web-and-app-dev for React, Next.js, Node, Flutter, and mobile builders.",
        "game-dev": "Unlocks #game-dev for Unity, Unreal, Godot, and interactive 3D/game creators.",
        "ai-ml-ds": "Unlocks #ai-ml-ds for machine learning, LLMs, Python, and data science.",
        "cybersecurity": "Unlocks #cybersecurity for CTFs, ethical hacking, and infosec learners.",
        "robotics": "Unlocks #robotics for ROS, autonomous bots, and mechatronics builders.",
        "iot-embedded": "Unlocks #iot-and-embedded-systems for ESP32, Arduino, Raspberry Pi, and hardware.",
        "pre-1st-year": "For school students and incoming freshmen preparing for college.",
        "1st-year": "For 1st-year college students starting their engineering & builder journey.",
        "2nd-year": "For 2nd-year college students shipping projects and preparing for internships.",
        "3rd-year": "For 3rd-year students focused on internships, system design, and specialization.",
        "4th-year": "For final-year students navigating placements, capstones, and full-time roles.",
        "masters": "For postgraduate / Master's students in CS, engineering, or research.",
        "working-pro": "For industry engineers and alumni mentoring or networking in NYC.",
        "event-ping": "Opt-in alert when live workshops, hackathons, or side-quests start.",
        "announcement-ping": "Opt-in alert for major server updates and community news.",
        "youtube-ping": "Opt-in alert whenever a new Not Your College YouTube video drops.",
        "not-your-gal": "Optional friendly identity role for female members of the NYC community.",
        "not-your-guy": "Optional friendly identity role for male members of the NYC community.",
        "not-your-pal": "Given automatically to every member who has successfully verified their account."
      }
    },
    commands: {
      badge: "Mr. Bot Commands",
      headingPrefix: "Bot Commands",
      headingAccent: "& live preview.",
      subtitle: "Use Slash Commands (/) for interactive Discord menus or Prefix Commands (!) in #bot-terminal. Click 'Try Demo' on any command below to watch how it works.",
      liveBadge: "Live Preview",
      replayBtn: "Replay",
      nextDemoBtn: "Next Demo →",
      tryDemoBtn: "Try Demo ▶",
      copyBtn: "Copy",
      expandAll: "Expand All",
      collapseAll: "Collapse All",
      copiedToast: "Copied command!",
      botTyping: "Mr. Bot is typing",
      filters: {
        all: "All Commands (18)",
        "cmdcat-teams": "Teams & Squads Hub (7)",
        "cmdcat-progression": "Progression & Identity (7)",
        "cmdcat-voice": "Voice & Server Utilities (4)"
      },
      categories: {
        "cmdcat-teams": { name: "Teams & Squads Hub", desc: "Squad collaboration, recruiting, and teammate discovery" },
        "cmdcat-progression": { name: "Progression & Identity", desc: "Levels, daily XP streaks, showcase cards, and privacy settings" },
        "cmdcat-voice": { name: "Voice & Server Utilities", desc: "Temporary voice room controls, server stats, and interactive help" }
      },
      items: {
        "cmd-myteam": "Inspect your squad card, reopen discussion thread, or jump to forum showcase.",
        "cmd-jointeam": "Request to join a squad or open the recruiting squad selector.",
        "cmd-team-invite": "Invite a server member to join your squad.",
        "cmd-findmember": "Discover prospective teammates seeking a squad.",
        "cmd-findteam": "Find an active recruiting squad with open slots.",
        "cmd-team-tag": "Search and preview any squad showcase card.",
        "cmd-team-icon": "Leader icon customizer for your squad's emblem.",
        "cmd-profile-view": "View showcase profile card, badges, level, and voice stats.",
        "cmd-profile-banner": "Update your custom profile showcase banner image.",
        "cmd-daily": "Claim your daily XP streak rewards and coins.",
        "cmd-rank": "Check current server level, XP progress, and rank card.",
        "cmd-leaderboard": "Top 10 members by Sigma Points, Level, Voice Time or Messages. Switch boards from the dropdown.",
        "cmd-privacy": "Hide or show yourself on leaderboards and profile lookups, turn XP on or off, or export or delete your data.",
        "cmd-notifications": "Turn level-up pings on or off.",
        "cmd-voice-panel": "Spawn the interactive Voice Control Panel with 1-click room controls.",
        "cmd-voice-manage": "Manage your temporary voice room: rename, lock/unlock, user limits, trust/kick, or chat thread.",
        "cmd-serverinfo": "Display rich server architecture, member statistics, and telemetry.",
        "cmd-help": "Open Mr. Bot's interactive command guide right inside Discord."
      }
    },
    faq: {
      badge: "Common Questions",
      headingPrefix: "Frequently asked",
      headingAccent: "questions.",
      items: [
        { q: "Why can't I see most channels after joining?", a: "New members start in Entry Zone. Go to #verification, click 'Verify with NYC', and link your notyourcollege.com account via Mr. Bot to unlock the full server." },
        { q: "How do I unlock Tech Lab channels like #web-and-app-dev or #ai-ml-ds?", a: "After verifying, head to #get-your-roles and pick the Tech Lab tracks you're interested in. Matching channels appear immediately." },
        { q: "Where does my #profiles card come from?", a: "Mr. Bot automatically creates your showcase card in #profiles as soon as you complete verification. You can customize your bio, tags, social links, and banner anytime." },
        { q: "Where should I run bot commands like /rank or /daily?", a: "Always run Mr. Bot commands in #bot-terminal (or #find-teams for squad commands) so community discussions stay clean." },
        { q: "How do I report a bug on notyourcollege.com or contact moderators?", a: "Report website issues in #nyc-site-bugs-and-feedback. For Discord help, role issues, or private moderation matters, open a ticket in #get-support." }
      ]
    },
    support: {
      badge: "Support Center",
      headingPrefix: "Need help?",
      headingAccent: "Open a ticket.",
      subtitle: "Mr. Bot's Support Center lets you open a private ticket with the NYC Team. Pick the button that matches your issue.",
      opt1Title: "General Ticket",
      opt1Desc: "General server questions, suggestions, or help that doesn't fit anywhere else.",
      opt2Title: "Beyond Sigma",
      opt2Desc: "For Beyond Sigma course students: course doubts, course channel or role access, and anything else about the course.",
      opt3Title: "Report",
      opt3Desc: "Rule violations, technical problems, verification issues, channel access or moderation appeals.",
      tip: "Describe your issue clearly and stay respectful. A member of the NYC Team will reply as soon as possible."
    },
    youtube: {
      badge: "YouTube Updates",
      headingPrefix: "Never miss a",
      headingAccent: "new video.",
      subtitle: "Every time Not Your College uploads, Mr. Bot posts the video in the server and pings the @YouTube Ping role.",
      step1: "Pick the YouTube Ping role to get notified.",
      step2: "Click Watch Now to open the video.",
      step3: "Click Open Channel to browse every Not Your College video.",
      reelTitle: "Fresh from the channel",
      reelHint: "Hover to pause · click a thumbnail to watch",
      reelCta: "Open the YouTube channel"
    },
    team: {
      badge: "Meet the Team",
      headingPrefix: "The people behind",
      headingAccent: "NYC.",
      subtitle: "Our staff keep the server running: managing the community, moderating, mentoring and hosting events. Click a card to flip it and see how to reach them.",
      filterAll: "All",
      flipHint: "Drag or scroll to spin · Click the front card to flip it."
    },
    more: {
      showMore: "Show more ↓",
      showLess: "Show less ↑"
    },
    wheel: {
      title: "Jump to a section",
      hint: "Scroll, drag or use the arrow keys. Click the highlighted section (or press Enter) to go there."
    },
    discord: {
      badge: "New to Discord?",
      headingPrefix: "What is Discord &",
      headingAccent: "why we use it.",
      subtitle: "Discord is a free app for text, voice and video chat, organised into communities called servers. It started with gamers, and today study groups, developer communities and creators use it to learn and build together. It works in your browser, on desktop, and on Android and iOS.",
      uc1Title: "Topic-based text channels",
      uc1Desc: "Each server is split into channels by topic, so doubts, resources and memes never get mixed up. Threads keep side discussions tidy.",
      uc2Title: "Voice & video rooms",
      uc2Desc: "Drop into a voice channel any time — no call links or invites needed. Great for study sessions, mock interviews and late-night co-working.",
      uc3Title: "Screen share & live coding",
      uc3Desc: "Share your screen to debug code together, walk through a project or get feedback on a design in real time.",
      uc4Title: "Events & live sessions",
      uc4Desc: "Servers schedule events and host talks, AMAs and workshops that members can join live.",
      uc5Title: "Bots & automation",
      uc5Desc: "Bots like Mr. Bot handle verification, XP, profiles, teams and commands, so the community runs smoothly 24/7.",
      uc6Title: "Roles & community",
      uc6Desc: "Roles show your skills and interests, unlock the right channels and help you find people working on the same things.",
      nycTitle: "How Not Your College uses Discord",
      nycDesc: "Our server is where 15,000+ learners meet: ask doubts in Tech Lab tracks, form squads for projects and hackathons, join voice study rooms and connect with mentors. Your notyourcollege.com account links to Discord, so your progress follows you.",
      nycCta: "Visit notyourcollege.com"
    },
    beyondSigma: {
      badge: "Beyond Sigma",
      headingPrefix: "Part of the",
      headingAccent: "Beyond Sigma course?",
      subtitle: "Get access to things such as the Beyond Sigma Ticket, dedicated channels and events.",
      ticketTitle: "Beyond Sigma Ticket",
      ticketDesc: "A private support ticket just for course students, for anything about Beyond Sigma.",
      channelsTitle: "Dedicated channels",
      channelsDesc: "Course announcements, course chat, team finding and voice rooms for you and your squad.",
      eventsTitle: "Events",
      eventsDesc: "Live Stage sessions in Events Beyond Sigma, just for course students and mentors."
    },
    footer: {
      team: "Meet the Team",
      support: "Support",
      beyondSigma: "Beyond Sigma",
      youtube: "YouTube Updates",
      aboutDiscord: "What is Discord?",
      tagline: "Not Your College — Learning beyond your syllabus."
    }
  },

  /* ===================== HINDI ===================== */
  hi: {
    modal: {
      title: "अपनी पसंदीदा भाषा चुनें",
      subtitle: "Not Your College Discord सर्वर गाइड को अपनी सबसे सहज भाषा में पढ़ें।",
      otherBtn: "अन्य भाषा चुनें (8 विदेशी भाषाएँ)",
      foreignHeading: "विदेशी भाषाएँ",
      searchPlaceholder: "Spanish, French, Japanese, Korean खोजें..."
    },
    nav: {
      startHere: "शुरू करें",
      verify: "वेरिफाई",
      channels: "चैनल्स",
      finder: "फाइंडर",
      roles: "रोल्स",
      commands: "कमांड्स",
      faq: "सवाल-जवाब",
      joinServer: "सर्वर जॉइन करें",
      website: "वेबसाइट",
      menu: "मेनू",
      close: "बंद करें",
      cardNycTitle: "Not Your College",
      cardNycDesc: "वीडियो और NYC की टीम।",
      cardServerTitle: "NYC सर्वर",
      cardServerDesc: "शुरुआत करें, अकाउंट वेरिफाई करें और Mr. Bot सीखें।",
      cardInfoTitle: "जानकारी",
      cardInfoDesc: "चैनल फाइंडर, सभी चैनल्स, रोल्स और Discord बेसिक्स।",
      cardHelpTitle: "हेल्प और सपोर्ट",
      cardHelpDesc: "सपोर्ट टिकट खोलें या आम सवालों के जवाब देखें।"
    },
    hero: {
      ctaExplore: "अंदर क्या है, देखें",
      newToDiscord: "Discord पर नए हैं? पहले बेसिक्स समझें →",
      scrollCue: "देखने के लिए स्क्रॉल करें",
      ctaWebsite: "वेबसाइट देखें",
      pill: "आधिकारिक ऑनबोर्डिंग और चैनल डायरेक्टरी • 15,000+ मेंबर्स",
      badgeYou: "नया मेंबर",
      badgeMentor: "15k+ बिल्डर्स",
      titleTop: "Not Your College को समझें",
      titleBottom: "पहले ही दिन से एक बिल्डर की तरह।",
      subtitle: "अपना अकाउंट वेरिफाई करना सीखें, Tech Lab रोल्स चुनें, 9 कैटेगरी में सभी 39 चैनल्स देखें और Mr. Bot के कमांड्स इस्तेमाल करें।",
      ctaDirectory: "चैनल्स देखें",
      ctaVerify: "वेरिफाई कैसे करें",
      statMembers: "कम्युनिटी मेंबर्स",
      statChannels: "एक्टिव चैनल्स",
      statTracks: "Tech Lab ट्रैक्स",
      statSubs: "YouTube सब्सक्राइबर्स"
    },
    onboarding: {
      badge: "पहले 2 मिनट",
      headingPrefix: "शुरू करें",
      headingAccent: "क्विक-स्टार्ट चेकलिस्ट।",
      progressLabel: "प्रोग्रेस",
      openChannel: "खोलें",
      steps: {
        "step-rules": { title: "सर्वर के नियम पढ़ें", desc: "कम्युनिटी गाइडलाइंस और सही व्यवहार के लिए #rules देखें।" },
        "step-verify": { title: "NYC के साथ वेरिफाई करें", desc: "पूरा सर्वर अनलॉक करने के लिए #verification में Mr. Bot से अकाउंट लिंक करें।" },
        "step-roles": { title: "अपने रोल्स चुनें", desc: "#get-your-roles में जाकर अपने Tech Lab ट्रैक्स, कॉलेज ईयर और पिंग्स चुनें।" },
        "step-intro": { title: "अपना परिचय दें", desc: "#introductions में अपना परिचय लिखें और #profiles में अपना कार्ड देखें।" }
      }
    },
    verify: {
      shotLabel: "#verification में आपको यह दिखेगा",
      videoLabel: "पूरा प्रोसेस स्टेप-बाय-स्टेप देखें",
      badge: "स्टेप-बाय-स्टेप वेरिफिकेशन",
      headingPrefix: "वेरिफाई कैसे करें",
      headingAccent: "Not Your College के साथ।",
      subtitle: "अपने Discord अकाउंट को notyourcollege.com से लिंक करने पर पूरा सर्वर अनलॉक होता है, आपको Not Your Pal रोल मिलता है और #profiles में आपका शोकेस कार्ड अपने-आप बन जाता है।",
      openBtn: "#verification खोलें ↗",
      perkTitle: "ऑटोमैटिक #profiles कार्ड",
      perkDesc: "वेरिफाई होते ही Mr. Bot आपके लिए #profiles में कार्ड बना देता है, जहाँ आप बायो, टैग्स, बैनर और GitHub लिंक एडिट कर सकते हैं।",
      helpTitle: "वेरिफिकेशन में दिक्कत आ रही है?",
      helpDesc: "#how-to-verify में गाइड देखें या मॉडरेशन टीम से मदद के लिए #verification में 'Verification Support' बटन दबाएँ।",
      steps: [
        { num: "01", title: "'Verify with NYC' दबाएँ", desc: "#verification खोलें और वेलकम मैसेज के नीचे हरा 'Verify with NYC' बटन क्लिक करें।" },
        { num: "02", title: "Mr. Bot का लिंक खोलें", desc: "Mr. Bot आपको प्राइवेट रिप्लाई भेजेगा। उसमें 'Verify Account ↗' पर क्लिक करें।" },
        { num: "03", title: "वेबसाइट पर साइन-इन करें", desc: "notyourcollege.com पर लॉगिन करें, अपनी डिटेल्स जांचें और 'Verify with NYC →' दबाएँ।" },
        { num: "04", title: "Discord पर लौटें", desc: "'Verification complete' दिखते ही 'Return to Discord' दबाएँ—सभी चैनल्स तुरंत अनलॉक हो जाएँगे।" }
      ]
    },
    directory: {
      badge: "चैनल डायरेक्टरी",
      headingPrefix: "सभी 39 चैनल्स",
      headingAccent: "9 कैटेगरी में।",
      expandAll: "सभी खोलें",
      collapseAll: "सभी बंद करें",
      searchPlaceholder: "चैनल, टॉपिक या कीवर्ड खोजें (जैसे projects, react, support)...",
      allCategories: "सभी कैटेगरी (9)",
      resetBtn: "रीसेट",
      emptyTitle: "कोई चैनल नहीं मिला",
      emptyDesc: "कोई दूसरा कीवर्ड आज़माएँ या सभी 39 चैनल्स देखने के लिए फ़िल्टर रीसेट करें।",
      showingCount: "{total} में से {shown} चैनल्स दिख रहे हैं",
      copyLink: "कॉपी",
      copiedToast: "चैनल लिंक कॉपी हो गया!",
      openDiscord: "खोलें ↗",
      dontPostLabel: "यहाँ पोस्ट न करें:",
      accessLabels: { all: "सभी एक्सेस", public: "पब्लिक", "role-gated": "रोल-गेटेड" },
      typeLabels: { all: "सभी प्रकार", text: "टेक्स्ट", forum: "फोरम", voice: "वॉइस", stage: "स्टेज" },
      categories: {
        "cat-stages": { name: "लाइव स्टेज", desc: "टाउनहॉल, AMA, वर्कशॉप्स और लाइव कोहोर्ट सेशंस।" },
        "cat-entry": { name: "एंट्री ज़ोन", desc: "नियम, वेरिफिकेशन और रोल चुनने के लिए ज़रूरी शुरुआती चैनल्स।" },
        "cat-announcements": { name: "सर्वर अनाउंसमेंट्स", desc: "हर्ष भैया के अपडेट्स, YouTube वीडियो और साइड-क्वेस्ट्स।" },
        "cat-beyond-sigma": { name: "Beyond Sigma", desc: "Beyond Sigma कोर्स के छात्रों और स्क्वाड्स के लिए विशेष चैनल्स।" },
        "cat-community": { name: "कम्युनिटी", desc: "मुख्य चैट, प्रोजेक्ट शोकेस, इंटर्नशिप, परिचय और प्रोफ़ाइल्स।" },
        "cat-tech-lab": { name: "Tech Lab", desc: "#get-your-roles से अनलॉक होने वाले इंजीनियरिंग डोमेन चैनल्स।" },
        "cat-extras": { name: "एक्स्ट्राज़", desc: "Mr. Bot कमांड टर्मिनल और XP लेवल-अप अपडेट्स।" },
        "cat-voice-hub": { name: "वॉइस हब", desc: "ओपन वॉइस लॉबी, म्यूज़िक स्टडी रूम्स और कस्टम VC।" },
        "cat-support": { name: "सपोर्ट और फ़ीडबैक", desc: "हेल्प टिकट्स, सुझाव और वेबसाइट बग रिपोर्ट्स।" }
      },
      channels: {
        "ch-stage": { purpose: "लाइव कम्युनिटी टाउनहॉल, गेस्ट AMA, रेज़्यूमे रिव्यू और ओपन वर्कशॉप्स।" },
        "ch-events-bs": { purpose: "Beyond Sigma कोहोर्ट छात्रों और मेंटर्स के लिए लाइव स्टेज सेशंस।" },
        "ch-rules": { purpose: "सर्वर के मुख्य नियम, आचार संहिता और मॉडरेशन गाइडलाइंस।" },
        "ch-welcome": { purpose: "नए जुड़ने वाले मेंबर्स का ऑटोमैटिक स्वागत लॉग।" },
        "ch-how-to-verify": { purpose: "notyourcollege.com अकाउंट लिंक करने का आसान विज़ुअल गाइड।" },
        "ch-verification": { purpose: "Mr. Bot के ज़रिए वेरिफाई करने और पूरा सर्वर अनलॉक करने के लिए।" },
        "ch-general-chat": { purpose: "नए मेंबर्स के लिए शुरुआती बातचीत का चैनल।" },
        "ch-get-your-roles": { purpose: "अपने Tech Lab डोमेन, कॉलेज ईयर, पिंग और आइडेंटिटी रोल्स चुनें।" },
        "ch-server-updates": { purpose: "आधिकारिक सर्वर अपडेट्स, नए फ़ीचर्स और इवेंट अनाउंसमेंट्स।" },
        "ch-harsh-updates": { purpose: "हर्ष भैया के सीधे संदेश और ज़रूरी अपडेट्स।" },
        "ch-youtube": { purpose: "Not Your College YouTube चैनल पर नया वीडियो आते ही तुरंत अलर्ट।" },
        "ch-side-quest": { purpose: "कम्युनिटी साइड-क्वेस्ट्स, मिनी-हैकाथॉन और कोडिंग चैलेंजेस।" },
        "ch-course-ann": { purpose: "Beyond Sigma कोहोर्ट शेड्यूल, डेडलाइंस और मेंटर अपडेट्स।" },
        "ch-course-chat": { purpose: "Beyond Sigma छात्रों के लिए कोर्स चर्चा और डाउट्स।" },
        "ch-find-teams": { purpose: "Beyond Sigma प्रोजेक्ट्स के लिए टीममेट्स ढूँढें या स्क्वाड जॉइन करें।" },
        "ch-teams-hub": { purpose: "Beyond Sigma स्क्वाड्स के टीम कार्ड्स और प्रोग्रेस पोस्ट करने का फोरम।" },
        "ch-create-team-vc": { purpose: "अपने Beyond Sigma स्क्वाड के लिए प्राइवेट टेम्परेरी वॉइस रूम बनाएँ।" },
        "ch-create-vc-bs": { purpose: "Beyond Sigma मेंबर्स के लिए कस्टम स्टडी वॉइस रूम बनाएँ।" },
        "ch-general": { purpose: "वेरिफाइड मेंबर्स के लिए कॉलेज लाइफ, टेक और रोज़मर्रा की बातचीत।", dont: "बॉट कमांड्स (#bot-terminal में करें) या भारी कोडिंग डाउट्स (Tech Lab में पूछें)।" },
        "ch-media": { purpose: "टेक मीम्स, डेस्क सेटअप, डिज़ाइन और स्क्रीनशॉट्स शेयर करें।" },
        "ch-projects": { purpose: "अपने ऐप्स, GitHub रिपोज़ और प्रोजेक्ट्स दिखाएँ और फ़ीडबैक पाएँ।" },
        "ch-opportunity": { purpose: "इंटर्नशिप, हैकाथॉन, फ़ेलोशिप और ओपन-सोर्स अवसर।" },
        "ch-introductions": { purpose: "अपना कॉलेज, ईयर, टेक स्टैक और प्रोजेक्ट्स बताकर परिचय दें।" },
        "ch-profiles": { purpose: "Mr. Bot द्वारा बनाया गया आपका प्रोफ़ाइल कार्ड, बायो और सोशल लिंक्स।" },
        "ch-web-app": { purpose: "फुल-स्टैक वेब (React, Next.js, Node) और मोबाइल ऐप (Flutter, React Native) चर्चा।" },
        "ch-game-dev": { purpose: "Unity, Unreal, Godot, गेम डिज़ाइन और इंडी गेम प्रोजेक्ट्स।" },
        "ch-ai-ml": { purpose: "मशीन लर्निंग, LLMs, Python, PyTorch और डेटा साइंस चर्चा।" },
        "ch-cyber": { purpose: "साइबर सिक्योरिटी, CTFs, एथिकल हैकिंग और लिनक्स।" },
        "ch-robotics": { purpose: "रोबोटिक्स इंजीनियरिंग, ROS, माइक्रोकंट्रोलर और बॉट्स।" },
        "ch-iot": { purpose: "IoT और एंबेडेड सिस्टम्स—ESP32, Arduino, Raspberry Pi और हार्डवेयर।" },
        "ch-bot-terminal": { purpose: "/rank, /daily, /leaderboard और /profile जैसे Mr. Bot कमांड्स चलाएँ।" },
        "ch-level-ups": { purpose: "मेंबर्स के XP माइलस्टोन और नए सर्वर लेवल के ऑटोमैटिक अपडेट्स।" },
        "ch-lobby": { purpose: "अन्य छात्रों से बातचीत और नेटवर्किंग के लिए ओपन वॉइस चैनल।" },
        "ch-music-1": { purpose: "साथ में लो-फ़ाई या स्टडी म्यूज़िक सुनने के लिए वॉइस रूम।" },
        "ch-music-2": { purpose: "चिल जैम सेशंस और लेट-नाइट कोडिंग के लिए दूसरा म्यूज़िक रूम।" },
        "ch-create-vc": { purpose: "/voice से कंट्रोल होने वाला अपना खुद का टेम्परेरी वॉइस रूम बनाएँ।" },
        "ch-get-support": { purpose: "अकाउंट, रोल या मॉडरेशन सहायता के लिए प्राइवेट सपोर्ट टिकट खोलें।" },
        "ch-feedback": { purpose: "Discord सर्वर को बेहतर बनाने के लिए अपने सुझाव साझा करें।" },
        "ch-site-bugs": { purpose: "notyourcollege.com वेबसाइट के बग्स या UI फ़ीडबैक रिपोर्ट करने का फोरम।" }
      }
    },
    finder: {
      badge: "स्मार्ट रूटिंग",
      headingPrefix: "मुझे कौन-सा चैनल",
      headingAccent: "इस्तेमाल करना चाहिए?",
      subtitle: "आप अभी जो करना चाहते हैं उसे चुनें और हम आपको सही चैनल तक ले जाएँगे।",
      recommendedLabel: "सुझाए गए चैनल",
      intents: {
        "intent-verify": { label: "अकाउंट वेरिफाई करना और चैनल्स अनलॉक करना", reason: "#verification में जाकर Mr. Bot से notyourcollege.com अकाउंट लिंक करें, या गाइड के लिए #how-to-verify देखें।" },
        "intent-coding": { label: "कोडिंग या इंजीनियरिंग डाउट पूछना", reason: "पहले #get-your-roles में अपना डोमेन रोल चुनें, फिर संबंधित Tech Lab चैनल में एरर लॉग के साथ सवाल पूछें।" },
        "intent-project": { label: "प्रोजेक्ट दिखाना या प्रोफ़ाइल अपडेट करना", reason: "फ़ीडबैक के लिए #projects-section में अपना GitHub/लाइव लिंक पोस्ट करें और #profiles में अपना कार्ड एडिट करें।" },
        "intent-opportunity": { label: "इंटर्नशिप, हैकाथॉन और चैलेंज खोजना", reason: "इंटर्नशिप के लिए #opportunity देखें और कोडिंग चैलेंजेस के लिए #side-quest-updates फॉलो करें।" },
        "intent-voice": { label: "वॉइस पर पढ़ाई या म्यूज़िक सुनना", reason: "प्राइवेट स्टडी रूम के लिए #Create Your VC जॉइन करें, या #Lobby और #Music 1 में जुड़ें।" },
        "intent-bot": { label: "अपना XP, रैंक या डेली स्ट्रीक देखना", reason: "मुख्य चैट साफ रखने के लिए /rank, /daily और /leaderboard हमेशा #bot-terminal में चलाएँ।" },
        "intent-support": { label: "बग रिपोर्ट करना या मॉडरेटर्स से संपर्क करना", reason: "Discord सहायता के लिए #get-support में टिकट खोलें और वेबसाइट बग्स के लिए #nyc-site-bugs-and-feedback इस्तेमाल करें।" }
      }
    },
    roles: {
      badge: "रोल्स और हायरार्की",
      headingPrefix: "रोल्स, स्टाफ और",
      headingAccent: "डिपार्टमेंट्स की जानकारी।",
      subtitle: "Not Your College का हर रोल—एग्जीक्यूटिव लीडरशिप और अलग डिपार्टमेंट्स से लेकर Tech Lab, कॉलेज ईयर और पिंग रोल्स तक।",
      filters: {
        all: "सभी रोल्स",
        staff: "स्टाफ हायरार्की और डिपार्टमेंट्स",
        special: "कोर्स और स्पेशल",
        tech: "Tech Lab",
        community: "कॉलेज और पिंग्स"
      },
      sections: {
        execTitle: "एग्जीक्यूटिव और कोर लीडरशिप हायरार्की",
        execSub: "सर्वर गवर्नेंस, विज़न और क्रॉस-डिपार्टमेंट मैनेजमेंट",
        deptsTitle: "अलग-अलग स्टाफ डिपार्टमेंट्स",
        deptsSub: "Team NYC के तहत काम करने वाली विशेष टीमें और उनकी रैंक सीढ़ी",
        specialTitle: "कोर्स और स्पेशल रिकग्निशन",
        specialSub: "अकाउंट वेरिफिकेशन, कोर्स एनरोलमेंट, स्किल वेरिफिकेशन, बूस्टिंग या कम्युनिटी सम्मान से प्राप्त",
        techTitle: "Tech Lab ट्रैक्स",
        techSub: "डोमेन चैनल्स अनलॉक करने के लिए #get-your-roles में चुनें",
        academicTitle: "कॉलेज और करियर स्टेज",
        academicSub: "अपने बैचमेट्स से जुड़ने के लिए #get-your-roles में चुनें",
        pingsTitle: "नोटिफिकेशन पिंग्स और आइडेंटिटी",
        pingsSub: "#get-your-roles में वैकल्पिक अलर्ट्स और आइडेंटिटी रोल्स"
      },
      desc: {
        "not-your-owner": "सर्वर के सर्वोच्च मालिक जिनके पास पूरे Discord इंफ्रास्ट्रक्चर का अंतिम अधिकार है।",
        "not-your-server-manager": "सर्वर आर्किटेक्चर, बॉट्स, परमिशंस और तकनीकी स्थिरता संभालते हैं।",
        "not-your-founder": "Not Your College के संस्थापक जो कम्युनिटी के मिशन और कोर्सेज का नेतृत्व करते हैं।",
        "not-your-sensei": "वरिष्ठ लीड मेंटर जो टेक्निकल करिकुलम और वर्कशॉप्स का मार्गदर्शन करते हैं।",
        "not-your-community-manager": "कम्युनिटी एंगेजमेंट, कल्चर, पार्टनरशिप्स और बड़े अभियानों का संचालन करते हैं।",
        "not-your-manager": "स्टाफ वर्कफ़्लो और विभिन्न डिपार्टमेंट्स के बीच तालमेल संभालते हैं।",
        "team-nyc": "Not Your College के सभी आधिकारिक स्टाफ और डिपार्टमेंट सदस्यों का साझा बैज।",
        "moderation-department": "सर्वर की सुरक्षा, नियमों का निष्पक्ष पालन और सपोर्ट टिकट्स संभालता है।",
        "event-department": "हैकाथॉन, साइड-क्वेस्ट्स, वर्कशॉप्स और लाइव स्टेज इवेंट्स आयोजित करता है।",
        "mentor-department": "छात्रों को कोडिंग डाउट्स, प्रोजेक्ट रिव्यू और रोडमैप में मार्गदर्शन देता है।",
        "not-your-head-mod": "मॉडरेशन डिपार्टमेंट के प्रमुख जो एस्केलेशन और मॉडरेटर ट्रेनिंग संभालते हैं।",
        "not-your-mod": "सक्रिय मॉडरेटर जो नियम लागू करते हैं और चैट्स को सुरक्षित रखते हैं।",
        "not-your-mod-trainee": "नए चुने गए मॉडरेटर जो फिलहाल प्रैक्टिकल ट्रेनिंग पूरी कर रहे हैं।",
        "not-your-mod-applicant": "मॉडरेशन टीम भर्ती प्रक्रिया में समीक्षाधीन उम्मीदवार।",
        "not-your-head-event-manager": "इवेंट डिपार्टमेंट और पूरे इवेंट कैलेंडर का नेतृत्व करते हैं।",
        "not-your-event-manager": "लाइव वर्कशॉप्स, कॉम्पिटिशंस और स्टेज सेशंस होस्ट करते हैं।",
        "not-your-event-trainee": "इवेंट ऑपरेशंस सीख रहे और लॉजिस्टिक्स में मदद करने वाले नए सदस्य।",
        "not-your-event-applicant": "इवेंट डिपार्टमेंट भर्ती प्रक्रिया में समीक्षाधीन उम्मीदवार।",
        "not-your-mentor": "वेरिफाइड टेक्निकल मेंटर जो छात्रों के कोड और प्रोजेक्ट्स में मदद करते हैं।",
        "not-your-trainee": "NYC सपोर्ट वर्कफ़्लो में ऑनबोर्ड हो रहे नए मेंटर या स्टाफ ट्रेनी।",
        "the-honored-one": "कम्युनिटी में असाधारण योगदान देने वाले सदस्यों को दिया जाने वाला विशेष सम्मान।",
        "verified-cp": "प्रमाणित कॉम्पिटिटिव प्रोग्रामिंग रेटिंग वाले सदस्यों का वेरिफाइड बैज।",
        "server-booster": "Discord Nitro से सर्वर बूस्ट करने वाले सदस्यों को मिलने वाला बैज।",
        "birthday": "मेंबर्स के जन्मदिन पर दिया जाने वाला विशेष सेलिब्रेशन रोल!",
        "web-app-dev": "React, Next.js, Node और Flutter बिल्डर्स के लिए #web-and-app-dev अनलॉक करता है।",
        "game-dev": "Unity, Unreal और Godot क्रिएटर्स के लिए #game-dev अनलॉक करता है।",
        "ai-ml-ds": "मशीन लर्निंग, LLMs और डेटा साइंस के लिए #ai-ml-ds अनलॉक करता है।",
        "cybersecurity": "CTFs और एथिकल हैकिंग के लिए #cybersecurity अनलॉक करता है।",
        "robotics": "ROS और रोबोटिक्स बिल्डर्स के लिए #robotics अनलॉक करता है।",
        "iot-embedded": "ESP32, Arduino और हार्डवेयर के लिए #iot-and-embedded-systems अनलॉक करता है।",
        "pre-1st-year": "स्कूल छात्रों और कॉलेज शुरू करने जा रहे विद्यार्थियों के लिए।",
        "1st-year": "प्रथम वर्ष के कॉलेज छात्रों के लिए।",
        "2nd-year": "द्वितीय वर्ष के छात्रों के लिए जो प्रोजेक्ट्स और इंटर्नशिप की तैयारी कर रहे हैं।",
        "3rd-year": "तृतीय वर्ष के छात्रों के लिए जो इंटर्नशिप और सिस्टम डिज़ाइन पर फोकस कर रहे हैं।",
        "4th-year": "अंतिम वर्ष के छात्रों के लिए जो प्लेसमेंट और फुल-टाइम रोल्स की तैयारी में हैं।",
        "masters": "CS, इंजीनियरिंग या रिसर्च में पोस्टग्रेजुएट / मास्टर्स छात्रों के लिए।",
        "working-pro": "इंडस्ट्री इंजीनियर्स और पूर्व छात्रों के लिए।",
        "event-ping": "लाइव वर्कशॉप या हैकाथॉन शुरू होने पर नोटिफिकेशन पाने के लिए।",
        "announcement-ping": "बड़े सर्वर अपडेट्स और ज़रूरी खबरों का अलर्ट।",
        "youtube-ping": "नया Not Your College YouTube वीडियो आते ही नोटिफिकेशन।",
        "not-your-gal": "महिला मेंबर्स के लिए वैकल्पिक फ्रेंडली आइडेंटिटी रोल।",
        "not-your-guy": "पुरुष मेंबर्स के लिए वैकल्पिक फ्रेंडली आइडेंटिटी रोल।",
        "not-your-pal": "सफलतापूर्वक वेरिफ़ाई करने वाले हर मेंबर को अपने-आप मिलने वाला रोल।"
      }
    },
    commands: {
      badge: "Mr. Bot कमांड्स",
      headingPrefix: "बॉट कमांड्स",
      headingAccent: "और लाइव प्रीव्यू।",
      subtitle: "इंटरैक्टिव Discord मेनू के लिए स्लैश कमांड्स (/) या #bot-terminal में प्रीफिक्स कमांड्स (!) का उपयोग करें। यह देखने के लिए किसी भी कमांड पर 'डेमो देखें' क्लिक करें।",
      liveBadge: "लाइव प्रीव्यू",
      replayBtn: "दोबारा चलाएँ",
      nextDemoBtn: "अगला डेमो →",
      tryDemoBtn: "डेमो देखें ▶",
      copyBtn: "कॉपी",
      expandAll: "सभी खोलें",
      collapseAll: "सभी बंद करें",
      copiedToast: "कमांड कॉपी हो गया!",
      botTyping: "Mr. Bot टाइप कर रहा है",
      filters: {
        all: "सभी कमांड्स (18)",
        "cmdcat-teams": "टीम्स और स्क्वाड्स हब (7)",
        "cmdcat-progression": "प्रोग्रेशन और आइडेंटिटी (7)",
        "cmdcat-voice": "वॉइस और सर्वर यूटिलिटीज़ (4)"
      },
      categories: {
        "cmdcat-teams": { name: "टीम्स और स्क्वाड्स हब", desc: "स्क्वाड सहयोग, रिक्रूटिंग और टीममेट्स खोजने के कमांड्स" },
        "cmdcat-progression": { name: "प्रोग्रेशन और आइडेंटिटी", desc: "लेवल्स, डेली XP स्ट्रीक, प्रोफ़ाइल कार्ड और प्राइवेसी सेटिंग्स" },
        "cmdcat-voice": { name: "वॉइस और सर्वर यूटिलिटीज़", desc: "टेम्परेरी वॉइस रूम कंट्रोल, सर्वर स्टैट्स और हेल्प गाइड" }
      },
      items: {
        "cmd-myteam": "अपना स्क्वाड कार्ड देखें, डिस्कशन थ्रेड खोलें या फोरम शोकेस पर जाएँ।",
        "cmd-jointeam": "किसी स्क्वाड में शामिल होने का अनुरोध भेजें या रिक्रूटिंग स्क्वाड्स चुनें।",
        "cmd-team-invite": "किसी सर्वर मेंबर को अपने स्क्वाड में इनवाइट करें।",
        "cmd-findmember": "स्क्वाड ढूँढ रहे संभावित टीममेट्स को खोजें।",
        "cmd-findteam": "खाली स्लॉट्स वाले एक्टिव रिक्रूटिंग स्क्वाड्स खोजें।",
        "cmd-team-tag": "किसी भी स्क्वाड का शोकेस कार्ड सर्च और प्रीव्यू करें।",
        "cmd-team-icon": "स्क्वाड लीडर के लिए कस्टम आइकन अपलोड करें।",
        "cmd-profile-view": "शोकेस प्रोफ़ाइल कार्ड, बैजेस, लेवल और वॉइस स्टैट्स देखें।",
        "cmd-profile-banner": "अपना कस्टम प्रोफ़ाइल शोकेस बैनर अपडेट करें।",
        "cmd-daily": "अपना डेली XP स्ट्रीक रिवॉर्ड और कॉइन्स क्लेम करें।",
        "cmd-rank": "अपना वर्तमान सर्वर लेवल, XP प्रोग्रेस और रैंक कार्ड देखें।",
        "cmd-leaderboard": "Sigma Points, लेवल, वॉइस टाइम या मैसेजेस के अनुसार टॉप 10 मेंबर्स देखें। ड्रॉपडाउन से बोर्ड बदलें।",
        "cmd-privacy": "लीडरबोर्ड और प्रोफ़ाइल में खुद को छुपाएँ या दिखाएँ, XP ऑन/ऑफ करें, या अपना डेटा एक्सपोर्ट या डिलीट करें।",
        "cmd-notifications": "लेवल-अप पिंग ऑन या ऑफ करें।",
        "cmd-voice-panel": "1-क्लिक रूम कंट्रोल के साथ इंटरैक्टिव वॉइस कंट्रोल पैनल खोलें।",
        "cmd-voice-manage": "अपना टेम्परेरी वॉइस रूम मैनेज करें—नाम, लॉक/अनलॉक, यूज़र लिमिट या चैट थ्रेड।",
        "cmd-serverinfo": "सर्वर आर्किटेक्चर, मेंबर स्टैट्स और टेलीमेट्री देखें।",
        "cmd-help": "Discord में Mr. Bot की इंटरैक्टिव कमांड गाइड खोलें।"
      }
    },
    faq: {
      badge: "आम सवाल",
      headingPrefix: "अक्सर पूछे जाने वाले",
      headingAccent: "सवाल।",
      items: [
        { q: "जॉइन करने के बाद मुझे ज़्यादातर चैनल्स क्यों नहीं दिख रहे?", a: "नए मेंबर्स एंट्री ज़ोन से शुरू करते हैं। पूरा सर्वर अनलॉक करने के लिए #verification में जाकर 'Verify with NYC' दबाएँ और notyourcollege.com अकाउंट लिंक करें।" },
        { q: "#web-and-app-dev या #ai-ml-ds जैसे Tech Lab चैनल्स कैसे अनलॉक करें?", a: "वेरिफिकेशन के बाद #get-your-roles में जाएँ और अपने पसंदीदा Tech Lab ट्रैक्स चुनें। संबंधित चैनल्स तुरंत दिखने लगेंगे।" },
        { q: "मेरा #profiles कार्ड कैसे बनता है?", a: "वेरिफिकेशन पूरा होते ही Mr. Bot आपके लिए #profiles में कार्ड बना देता है। आप कभी भी अपना बायो, टैग्स और लिंक्स एडिट कर सकते हैं।" },
        { q: "/rank या /daily जैसे बॉट कमांड्स कहाँ चलाएँ?", a: "मुख्य चैट साफ रखने के लिए Mr. Bot के कमांड्स हमेशा #bot-terminal (या स्क्वाड के लिए #find-teams) में चलाएँ।" },
        { q: "notyourcollege.com का बग कैसे रिपोर्ट करें या मॉडरेटर्स से कैसे संपर्क करें?", a: "वेबसाइट के बग्स #nyc-site-bugs-and-feedback में पोस्ट करें। Discord सहायता या रोल से जुड़ी मदद के लिए #get-support में टिकट खोलें।" }
      ]
    },
    support: {
      badge: "सपोर्ट सेंटर",
      headingPrefix: "मदद चाहिए?",
      headingAccent: "टिकट खोलें।",
      subtitle: "Mr. Bot के Support Center से आप NYC टीम के साथ एक प्राइवेट टिकट खोल सकते हैं। अपनी समस्या से मेल खाता बटन चुनें।",
      opt1Title: "General Ticket",
      opt1Desc: "सर्वर से जुड़े सामान्य सवाल, सुझाव या ऐसी मदद जो कहीं और फिट न हो।",
      opt2Title: "Beyond Sigma",
      opt2Desc: "Beyond Sigma कोर्स के छात्रों के लिए: कोर्स डाउट्स, कोर्स चैनल या रोल एक्सेस, और कोर्स से जुड़ी कोई भी बात।",
      opt3Title: "Report",
      opt3Desc: "नियमों का उल्लंघन, टेक्निकल समस्याएँ, वेरिफिकेशन दिक्कतें, चैनल एक्सेस या मॉडरेशन अपील।",
      tip: "अपनी समस्या साफ़-साफ़ बताएँ और सम्मान से बात करें। NYC टीम का कोई सदस्य जल्द से जल्द जवाब देगा।"
    },
    youtube: {
      badge: "YouTube अपडेट्स",
      headingPrefix: "कोई भी",
      headingAccent: "नया वीडियो न छूटे।",
      subtitle: "जब भी Not Your College नया वीडियो डालता है, Mr. Bot उसे सर्वर में पोस्ट करता है और @YouTube Ping रोल को पिंग करता है।",
      step1: "नोटिफिकेशन पाने के लिए YouTube Ping रोल चुनें।",
      step2: "वीडियो खोलने के लिए Watch Now पर क्लिक करें।",
      step3: "Not Your College के सभी वीडियो देखने के लिए Open Channel पर क्लिक करें।",
      reelTitle: "चैनल से ताज़ा वीडियो",
      reelHint: "रोकने के लिए होवर करें · देखने के लिए थंबनेल पर क्लिक करें",
      reelCta: "YouTube चैनल खोलें"
    },
    team: {
      badge: "टीम से मिलें",
      headingPrefix: "NYC के पीछे",
      headingAccent: "के लोग।",
      subtitle: "हमारा स्टाफ सर्वर को चलाता है: कम्युनिटी मैनेज करना, मॉडरेशन, मेंटरशिप और इवेंट्स होस्ट करना। कार्ड पलटने के लिए उस पर क्लिक करें और देखें कि उनसे कैसे संपर्क करें।",
      filterAll: "सभी",
      flipHint: "घुमाने के लिए ड्रैग या स्क्रॉल करें · सामने वाले कार्ड को पलटने के लिए क्लिक करें।"
    },
    more: {
      showMore: "और देखें ↓",
      showLess: "कम देखें ↑"
    },
    wheel: {
      title: "किसी सेक्शन पर जाएँ",
      hint: "स्क्रॉल करें, ड्रैग करें या एरो कीज़ इस्तेमाल करें। वहाँ जाने के लिए हाइलाइट किए गए सेक्शन पर क्लिक करें (या Enter दबाएँ)।"
    },
    discord: {
      badge: "Discord पर नए हैं?",
      headingPrefix: "Discord क्या है और",
      headingAccent: "हम इसे क्यों इस्तेमाल करते हैं।",
      subtitle: "Discord टेक्स्ट, वॉइस और वीडियो चैट के लिए एक फ्री ऐप है, जो सर्वर नाम की कम्युनिटीज़ में बँटा होता है। इसकी शुरुआत गेमर्स से हुई थी, और आज स्टडी ग्रुप्स, डेवलपर कम्युनिटीज़ और क्रिएटर्स इसे साथ मिलकर सीखने और बनाने के लिए इस्तेमाल करते हैं। यह ब्राउज़र, डेस्कटॉप, Android और iOS पर चलता है।",
      uc1Title: "टॉपिक के हिसाब से टेक्स्ट चैनल्स",
      uc1Desc: "हर सर्वर टॉपिक के हिसाब से चैनल्स में बँटा होता है, ताकि डाउट्स, रिसोर्सेज़ और मीम्स आपस में न मिलें। थ्रेड्स साइड बातचीत को व्यवस्थित रखते हैं।",
      uc2Title: "वॉइस और वीडियो रूम्स",
      uc2Desc: "किसी भी समय वॉइस चैनल में जुड़ें — कॉल लिंक या इनवाइट की ज़रूरत नहीं। स्टडी सेशन, मॉक इंटरव्यू और साथ बैठकर काम करने के लिए बढ़िया।",
      uc3Title: "स्क्रीन शेयर और लाइव कोडिंग",
      uc3Desc: "साथ में कोड डिबग करने, प्रोजेक्ट दिखाने या डिज़ाइन पर तुरंत फीडबैक लेने के लिए अपनी स्क्रीन शेयर करें।",
      uc4Title: "इवेंट्स और लाइव सेशन",
      uc4Desc: "सर्वर पर इवेंट्स शेड्यूल होते हैं — टॉक्स, AMA और वर्कशॉप्स, जिनमें मेंबर्स लाइव जुड़ सकते हैं।",
      uc5Title: "बॉट्स और ऑटोमेशन",
      uc5Desc: "Mr. Bot जैसे बॉट्स वेरिफिकेशन, XP, प्रोफ़ाइल, टीम्स और कमांड्स संभालते हैं, ताकि कम्युनिटी 24/7 आसानी से चले।",
      uc6Title: "रोल्स और कम्युनिटी",
      uc6Desc: "रोल्स आपकी स्किल्स और रुचियाँ दिखाते हैं, सही चैनल्स अनलॉक करते हैं और एक जैसे काम करने वाले लोगों से मिलवाते हैं।",
      nycTitle: "Not Your College, Discord कैसे इस्तेमाल करता है",
      nycDesc: "हमारे सर्वर पर 15,000+ लर्नर्स मिलते हैं: Tech Lab ट्रैक्स में डाउट्स पूछें, प्रोजेक्ट्स और हैकाथॉन के लिए स्क्वाड बनाएँ, वॉइस स्टडी रूम्स में जुड़ें और मेंटर्स से कनेक्ट करें। आपका notyourcollege.com अकाउंट Discord से लिंक होता है, ताकि आपकी प्रोग्रेस आपके साथ रहे।",
      nycCta: "notyourcollege.com पर जाएँ"
    },
    beyondSigma: {
      badge: "Beyond Sigma",
      headingPrefix: "क्या आप",
      headingAccent: "Beyond Sigma कोर्स में हैं?",
      subtitle: "Beyond Sigma Ticket, खास चैनल्स और इवेंट्स जैसी चीज़ों का एक्सेस पाएँ।",
      ticketTitle: "Beyond Sigma Ticket",
      ticketDesc: "सिर्फ़ कोर्स के छात्रों के लिए प्राइवेट सपोर्ट टिकट, Beyond Sigma से जुड़ी किसी भी बात के लिए।",
      channelsTitle: "खास चैनल्स",
      channelsDesc: "कोर्स अनाउंसमेंट्स, कोर्स चैट, टीम ढूँढना और आपके स्क्वाड के लिए वॉइस रूम्स।",
      eventsTitle: "इवेंट्स",
      eventsDesc: "Events Beyond Sigma में लाइव स्टेज सेशंस, सिर्फ़ कोर्स के छात्रों और मेंटर्स के लिए।"
    },
    footer: {
      team: "टीम से मिलें",
      support: "सपोर्ट",
      beyondSigma: "Beyond Sigma",
      youtube: "YouTube अपडेट्स",
      aboutDiscord: "Discord क्या है?",
      tagline: "Not Your College — सिलेबस से आगे की सीख।"
    }
  },

  /* ===================== HINGLISH ===================== */
  hinglish: {
    modal: {
      title: "Apni preferred language chuno",
      subtitle: "Poori Not Your College Discord Server Guide us language mein padho jisme tum sabse comfortable ho.",
      otherBtn: "Doosri language chuno (8 Foreign Languages)",
      foreignHeading: "Foreign Languages",
      searchPlaceholder: "Spanish, French, Japanese, Korean search karo..."
    },
    nav: {
      startHere: "Start Here",
      verify: "Verify",
      channels: "Channels",
      finder: "Finder",
      roles: "Roles",
      commands: "Commands",
      faq: "FAQ",
      joinServer: "Join Server",
      website: "Website",
      menu: "Menu",
      close: "Close",
      cardNycTitle: "Not Your College",
      cardNycDesc: "Videos aur NYC ki team.",
      cardServerTitle: "NYC Server",
      cardServerDesc: "Start here, account verify karo aur Mr. Bot seekho.",
      cardInfoTitle: "Information",
      cardInfoDesc: "Channel finder, full directory, roles aur Discord basics.",
      cardHelpTitle: "Help & Support",
      cardHelpDesc: "Support ticket kholo ya common FAQs check karo."
    },
    hero: {
      ctaExplore: "Andar Kya Hai, Dekho",
      newToDiscord: "Discord pe naye ho? Pehle basics samjho →",
      scrollCue: "Explore karne ke liye scroll karo",
      ctaWebsite: "Website Dekho",
      pill: "Official Onboarding & Channel Directory • 15,000+ Members",
      badgeYou: "New Member",
      badgeMentor: "15k+ Builders",
      titleTop: "Not Your College ko samjho",
      titleBottom: "day one se ek builder ki tarah.",
      subtitle: "Apna account verify karna seekho, Tech Lab roles pick karo, 9 categories ke sabhi 39 channels explore karo aur Mr. Bot commands master karo.",
      ctaDirectory: "Channels Explore Karo",
      ctaVerify: "Verify Kaise Karein",
      statMembers: "Community Members",
      statChannels: "Active Channels",
      statTracks: "Tech Lab Tracks",
      statSubs: "YouTube Subscribers"
    },
    onboarding: {
      badge: "Pehle 2 Minute",
      headingPrefix: "Start Here",
      headingAccent: "quick-start checklist.",
      progressLabel: "Progress",
      openChannel: "Kholo",
      steps: {
        "step-rules": { title: "Server Rules Padho", desc: "Community guidelines aur zero-spam rules ke liye #rules check karo." },
        "step-verify": { title: "NYC ke saath Verify Karo", desc: "Poora server unlock karne ke liye #verification mein Mr. Bot se account link karo." },
        "step-roles": { title: "Apne Roles Pick Karo", desc: "#get-your-roles mein jaake Tech Lab tracks, college year aur pings select karo." },
        "step-intro": { title: "Apna Intro Do", desc: "#introductions mein apna intro daalo aur #profiles mein apna card dekho." }
      }
    },
    verify: {
      shotLabel: "#verification mein tumhe ye dikhega",
      videoLabel: "Poora flow step-by-step dekho",
      badge: "Step-by-Step Verification",
      headingPrefix: "Verify Kaise Karein",
      headingAccent: "Not Your College ke saath.",
      subtitle: "Apna Discord account notyourcollege.com se link karne pe poora server unlock ho jaata hai, tumhe Not Your Pal role milta hai aur #profiles mein tumhara showcase card auto-create ho jaata hai.",
      openBtn: "#verification Kholo ↗",
      perkTitle: "Automatic #profiles Card",
      perkDesc: "Verify hote hi Mr. Bot #profiles mein tumhara card bana deta hai jahan tum bio, tags, banner aur GitHub/Instagram links edit kar sakte ho.",
      helpTitle: "Verification mein phas gaye?",
      helpDesc: "#how-to-verify mein visual guide dekho ya mods tak pahunchne ke liye #verification mein 'Verification Support' button click karo.",
      steps: [
        { num: "01", title: "'Verify with NYC' Click Karo", desc: "#verification kholo aur welcome message ke neeche green 'Verify with NYC' button dabao." },
        { num: "02", title: "Mr. Bot ka Link Kholo", desc: "Mr. Bot privately reply karega. Usmein 'Verify Account ↗' button pe click karo." },
        { num: "03", title: "Website pe Sign In Karo", desc: "notyourcollege.com pe login karo, apni details check karo aur 'Verify with NYC →' dabao." },
        { num: "04", title: "Discord pe Wapas Aao", desc: "'Verification complete' dikhte hi 'Return to Discord' click karo—sab channels aur roles turant unlock ho jaayenge." }
      ]
    },
    directory: {
      badge: "Channel Directory",
      headingPrefix: "Sabhi 39 Channels",
      headingAccent: "9 categories mein.",
      expandAll: "Sab Kholo",
      collapseAll: "Sab Band Karo",
      searchPlaceholder: "Channels, topics ya keywords search karo (e.g., projects, react, support)...",
      allCategories: "All Categories (9)",
      resetBtn: "Reset",
      emptyTitle: "Koi matching channel nahi mila",
      emptyDesc: "Koi doosra keyword try karo ya sabhi 39 channels dekhne ke liye filters reset karo.",
      showingCount: "{total} mein se {shown} channels dikh rahe hain",
      copyLink: "Copy",
      copiedToast: "Channel link copy ho gaya!",
      openDiscord: "Open ↗",
      dontPostLabel: "Yahan post mat karo:",
      accessLabels: { all: "All Access", public: "Public", "role-gated": "Role-Gated" },
      typeLabels: { all: "All Types", text: "Text", forum: "Forum", voice: "Voice", stage: "Stage" },
      categories: {
        "cat-stages": { name: "Live Stages", desc: "Townhalls, AMAs, workshops aur live cohort broadcasts." },
        "cat-entry": { name: "Entry Zone", desc: "Rules, verification aur role selection ke liye pehle channels." },
        "cat-announcements": { name: "Server Announcements", desc: "Harsh Bhaiya ke updates, YouTube uploads aur side-quests." },
        "cat-beyond-sigma": { name: "Beyond Sigma", desc: "Beyond Sigma course students aur squads ke exclusive channels." },
        "cat-community": { name: "Community", desc: "Main hangouts, project showcases, internships, intros aur profiles." },
        "cat-tech-lab": { name: "Tech Lab", desc: "#get-your-roles se unlock hone wale engineering rooms." },
        "cat-extras": { name: "Extras", desc: "Mr. Bot commands playground aur XP level-up feed." },
        "cat-voice-hub": { name: "Voice Hub", desc: "Open voice lobbies, music study rooms aur custom VCs." },
        "cat-support": { name: "Support & Feedback", desc: "Help tickets, server ideas aur website bug reports." }
      },
      channels: {
        "ch-stage": { purpose: "Live community townhalls, guest AMAs, resume reviews aur open workshops." },
        "ch-events-bs": { purpose: "Sirf Beyond Sigma cohort students aur mentors ke liye live Stage sessions." },
        "ch-rules": { purpose: "Core community guidelines, code of conduct aur moderation rules." },
        "ch-welcome": { purpose: "Naye members ke join hone ka automated welcome log." },
        "ch-how-to-verify": { purpose: "notyourcollege.com account link karne ka quick visual guide." },
        "ch-verification": { purpose: "Mr. Bot ke through verify karne aur poora server unlock karne ke liye." },
        "ch-general-chat": { purpose: "Naye joined members ke liye entry-level chat." },
        "ch-get-your-roles": { purpose: "Apne Tech Lab domains, college year, ping alerts aur identity roles pick karo." },
        "ch-server-updates": { purpose: "Official server news, naye features, events aur updates." },
        "ch-harsh-updates": { purpose: "Harsh Bhaiya ke direct updates aur important messages." },
        "ch-youtube": { purpose: "Not Your College YouTube channel pe naya video aate hi instant alert." },
        "ch-side-quest": { purpose: "Community side-quests, mini-hackathons aur coding challenges ke updates." },
        "ch-course-ann": { purpose: "Beyond Sigma cohort schedules, deadlines aur mentor announcements." },
        "ch-course-chat": { purpose: "Beyond Sigma students ke liye peer discussion aur course doubts." },
        "ch-find-teams": { purpose: "Beyond Sigma projects ke liye teammates recruit karo ya squad join karo." },
        "ch-teams-hub": { purpose: "Forum jahan Beyond Sigma squads apne team cards aur progress share karte hain." },
        "ch-create-team-vc": { purpose: "Apne Beyond Sigma squad ke liye private temp voice room spawn karo." },
        "ch-create-vc-bs": { purpose: "Beyond Sigma members ke liye custom study ya discussion VC banao." },
        "ch-general": { purpose: "Verified community lounge—college life, tech banter aur daily chats.", dont: "Bot commands (#bot-terminal use karo) ya heavy coding doubts (Tech Lab use karo)." },
        "ch-media": { purpose: "Tech memes, desk setups, design shots aur cool screenshots share karo." },
        "ch-projects": { purpose: "Apne apps, GitHub repos aur portfolio builds showcase karke feedback lo." },
        "ch-opportunity": { purpose: "Curated internships, hackathons, fellowships aur open-source opportunities." },
        "ch-introductions": { purpose: "Apna college, year, tech stack aur projects bata ke intro do." },
        "ch-profiles": { purpose: "Mr. Bot ka auto-generated profile card jisme bio, badges aur social links rehte hain." },
        "ch-web-app": { purpose: "Full-stack web (React, Next.js, Node) aur mobile app (Flutter, React Native) doubts." },
        "ch-game-dev": { purpose: "Unity, Unreal, Godot, game design, shaders aur indie games." },
        "ch-ai-ml": { purpose: "Machine learning, LLMs, Python, PyTorch aur data science discussions." },
        "ch-cyber": { purpose: "Cybersecurity, CTFs, ethical hacking, networking aur Linux." },
        "ch-robotics": { purpose: "Robotics engineering, ROS, microcontrollers aur autonomous bots." },
        "ch-iot": { purpose: "IoT & embedded systems—ESP32, Arduino, Raspberry Pi aur hardware." },
        "ch-bot-terminal": { purpose: "/rank, /daily, /leaderboard aur /profile jaise Mr. Bot commands run karo." },
        "ch-level-ups": { purpose: "Members ke XP milestones aur naye server levels ka automated feed." },
        "ch-lobby": { purpose: "Baaki students ke saath chill aur network karne ke liye open voice channel." },
        "ch-music-1": { purpose: "Saath mein lo-fi ya study playlists sunne ka voice room." },
        "ch-music-2": { purpose: "Chill jam sessions aur late-night coding ke liye second music VC." },
        "ch-create-vc": { purpose: "Join karo aur /voice se control hone wala apna khud ka temp VC banao." },
        "ch-get-support": { purpose: "Account, role ya moderation help ke liye private support ticket kholo." },
        "ch-feedback": { purpose: "Discord server improve karne ke liye apne ideas aur suggestions do." },
        "ch-site-bugs": { purpose: "notyourcollege.com ke bugs ya UI feedback report karne ka forum." }
      }
    },
    finder: {
      badge: "Smart Routing",
      headingPrefix: "Kaunsa channel",
      headingAccent: "use karoon?",
      subtitle: "Jo tum abhi karna chahte ho wo select karo aur hum seedha sahi jagah dikha denge.",
      recommendedLabel: "Recommended Channel(s)",
      intents: {
        "intent-verify": { label: "Account verify karna & channels unlock karna", reason: "#verification mein Mr. Bot ke through notyourcollege.com link karo, ya visual steps ke liye #how-to-verify dekho." },
        "intent-coding": { label: "Coding ya engineering doubt poochna", reason: "Pehle #get-your-roles mein domain role lo, phir error logs ke saath matching Tech Lab channel mein poocho." },
        "intent-project": { label: "Project showcase karna ya profile update karna", reason: "Feedback ke liye #projects-section mein live link/GitHub daalo aur #profiles mein apna card customize karo." },
        "intent-opportunity": { label: "Internships, hackathons & challenges dhoondhna", reason: "Internships ke liye #opportunity check karo aur coding challenges ke liye #side-quest-updates follow karo." },
        "intent-voice": { label: "Voice pe padhai karna ya music sunna", reason: "Private study room ke liye #Create Your VC join karo, ya #Lobby aur #Music 1 mein aao." },
        "intent-bot": { label: "Apna XP, rank ya daily streak check karna", reason: "Main chats clean rakhne ke liye /rank, /daily aur /leaderboard hamesha #bot-terminal mein chalao." },
        "intent-support": { label: "Bug report karna ya mods se baat karna", reason: "Discord help ke liye #get-support mein ticket kholo, website bugs #nyc-site-bugs-and-feedback mein daalo." }
      }
    },
    roles: {
      badge: "Roles & Hierarchy",
      headingPrefix: "Roles, Staff &",
      headingAccent: "departments explained.",
      subtitle: "Not Your College ka har role—executive leadership aur alag departments se leke Tech Lab tracks, college years aur ping roles tak.",
      filters: {
        all: "All Roles",
        staff: "Staff Hierarchy & Departments",
        special: "Course & Special",
        tech: "Tech Lab",
        community: "Academic & Pings"
      },
      sections: {
        execTitle: "Executive & Core Leadership Hierarchy",
        execSub: "Top-level server governance, vision aur cross-department management",
        deptsTitle: "Separated Staff Departments",
        deptsSub: "Team NYC ke under kaam karne wali specialized teams aur unki rank ladder",
        specialTitle: "Course & Special Recognition",
        specialSub: "Account verification, course enrollment, skill verification, boosting ya community honors se milne wale roles",
        techTitle: "Tech Lab Tracks",
        techSub: "Domain channels unlock karne ke liye #get-your-roles se pick karo",
        academicTitle: "Academic & Career Stage",
        academicSub: "Apne batchmates se connect hone ke liye #get-your-roles se pick karo",
        pingsTitle: "Notification Pings & Identity",
        pingsSub: "#get-your-roles mein optional alerts aur friendly identity roles"
      },
      desc: {
        "not-your-owner": "Top-level server owner jinke paas Not Your College Discord ka ultimate control hai.",
        "not-your-server-manager": "Overall server architecture, bots, permissions aur stability manage karte hain.",
        "not-your-founder": "Not Your College ke founder jo community mission, courses aur vision lead karte hain.",
        "not-your-sensei": "Senior lead mentor jo technical curriculum aur high-level workshops guide karte hain.",
        "not-your-community-manager": "Member engagement, culture, partnerships aur community initiatives drive karte hain.",
        "not-your-manager": "Staff workflows aur departments ke beech coordination handle karte hain.",
        "team-nyc": "Sabhi official Not Your College staff aur department members ka unified badge.",
        "moderation-department": "Server safety protect karta hai, rules fairly enforce karta hai aur support tickets handle karta hai.",
        "event-department": "Hackathons, side-quests, workshops, AMAs aur live stage sessions host karta hai.",
        "mentor-department": "Students ko coding doubts, project reviews aur engineering roadmaps mein guide karta hai.",
        "not-your-head-mod": "Moderation Department lead karte hain, escalations solve karte hain aur mods train karte hain.",
        "not-your-mod": "Active moderator jo rules enforce karte hain aur chats ko healthy rakhte hain.",
        "not-your-mod-trainee": "Naye selected moderator jo abhi hands-on training complete kar rahe hain.",
        "not-your-mod-applicant": "Moderation Department recruitment pipeline mein under-review candidate.",
        "not-your-head-event-manager": "Event Department aur community event calendar lead karte hain.",
        "not-your-event-manager": "Live workshops, competitions aur stage sessions organize aur host karte hain.",
        "not-your-event-trainee": "Event operations seekh rahe aur logistics mein help karne wale team members.",
        "not-your-event-applicant": "Event Department recruitment pipeline mein under-review candidate.",
        "not-your-mentor": "Verified technical mentor jo coding doubts aur project reviews mein help karte hain.",
        "not-your-trainee": "NYC support workflows mein onboard ho rahe incoming mentor ya staff trainee.",
        "the-honored-one": "Standout contributors aur community legends ko milne wala prestigious badge.",
        "verified-cp": "Verified Competitive Programmer badge proven contest ratings wale members ke liye.",
        "server-booster": "Discord Nitro se NYC server boost karne wale members ke liye.",
        "birthday": "Members ke birthday pe unhe highlight karne wala special role!",
        "web-app-dev": "React, Next.js, Node aur Flutter builders ke liye #web-and-app-dev unlock karta hai.",
        "game-dev": "Unity, Unreal aur Godot creators ke liye #game-dev unlock karta hai.",
        "ai-ml-ds": "ML, LLMs, Python aur data science ke liye #ai-ml-ds unlock karta hai.",
        "cybersecurity": "CTFs, ethical hacking aur infosec ke liye #cybersecurity unlock karta hai.",
        "robotics": "ROS, microcontrollers aur bots ke liye #robotics unlock karta hai.",
        "iot-embedded": "ESP32, Arduino, Raspberry Pi aur hardware ke liye #iot-and-embedded-systems unlock karta hai.",
        "pre-1st-year": "School students aur college start karne wale freshers ke liye.",
        "1st-year": "1st-year college students jo apni builder journey start kar rahe hain.",
        "2nd-year": "2nd-year students jo projects ship aur internships prep kar rahe hain.",
        "3rd-year": "3rd-year students jo internships aur system design pe focus kar rahe hain.",
        "4th-year": "Final-year students jo placements aur full-time roles navigate kar rahe hain.",
        "masters": "CS, engineering ya research mein postgraduate / Master's students ke liye.",
        "working-pro": "Industry engineers aur alumni jo NYC mein network ya mentor karte hain.",
        "event-ping": "Live workshops, hackathons ya side-quests start hone ka alert.",
        "announcement-ping": "Major server updates aur community news ka opt-in alert.",
        "youtube-ping": "Naya Not Your College YouTube video aate hi instant alert.",
        "not-your-gal": "Female members ke liye optional friendly identity role.",
        "not-your-guy": "Male members ke liye optional friendly identity role.",
        "not-your-pal": "Successfully verify karne wale har member ko automatically milne wala role."
      }
    },
    commands: {
      badge: "Mr. Bot Commands",
      headingPrefix: "Bot Commands",
      headingAccent: "& live preview.",
      subtitle: "Interactive Discord menus ke liye Slash Commands (/) ya #bot-terminal mein Prefix Commands (!) use karo. Kisi bhi command pe 'Try Demo' click karke dekho ye kaise kaam karta hai.",
      liveBadge: "Live Preview",
      replayBtn: "Replay",
      nextDemoBtn: "Next Demo →",
      tryDemoBtn: "Try Demo ▶",
      copyBtn: "Copy",
      expandAll: "Sab Kholo",
      collapseAll: "Sab Band Karo",
      copiedToast: "Command copy ho gaya!",
      botTyping: "Mr. Bot typing kar raha hai",
      filters: {
        all: "All Commands (18)",
        "cmdcat-teams": "Teams & Squads Hub (7)",
        "cmdcat-progression": "Progression & Identity (7)",
        "cmdcat-voice": "Voice & Server Utilities (4)"
      },
      categories: {
        "cmdcat-teams": { name: "Teams & Squads Hub", desc: "Squad collaboration, recruiting aur teammates dhoondhne ke commands" },
        "cmdcat-progression": { name: "Progression & Identity", desc: "Levels, daily XP streaks, showcase cards aur privacy settings" },
        "cmdcat-voice": { name: "Voice & Server Utilities", desc: "Temporary voice room controls, server stats aur interactive help" }
      },
      items: {
        "cmd-myteam": "Apna squad card dekho, discussion thread reopen karo ya forum showcase pe jump karo.",
        "cmd-jointeam": "Kisi squad ko join karne ki request bhejo ya recruiting squads list kholo.",
        "cmd-team-invite": "Kisi server member ko apne squad mein invite karo.",
        "cmd-findmember": "Squad dhoondh rahe teammates ko discover karo.",
        "cmd-findteam": "Open slots wale active recruiting squads dhoondho.",
        "cmd-team-tag": "Kisi bhi squad ka showcase card search aur preview karo.",
        "cmd-team-icon": "Squad leader ke liye custom team icon set karo.",
        "cmd-profile-view": "Showcase profile card, badges, level aur voice stats dekho.",
        "cmd-profile-banner": "Apna custom profile showcase banner update karo.",
        "cmd-daily": "Apna daily XP streak reward aur coins claim karo.",
        "cmd-rank": "Current server level, XP progress aur rank card check karo.",
        "cmd-leaderboard": "Sigma Points, Level, Voice Time ya Messages ke hisaab se top 10 members dekho. Dropdown se board switch karo.",
        "cmd-privacy": "Leaderboard aur profile lookup mein khud ko hide ya show karo, XP on/off karo, ya apna data export ya delete karo.",
        "cmd-notifications": "Level-up pings on ya off karo.",
        "cmd-voice-panel": "1-click room controls ke saath interactive Voice Control Panel kholo.",
        "cmd-voice-manage": "Apna temporary voice room manage karo—rename, lock/unlock, limit, trust/kick ya chat thread.",
        "cmd-serverinfo": "Server architecture, member stats aur telemetry dekho.",
        "cmd-help": "Discord ke andar Mr. Bot ki interactive guide kholo."
      }
    },
    faq: {
      badge: "Common Questions",
      headingPrefix: "Frequently asked",
      headingAccent: "questions.",
      items: [
        { q: "Join karne ke baad mujhe zyada channels kyun nahi dikh rahe?", a: "Naye members Entry Zone se start karte hain. #verification mein jaao, 'Verify with NYC' click karo aur Mr. Bot se notyourcollege.com link karke poora server unlock karo." },
        { q: "#web-and-app-dev ya #ai-ml-ds jaise Tech Lab channels kaise unlock honge?", a: "Verify karne ke baad #get-your-roles mein jaake apne Tech Lab tracks select karo. Matching channels turant dikh jaayenge." },
        { q: "Mera #profiles card kahan se aata hai?", a: "Verification complete hote hi Mr. Bot tumhara card #profiles mein bana deta hai. Tum kabhi bhi apna bio, tags, social links aur banner edit kar sakte ho." },
        { q: "/rank ya /daily jaise bot commands kahan chalane chahiye?", a: "Community chats clean rakhne ke liye Mr. Bot commands hamesha #bot-terminal (ya squad commands #find-teams) mein chalao." },
        { q: "notyourcollege.com ka bug kaise report karein ya mods se contact karein?", a: "Website issues #nyc-site-bugs-and-feedback mein daalo. Discord help, role issues ya private moderation matters ke liye #get-support mein ticket kholo." }
      ]
    },
    support: {
      badge: "Support Center",
      headingPrefix: "Help chahiye?",
      headingAccent: "Ticket kholo.",
      subtitle: "Mr. Bot ke Support Center se tum NYC Team ke saath private ticket khol sakte ho. Apne issue se match karta button choose karo.",
      opt1Title: "General Ticket",
      opt1Desc: "Server ke general sawaal, suggestions ya aisi help jo kahin aur fit na ho.",
      opt2Title: "Beyond Sigma",
      opt2Desc: "Beyond Sigma course students ke liye: course doubts, course channel ya role access, aur course se juda kuch bhi.",
      opt3Title: "Report",
      opt3Desc: "Rule violations, technical problems, verification issues, channel access ya moderation appeals.",
      tip: "Apna issue clearly batao aur respectful raho. NYC Team ka koi member jaldi se jaldi reply karega."
    },
    youtube: {
      badge: "YouTube Updates",
      headingPrefix: "Koi bhi",
      headingAccent: "naya video miss mat karo.",
      subtitle: "Jab bhi Not Your College naya video upload karta hai, Mr. Bot use server mein post karta hai aur @YouTube Ping role ko ping karta hai.",
      step1: "Notifications ke liye YouTube Ping role pick karo.",
      step2: "Video kholne ke liye Watch Now click karo.",
      step3: "Not Your College ke saare videos dekhne ke liye Open Channel click karo.",
      reelTitle: "Channel se fresh videos",
      reelHint: "Rokne ke liye hover karo · dekhne ke liye thumbnail click karo",
      reelCta: "YouTube channel kholo"
    },
    team: {
      badge: "Meet the Team",
      headingPrefix: "NYC ke peeche ke",
      headingAccent: "log.",
      subtitle: "Hamara staff server chalata hai: community manage karna, moderation, mentorship aur events host karna. Card flip karne ke liye us pe click karo aur dekho unse kaise contact karein.",
      filterAll: "Sab",
      flipHint: "Spin karne ke liye drag ya scroll karo · Front card ko flip karne ke liye click karo."
    },
    more: {
      showMore: "Aur dekho ↓",
      showLess: "Kam dekho ↑"
    },
    wheel: {
      title: "Kisi section pe jao",
      hint: "Scroll karo, drag karo ya arrow keys use karo. Wahan jaane ke liye highlighted section pe click karo (ya Enter dabao)."
    },
    discord: {
      badge: "Discord pe naye ho?",
      headingPrefix: "Discord kya hai &",
      headingAccent: "hum ise kyun use karte hain.",
      subtitle: "Discord text, voice aur video chat ke liye ek free app hai, jo servers naam ki communities mein organised hota hai. Iski shuruaat gamers se hui thi, aur aaj study groups, developer communities aur creators ise saath milkar seekhne aur build karne ke liye use karte hain. Ye browser, desktop, Android aur iOS sab pe chalta hai.",
      uc1Title: "Topic-wise text channels",
      uc1Desc: "Har server topics ke hisaab se channels mein divided hota hai, taaki doubts, resources aur memes mix na ho. Threads side discussions ko clean rakhte hain.",
      uc2Title: "Voice & video rooms",
      uc2Desc: "Kabhi bhi voice channel join karo — koi call link ya invite nahi chahiye. Study sessions, mock interviews aur late-night co-working ke liye perfect.",
      uc3Title: "Screen share & live coding",
      uc3Desc: "Saath mein code debug karne, project dikhane ya design pe real-time feedback lene ke liye screen share karo.",
      uc4Title: "Events & live sessions",
      uc4Desc: "Servers pe events schedule hote hain — talks, AMAs aur workshops jinhe members live join kar sakte hain.",
      uc5Title: "Bots & automation",
      uc5Desc: "Mr. Bot jaise bots verification, XP, profiles, teams aur commands handle karte hain, taaki community 24/7 smoothly chale.",
      uc6Title: "Roles & community",
      uc6Desc: "Roles tumhari skills aur interests dikhate hain, sahi channels unlock karte hain aur same cheezon pe kaam karne wale logon se milwate hain.",
      nycTitle: "Not Your College Discord kaise use karta hai",
      nycDesc: "Hamare server pe 15,000+ learners milte hain: Tech Lab tracks mein doubts poocho, projects aur hackathons ke liye squads banao, voice study rooms join karo aur mentors se connect karo. Tumhara notyourcollege.com account Discord se link hota hai, taaki tumhari progress tumhare saath rahe.",
      nycCta: "notyourcollege.com pe jao"
    },
    beyondSigma: {
      badge: "Beyond Sigma",
      headingPrefix: "Beyond Sigma",
      headingAccent: "course mein ho?",
      subtitle: "Beyond Sigma Ticket, dedicated channels aur events jaisi cheezon ka access pao.",
      ticketTitle: "Beyond Sigma Ticket",
      ticketDesc: "Sirf course students ke liye private support ticket, Beyond Sigma se judi kisi bhi baat ke liye.",
      channelsTitle: "Dedicated channels",
      channelsDesc: "Course announcements, course chat, teams dhoondhna aur tumhare squad ke liye voice rooms.",
      eventsTitle: "Events",
      eventsDesc: "Events Beyond Sigma mein live Stage sessions, sirf course students aur mentors ke liye."
    },
    footer: {
      team: "Meet the Team",
      support: "Support",
      beyondSigma: "Beyond Sigma",
      youtube: "YouTube Updates",
      aboutDiscord: "Discord kya hai?",
      tagline: "Not Your College — Syllabus se aage ki learning."
    }
  }
};

/* =========================================================================
   6. APPLICATION STATE & HELPERS
   ========================================================================= */
const state = {
  lang: "en",
  activeDict: I18N.en,
  search: "",
  category: "all",
  access: "all",
  type: "all",
  collapsedCategories: new Set(),
  completedSteps: new Set(),
  selectedIntent: "intent-verify",
  roleFilter: "all",
  cmdFilter: "all",
  collapsedCmdCats: new Set(),
  activeDemoCmdId: "cmd-daily",
  openFaqIndex: 0
};

function safeStorageGet(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function safeStorageSet(key, val) {
  try { localStorage.setItem(key, val); } catch { /* ignore */ }
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getByPath(obj, path) {
  return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

function t(path) {
  const val = getByPath(state.activeDict, path);
  if (val !== undefined) return val;
  const fallback = getByPath(I18N.en, path);
  return fallback !== undefined ? fallback : path;
}

function getDiscordUrl(channelId) {
  // 1. A channel-specific invite, if there is one
  const direct = SERVER_CONFIG.channelLinks[channelId];
  if (direct) return direct;
  // 2. A real numeric channel ID opens the channel directly for members
  if (/^\d{17,20}$/.test(channelId)) return `https://discord.com/channels/${SERVER_CONFIG.serverId}/${channelId}`;
  // 3. Everything else falls back to the welcome invite
  return SERVER_CONFIG.inviteUrl;
}

function getChannelIcon(type) {
  switch (type) {
    case "forum": return "💬";
    case "voice": return "🔊";
    case "stage": return "🎙️";
    default: return "#";
  }
}

let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById("toast");
  const text = document.getElementById("toast-message");
  if (!toast || !text) return;
  text.textContent = msg;
  toast.classList.remove("translate-y-20", "opacity-0", "pointer-events-none");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add("translate-y-20", "opacity-0", "pointer-events-none");
  }, 2200);
}

function copyToClipboard(text, message) {
  // Modern Clipboard API (needs HTTPS or localhost); falls back to the legacy method
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text)
      .then(() => showToast(message || "Copied!"))
      .catch(() => legacyCopy(text, message));
  } else {
    legacyCopy(text, message);
  }
}

function legacyCopy(text, message) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.left = "-9999px";
  document.body.appendChild(ta);
  ta.select();
  try {
    const ok = document.execCommand("copy");
    showToast(ok ? (message || "Copied!") : "Could not copy.");
  } catch {
    showToast("Could not copy.");
  }
  document.body.removeChild(ta);
}

/* =========================================================================
   7. LIVE TRANSLATION ENGINE FOR FOREIGN LANGUAGES (WITH CACHING)
   ========================================================================= */
function flattenStrings(obj, prefix = "", out = []) {
  if (typeof obj === "string") {
    out.push({ path: prefix, value: obj });
  } else if (Array.isArray(obj)) {
    obj.forEach((item, idx) => flattenStrings(item, `${prefix}[${idx}]`, out));
  } else if (obj && typeof obj === "object") {
    Object.keys(obj).forEach((k) => {
      flattenStrings(obj[k], prefix ? `${prefix}.${k}` : k, out);
    });
  }
  return out;
}

function setByFlatPath(root, flatPath, val) {
  const tokens = flatPath.replace(/\[(\d+)\]/g, ".$1").split(".");
  let cur = root;
  for (let i = 0; i < tokens.length - 1; i++) {
    const key = tokens[i];
    const nextIsIdx = /^\d+$/.test(tokens[i + 1]);
    if (cur[key] === undefined) cur[key] = nextIsIdx ? [] : {};
    cur = cur[key];
  }
  cur[tokens[tokens.length - 1]] = val;
}

async function translateBatch(texts, targetLang) {
  const SEP = " ||| ";
  const joined = texts.join(SEP);
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(joined)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Translation request failed");
  const data = await res.json();
  const fullTranslated = (data[0] || []).map((seg) => seg[0]).join("");
  const parts = fullTranslated.split(/\s*\|\|\|\s*/);
  if (parts.length !== texts.length) {
    return texts;
  }
  return parts.map((p, i) => (p && p.trim() ? p.trim() : texts[i]));
}

async function loadLanguage(langCode) {
  const safeCode = VALID_LANG_CODES.has(langCode) ? langCode : "en";
  state.lang = safeCode;
  safeStorageSet(STORAGE_KEYS.lang, safeCode);
  document.documentElement.lang = safeCode === "hinglish" ? "en" : safeCode;
  document.documentElement.dir = "ltr";

  // Update navbar language pill
  const navLabel = document.getElementById("nav-lang-label");
  if (navLabel) {
    if (safeCode === "en") navLabel.textContent = "EN";
    else if (safeCode === "hi") navLabel.textContent = "हिं";
    else if (safeCode === "hinglish") navLabel.textContent = "Hinglish";
    else {
      const found = FOREIGN_LANGUAGES.find((l) => l.code === safeCode);
      navLabel.textContent = found ? found.short : safeCode.toUpperCase();
    }
  }

  // Instant built-in languages
  if (I18N[safeCode]) {
    state.activeDict = I18N[safeCode];
    renderAll();
    return;
  }

  // Check localStorage cache for foreign language
  const cacheKey = STORAGE_KEYS.i18nPrefix + safeCode;
  const cachedRaw = safeStorageGet(cacheKey);
  if (cachedRaw) {
    try {
      state.activeDict = JSON.parse(cachedRaw);
      renderAll();
      return;
    } catch { /* fall through */ }
  }

  // Dynamic chunked translation with loading banner
  const banner = document.getElementById("translation-banner");
  const bannerText = document.getElementById("translation-banner-text");
  const langMeta = FOREIGN_LANGUAGES.find((l) => l.code === safeCode);
  if (banner && bannerText) {
    bannerText.textContent = `Translating guide into ${langMeta ? langMeta.name : safeCode}...`;
    banner.classList.remove("hidden");
  }

  try {
    const entries = flattenStrings(I18N.en);
    const translatedDict = {};
    const CHUNK_SIZE = 18;

    for (let i = 0; i < entries.length; i += CHUNK_SIZE) {
      const chunk = entries.slice(i, i + CHUNK_SIZE);
      const translatedTexts = await translateBatch(chunk.map((e) => e.value), safeCode);
      chunk.forEach((entry, idx) => {
        setByFlatPath(translatedDict, entry.path, translatedTexts[idx]);
      });
    }

    state.activeDict = translatedDict;
    safeStorageSet(cacheKey, JSON.stringify(translatedDict));
  } catch {
    state.activeDict = I18N.en;
    showToast("Offline or rate-limited — showing English.");
  } finally {
    if (banner) banner.classList.add("hidden");
    renderAll();
  }
}

/* =========================================================================
   8. RENDER FUNCTIONS
   ========================================================================= */
function applyStaticI18n() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const translated = t(key);
    if (typeof translated === "string") el.textContent = translated;
  });

  const chSearch = document.getElementById("channel-search");
  if (chSearch) chSearch.placeholder = t("directory.searchPlaceholder");

  const langSearch = document.getElementById("other-lang-search");
  if (langSearch) langSearch.placeholder = t("modal.searchPlaceholder");

  document.querySelectorAll(".js-join-server-link, #nav-join-btn").forEach((el) => {
    el.href = SERVER_CONFIG.inviteUrl;
  });

  const verifyOpen = document.getElementById("verify-open-channel");
  if (verifyOpen) verifyOpen.href = getDiscordUrl("CHANNEL_ID_VERIFICATION");
}

function renderForeignLanguagesGrid(filterText = "") {
  const grid = document.getElementById("foreign-langs-grid");
  if (!grid) return;
  const q = filterText.trim().toLowerCase();
  const matches = FOREIGN_LANGUAGES.filter(
    (l) => !q || l.name.toLowerCase().includes(q) || l.native.toLowerCase().includes(q) || l.code.toLowerCase().includes(q)
  );

  if (!matches.length) {
    grid.innerHTML = `<div class="col-span-full text-center text-xs text-nyc-muted py-3">No matching language found.</div>`;
    return;
  }

  grid.innerHTML = matches.map((l) => {
    const active = state.lang === l.code;
    return `
      <button type="button" data-lang="${l.code}" class="lang-option-card p-2.5 rounded-xl border text-left transition ${active ? "bg-nyc-forest text-white border-nyc-forest" : "bg-white border-nyc-border hover:border-nyc-forest text-nyc-ink"}">
        <div class="font-bold text-xs truncate">${escapeHtml(l.native)}</div>
        <div class="text-[11px] truncate ${active ? "text-nyc-lime" : "text-nyc-muted"}">${escapeHtml(l.name)}</div>
      </button>
    `;
  }).join("");

  grid.querySelectorAll(".lang-option-card").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const code = btn.getAttribute("data-lang");
      closeLangModal();
      await loadLanguage(code);
    });
  });
}

function renderOnboarding() {
  const grid = document.getElementById("onboarding-grid");
  if (!grid) return;
  const total = SERVER_STRUCTURE.onboardingSteps.length;
  const done = state.completedSteps.size;
  const pct = Math.round((done / total) * 100);

  const bar = document.getElementById("onboarding-progress-bar");
  const text = document.getElementById("onboarding-progress-text");
  const navPill = document.getElementById("nav-progress-pill");
  if (bar) bar.style.width = `${pct}%`;
  if (text) text.textContent = `${done} / ${total}`;
  if (navPill) navPill.textContent = `${done}/${total}`;

  grid.innerHTML = SERVER_STRUCTURE.onboardingSteps.map((step, idx) => {
    const isDone = state.completedSteps.has(step.id);
    return `
      <div class="p-5 rounded-3xl border transition flex items-start gap-4 ${isDone ? "bg-nyc-soft/80 border-nyc-emerald/50" : "bg-white border-nyc-border hover:border-nyc-forest/50 shadow-sm"}">
        <button type="button" data-toggle-step="${step.id}" aria-label="Toggle step" class="mt-0.5 w-7 h-7 rounded-xl border-2 flex items-center justify-center shrink-0 font-bold text-xs transition ${isDone ? "bg-nyc-emerald border-nyc-emerald text-white" : "bg-white border-nyc-border text-nyc-muted hover:border-nyc-forest"}">
          ${isDone ? "✓" : idx + 1}
        </button>
        <div class="flex-1 min-w-0 space-y-2">
          <div class="flex items-start justify-between gap-2">
            <h3 class="font-bold text-base ${isDone ? "line-through text-nyc-muted" : "text-nyc-forest"}">${escapeHtml(t(`onboarding.steps.${step.id}.title`))}</h3>
            <a href="${getDiscordUrl(step.channelId)}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg bg-nyc-soft hover:bg-nyc-forest hover:text-white text-nyc-forest font-mono text-[11px] font-semibold transition shrink-0">
              #${escapeHtml(step.channelName)} ↗
            </a>
          </div>
          <p class="text-xs sm:text-sm text-nyc-muted leading-relaxed">${escapeHtml(t(`onboarding.steps.${step.id}.desc`))}</p>
        </div>
      </div>
    `;
  }).join("");

  grid.querySelectorAll("[data-toggle-step]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-toggle-step");
      if (state.completedSteps.has(id)) state.completedSteps.delete(id);
      else state.completedSteps.add(id);
      safeStorageSet(STORAGE_KEYS.checklist, JSON.stringify([...state.completedSteps]));
      renderOnboarding();
    });
  });
}

function renderVerifyWalkthrough() {
  const grid = document.getElementById("verify-steps-grid");
  if (!grid) return;
  const steps = t("verify.steps");
  if (!Array.isArray(steps)) return;

  grid.innerHTML = steps.map((st) => `
    <div class="p-4 rounded-2xl bg-nyc-forestDark/80 border border-white/10 space-y-2 flex flex-col justify-between">
      <div class="space-y-2">
        <span class="inline-block px-2.5 py-0.5 rounded-lg bg-nyc-lime text-nyc-forest font-mono text-xs font-extrabold">${escapeHtml(st.num)}</span>
        <h3 class="font-bold text-sm sm:text-base text-white">${escapeHtml(st.title)}</h3>
        <p class="text-xs text-nyc-cream/75 leading-relaxed">${escapeHtml(st.desc)}</p>
      </div>
    </div>
  `).join("");
}

function populateCategoryDropdown() {
  const select = document.getElementById("category-filter");
  if (!select) return;
  const options = [`<option value="all">${escapeHtml(t("directory.allCategories"))}</option>`];
  SERVER_STRUCTURE.categories.forEach((cat) => {
    options.push(`<option value="${cat.id}">${cat.icon} ${escapeHtml(t(`directory.categories.${cat.id}.name`))} (${cat.channels.length})</option>`);
  });
  select.innerHTML = options.join("");
  select.value = state.category;
}

function updateFilterPills() {
  const accessWrap = document.getElementById("access-filter-pills");
  const typeWrap = document.getElementById("type-filter-pills");
  if (accessWrap) {
    accessWrap.innerHTML = ["all", "public", "role-gated"].map((key) => {
      const active = state.access === key;
      return `<button type="button" data-access="${key}" class="px-3 py-1 rounded-full text-xs font-semibold transition ${active ? "bg-nyc-forest text-white" : "bg-white border border-nyc-border text-nyc-muted hover:border-nyc-forest"}">${escapeHtml(t(`directory.accessLabels.${key}`))}</button>`;
    }).join("");
    accessWrap.querySelectorAll("button").forEach((b) => {
      b.addEventListener("click", () => {
        state.access = b.getAttribute("data-access");
        updateFilterPills();
        renderDirectory();
      });
    });
  }

  if (typeWrap) {
    typeWrap.innerHTML = ["all", "text", "forum", "voice", "stage"].map((key) => {
      const active = state.type === key;
      return `<button type="button" data-type="${key}" class="px-3 py-1 rounded-full text-xs font-semibold transition ${active ? "bg-nyc-emerald text-white" : "bg-white border border-nyc-border text-nyc-muted hover:border-nyc-forest"}">${escapeHtml(t(`directory.typeLabels.${key}`))}</button>`;
    }).join("");
    typeWrap.querySelectorAll("button").forEach((b) => {
      b.addEventListener("click", () => {
        state.type = b.getAttribute("data-type");
        updateFilterPills();
        renderDirectory();
      });
    });
  }
}

function renderDirectory() {
  const container = document.getElementById("directory-container");
  const emptyEl = document.getElementById("directory-empty");
  const countEl = document.getElementById("results-count");
  const clearBtn = document.getElementById("clear-filters-btn");
  if (!container) return;

  const q = state.search.trim().toLowerCase();
  const hasActiveFilters = Boolean(q || state.category !== "all" || state.access !== "all" || state.type !== "all");
  if (clearBtn) clearBtn.classList.toggle("hidden", !hasActiveFilters);

  let totalChannels = 0;
  let shownChannels = 0;
  const htmlParts = [];

  SERVER_STRUCTURE.categories.forEach((cat) => {
    totalChannels += cat.channels.length;
    if (state.category !== "all" && state.category !== cat.id) return;

    const matching = cat.channels.filter((ch) => {
      if (state.access !== "all" && ch.access !== state.access) return false;
      if (state.type !== "all" && ch.type !== state.type) return false;
      if (!q) return true;
      const purpose = String(t(`directory.channels.${ch.id}.purpose`)).toLowerCase();
      const catName = String(t(`directory.categories.${cat.id}.name`)).toLowerCase();
      return (
        ch.name.toLowerCase().includes(q) ||
        purpose.includes(q) ||
        catName.includes(q) ||
        ch.tags.some((tg) => tg.toLowerCase().includes(q))
      );
    });

    if (!matching.length) return;
    shownChannels += matching.length;
    const isCollapsed = !hasActiveFilters && state.collapsedCategories.has(cat.id);

    htmlParts.push(`
      <div class="bg-white border border-nyc-border rounded-3xl overflow-hidden shadow-sm">
        <button type="button" data-toggle-cat="${cat.id}" class="w-full px-5 sm:px-6 py-4 bg-nyc-soft/65 hover:bg-nyc-soft border-b ${isCollapsed ? "border-transparent" : "border-nyc-border"} flex items-center justify-between gap-3 text-left transition">
          <div class="flex items-center gap-3 min-w-0">
            <span class="w-10 h-10 rounded-2xl bg-white border border-nyc-border flex items-center justify-center text-lg shrink-0">${cat.icon}</span>
            <div class="min-w-0">
              <div class="flex items-center gap-2">
                <h3 class="font-extrabold text-base sm:text-lg text-nyc-forest truncate">${escapeHtml(t(`directory.categories.${cat.id}.name`))}</h3>
                <span class="text-xs font-mono px-2 py-0.5 rounded-full bg-white border border-nyc-border text-nyc-muted">${matching.length}</span>
              </div>
              <p class="text-xs sm:text-sm text-nyc-muted truncate">${escapeHtml(t(`directory.categories.${cat.id}.desc`))}</p>
            </div>
          </div>
          <span class="text-xs text-nyc-muted transition-transform ${isCollapsed ? "-rotate-90" : ""}">▼</span>
        </button>

        <div class="${isCollapsed ? "hidden" : "grid"} grid-cols-1 md:grid-cols-2 gap-3.5 p-4 sm:p-5">
          ${matching.map((ch) => {
            const purpose = t(`directory.channels.${ch.id}.purpose`);
            const dontPost = getByPath(state.activeDict, `directory.channels.${ch.id}.dont`);
            const isGated = ch.access === "role-gated";
            return `
              <div class="p-4 rounded-2xl bg-nyc-cream/55 border border-nyc-border hover:border-nyc-forest/60 transition flex flex-col justify-between gap-3">
                <div class="space-y-2">
                  <div class="flex items-start justify-between gap-2">
                    <div class="flex items-center gap-1.5 min-w-0">
                      <span class="font-mono text-nyc-muted text-sm shrink-0">${getChannelIcon(ch.type)}</span>
                      <span class="text-sm shrink-0">${ch.emoji}</span>
                      <span class="font-bold text-sm sm:text-base text-nyc-forest font-mono truncate">${escapeHtml(ch.name)}</span>
                    </div>
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase shrink-0 ${isGated ? "bg-nyc-yellow/35 text-nyc-forest" : "bg-nyc-emerald/15 text-nyc-emerald"}">
                      ${escapeHtml(t(`directory.accessLabels.${ch.access}`))}
                    </span>
                  </div>

                  <p class="text-xs sm:text-sm text-nyc-ink/85 leading-relaxed">${escapeHtml(purpose)}</p>

                  ${dontPost ? `
                    <div class="px-3 py-2 rounded-xl bg-nyc-coral/10 border border-nyc-coral/25 text-xs text-nyc-coral">
                      <strong>${escapeHtml(t("directory.dontPostLabel"))}</strong> ${escapeHtml(dontPost)}
                    </div>
                  ` : ""}
                </div>

                <div class="flex items-center justify-between gap-2 pt-2 border-t border-nyc-border/70">
                  <span class="text-[11px] font-mono uppercase text-nyc-muted">${escapeHtml(t(`directory.typeLabels.${ch.type}`))}</span>
                  <div class="flex items-center gap-1.5">
                    <button type="button" data-copy-link="${getDiscordUrl(ch.channelId)}" class="px-2.5 py-1 rounded-lg bg-white border border-nyc-border hover:border-nyc-forest text-xs font-semibold text-nyc-ink transition">${escapeHtml(t("directory.copyLink"))}</button>
                    <a href="${getDiscordUrl(ch.channelId)}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded-lg bg-nyc-forest hover:bg-nyc-forestLight text-white text-xs font-semibold transition">${escapeHtml(t("directory.openDiscord"))}</a>
                  </div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `);
  });

  container.innerHTML = htmlParts.join("");
  if (emptyEl) emptyEl.classList.toggle("hidden", shownChannels > 0);
  if (countEl) {
    countEl.textContent = String(t("directory.showingCount"))
      .replace("{shown}", shownChannels)
      .replace("{total}", totalChannels);
  }

  container.querySelectorAll("[data-toggle-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cid = btn.getAttribute("data-toggle-cat");
      if (state.collapsedCategories.has(cid)) state.collapsedCategories.delete(cid);
      else state.collapsedCategories.add(cid);
      renderDirectory();
    });
  });

  container.querySelectorAll("[data-copy-link]").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyToClipboard(btn.getAttribute("data-copy-link"), t("directory.copiedToast"));
    });
  });
}

function renderFinder() {
  const intentsEl = document.getElementById("finder-intents");
  const resultEl = document.getElementById("finder-result");
  if (!intentsEl || !resultEl) return;

  const allChannelsMap = {};
  SERVER_STRUCTURE.categories.forEach((c) => c.channels.forEach((ch) => { allChannelsMap[ch.id] = ch; }));

  intentsEl.innerHTML = SERVER_STRUCTURE.finderIntents.map((intent) => {
    const active = state.selectedIntent === intent.id;
    return `
      <button type="button" data-intent="${intent.id}" class="p-3.5 rounded-2xl border text-left transition flex items-center gap-3 ${active ? "bg-nyc-forest text-white border-nyc-forest shadow-md" : "bg-white border-nyc-border text-nyc-ink hover:border-nyc-forest"}">
        <span class="text-lg shrink-0">${intent.icon}</span>
        <span class="text-xs sm:text-sm font-semibold leading-snug">${escapeHtml(t(`finder.intents.${intent.id}.label`))}</span>
      </button>
    `;
  }).join("");

  intentsEl.querySelectorAll("[data-intent]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedIntent = btn.getAttribute("data-intent");
      renderFinder();
    });
  });

  const current = SERVER_STRUCTURE.finderIntents.find((i) => i.id === state.selectedIntent) || SERVER_STRUCTURE.finderIntents[0];
  resultEl.innerHTML = `
    <div class="space-y-2">
      <span class="inline-block px-3 py-1 rounded-full bg-nyc-soft text-nyc-forest font-mono text-xs font-bold">${escapeHtml(t("finder.recommendedLabel"))}</span>
      <h3 class="text-xl sm:text-2xl font-extrabold text-nyc-forest flex items-center gap-2">
        <span>${current.icon}</span>
        <span>${escapeHtml(t(`finder.intents.${current.id}.label`))}</span>
      </h3>
      <p class="text-sm text-nyc-muted leading-relaxed">${escapeHtml(t(`finder.intents.${current.id}.reason`))}</p>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
      ${current.channels.map((chId) => {
        const ch = allChannelsMap[chId];
        if (!ch) return "";
        return `
          <a href="${getDiscordUrl(ch.channelId)}" target="_blank" rel="noopener noreferrer" class="p-4 rounded-2xl bg-nyc-cream border border-nyc-border hover:border-nyc-forest transition group flex flex-col justify-between gap-2">
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono font-bold text-sm text-nyc-forest group-hover:text-nyc-emerald truncate">${getChannelIcon(ch.type)} ${ch.emoji} ${escapeHtml(ch.name)}</span>
              <span class="text-xs text-nyc-muted group-hover:text-nyc-forest">↗</span>
            </div>
            <p class="text-xs text-nyc-muted leading-relaxed">${escapeHtml(t(`directory.channels.${ch.id}.purpose`))}</p>
          </a>
        `;
      }).join("")}
    </div>
  `;
}

function renderRoleMiniCard(role) {
  return `
    <div class="p-3.5 rounded-2xl bg-nyc-cream/65 border border-nyc-border flex items-start gap-2.5">
      <span class="w-3 h-3 rounded-full mt-1 shrink-0 ring-2 ring-black/10" style="background-color: ${role.color}"></span>
      <div class="min-w-0 space-y-1">
        <div class="font-bold text-xs sm:text-sm text-nyc-forest leading-tight">${escapeHtml(role.name)}</div>
        <p class="text-[11px] sm:text-xs text-nyc-muted leading-relaxed">${escapeHtml(t(`roles.desc.${role.id}`))}</p>
      </div>
    </div>
  `;
}

function renderRoles() {
  const pillsWrap = document.getElementById("role-filter-pills");
  const container = document.getElementById("roles-container");
  if (!pillsWrap || !container) return;

  const filterKeys = ["all", "staff", "special", "tech", "community"];
  pillsWrap.innerHTML = filterKeys.map((fk) => {
    const active = state.roleFilter === fk;
    return `<button type="button" data-role-filter="${fk}" class="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition ${active ? "bg-nyc-forest text-white shadow-sm" : "bg-white border border-nyc-border text-nyc-muted hover:border-nyc-forest"}">${escapeHtml(t(`roles.filters.${fk}`))}</button>`;
  }).join("");

  pillsWrap.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.roleFilter = btn.getAttribute("data-role-filter");
      renderRoles();
    });
  });

  const show = (section) => state.roleFilter === "all" || state.roleFilter === section;
  let html = "";

  if (show("staff")) {
    const ex = SERVER_STRUCTURE.roles.executive;
    html += `
      <!-- Executive Hierarchy Pyramid -->
      <div class="bg-white border border-nyc-border rounded-3xl p-5 sm:p-7 shadow-sm space-y-6">
        <div>
          <h3 class="text-lg sm:text-xl font-extrabold text-nyc-forest">${escapeHtml(t("roles.sections.execTitle"))}</h3>
          <p class="text-xs sm:text-sm text-nyc-muted">${escapeHtml(t("roles.sections.execSub"))}</p>
        </div>

        <!-- Tier 1: Owner -->
        <div class="flex flex-col items-center">
          <div class="max-w-md w-full p-4 rounded-2xl bg-nyc-forest text-nyc-cream border border-nyc-forestLight shadow-md text-center space-y-1.5">
            <div class="inline-flex items-center gap-2 font-extrabold text-sm sm:text-base">
              <span class="w-3 h-3 rounded-full" style="background-color: ${ex.owner.color}"></span>
              <span>${escapeHtml(ex.owner.name)}</span>
            </div>
            <p class="text-xs text-nyc-cream/80">${escapeHtml(t(`roles.desc.${ex.owner.id}`))}</p>
          </div>
          <div class="w-0.5 h-6 bg-nyc-border"></div>
        </div>

        <!-- Tier 2: Core Leadership -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          ${ex.coreLeaders.map(renderRoleMiniCard).join("")}
        </div>

        <!-- Connector & Tier 3: Team NYC -->
        <div class="flex flex-col items-center">
          <div class="w-0.5 h-6 bg-nyc-border"></div>
          <div class="max-w-lg w-full p-3.5 rounded-2xl bg-nyc-soft border border-nyc-border text-center space-y-1">
            <div class="inline-flex items-center gap-2 font-bold text-sm text-nyc-forest">
              <span class="w-3 h-3 rounded-full border border-black/15" style="background-color: ${ex.umbrella.color}"></span>
              <span>${escapeHtml(ex.umbrella.name)}</span>
            </div>
            <p class="text-xs text-nyc-muted">${escapeHtml(t(`roles.desc.${ex.umbrella.id}`))}</p>
          </div>
        </div>

        <!-- 3 Separated Departments -->
        <div class="pt-4 border-t border-nyc-border space-y-4">
          <div>
            <h4 class="text-base sm:text-lg font-extrabold text-nyc-forest">${escapeHtml(t("roles.sections.deptsTitle"))}</h4>
            <p class="text-xs sm:text-sm text-nyc-muted">${escapeHtml(t("roles.sections.deptsSub"))}</p>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
            ${SERVER_STRUCTURE.roles.departments.map((dept) => `
              <div class="rounded-2xl bg-nyc-cream/70 border border-nyc-border p-4 space-y-4 flex flex-col">
                <div class="pb-3 border-b border-nyc-border space-y-1">
                  <div class="flex items-center gap-2 font-extrabold text-sm sm:text-base text-nyc-forest">
                    <span>${dept.icon}</span>
                    <span class="w-2.5 h-2.5 rounded-full" style="background-color: ${dept.headerRole.color}"></span>
                    <span>${escapeHtml(dept.headerRole.name)}</span>
                  </div>
                  <p class="text-xs text-nyc-muted">${escapeHtml(t(`roles.desc.${dept.headerRole.id}`))}</p>
                </div>

                <div class="space-y-2.5">
                  ${dept.ladder.map((r, idx) => `
                    <div class="relative pl-4 border-l-2 border-nyc-border">
                      <div class="p-3 rounded-xl bg-white border border-nyc-border space-y-1">
                        <div class="flex items-center justify-between gap-2">
                          <div class="flex items-center gap-2 min-w-0">
                            <span class="w-2.5 h-2.5 rounded-full shrink-0 border border-black/15" style="background-color: ${r.color}"></span>
                            <span class="font-bold text-xs text-nyc-forest truncate">${escapeHtml(r.name)}</span>
                          </div>
                          <span class="px-1.5 py-0.5 rounded bg-nyc-soft text-[10px] font-mono font-semibold text-nyc-muted shrink-0">${escapeHtml(r.tier)}</span>
                        </div>
                        <p class="text-[11px] text-nyc-muted leading-relaxed">${escapeHtml(t(`roles.desc.${r.id}`))}</p>
                      </div>
                    </div>
                  `).join("")}
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  if (show("special")) {
    html += `
      <div class="bg-white border border-nyc-border rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
        <div>
          <h3 class="text-lg font-extrabold text-nyc-forest">${escapeHtml(t("roles.sections.specialTitle"))}</h3>
          <p class="text-xs sm:text-sm text-nyc-muted">${escapeHtml(t("roles.sections.specialSub"))}</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          ${SERVER_STRUCTURE.roles.courseAndSpecial.map(renderRoleMiniCard).join("")}
        </div>
      </div>
    `;
  }

  if (show("tech")) {
    html += `
      <div class="bg-white border border-nyc-border rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
        <div>
          <h3 class="text-lg font-extrabold text-nyc-forest">${escapeHtml(t("roles.sections.techTitle"))}</h3>
          <p class="text-xs sm:text-sm text-nyc-muted">${escapeHtml(t("roles.sections.techSub"))}</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          ${SERVER_STRUCTURE.roles.techLab.map(renderRoleMiniCard).join("")}
        </div>
      </div>
    `;
  }

  if (show("community")) {
    html += `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div class="bg-white border border-nyc-border rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
          <div>
            <h3 class="text-lg font-extrabold text-nyc-forest">${escapeHtml(t("roles.sections.academicTitle"))}</h3>
            <p class="text-xs sm:text-sm text-nyc-muted">${escapeHtml(t("roles.sections.academicSub"))}</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${SERVER_STRUCTURE.roles.academic.map(renderRoleMiniCard).join("")}
          </div>
        </div>

        <div class="bg-white border border-nyc-border rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
          <div>
            <h3 class="text-lg font-extrabold text-nyc-forest">${escapeHtml(t("roles.sections.pingsTitle"))}</h3>
            <p class="text-xs sm:text-sm text-nyc-muted">${escapeHtml(t("roles.sections.pingsSub"))}</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${SERVER_STRUCTURE.roles.pingsAndIdentity.map(renderRoleMiniCard).join("")}
          </div>
        </div>
      </div>
    `;
  }

  container.innerHTML = html;
}

/* =========================================================================
   9. MR. BOT COMMANDS & LIVE TYPING ANIMATION SIMULATOR
   ========================================================================= */
const ALL_BOT_COMMANDS = SERVER_STRUCTURE.botCommandCategories.flatMap((c) =>
  c.commands.map((cmd) => ({ ...cmd, categoryId: c.id }))
);

let demoTimers = [];
function clearDemoTimers() {
  demoTimers.forEach((id) => clearTimeout(id));
  demoTimers = [];
}

/* Leaderboard demo (!lb): image-style board + a working view dropdown */
const LB_RANK_STYLES = {
  1: { badge: "bg-[#F5B301] text-[#1A1300]", row: "border-[#F5B301]/70 bg-[#F5B301]/10", val: "text-[#F5B301]", bar: "bg-[#F5B301]" },
  2: { badge: "bg-[#DCE3EC] text-[#11161D]", row: "border-[#C9D3E0]/60 bg-white/[0.06]", val: "text-white", bar: "bg-[#DCE3EC]" },
  3: { badge: "bg-[#F08A24] text-[#1D0F00]", row: "border-[#F08A24]/70 bg-[#F08A24]/10", val: "text-[#F08A24]", bar: "bg-[#F08A24]" }
};
const LB_RANK_DEFAULT = { badge: "bg-white/10 text-white/60", row: "border-white/[0.06] bg-white/[0.03]", val: "text-white", bar: "bg-white/70" };

function lbAvatarHue(name) {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.codePointAt(0)) % 360;
  return h;
}

function renderLbBoard(view) {
  return view.rows.map((r, i) => {
    const rank = i + 1;
    const st = LB_RANK_STYLES[rank] || LB_RANK_DEFAULT;
    const meta = r.xp ? `@${r.handle} • ${r.xp}` : `@${r.handle} • Level ${r.level}`;
    const bar = typeof r.progress === "number"
      ? `<div class="mt-1 h-[3px] rounded-full bg-white/10 overflow-hidden"><div class="h-full rounded-full ${st.bar}" style="width:${r.progress}%"></div></div>`
      : "";
    const initial = (r.name.match(/[A-Za-z0-9]/) || ["?"])[0].toUpperCase();
    return `
      <div class="flex items-center gap-2 rounded-md border px-2 py-1.5 ${st.row}">
        <span class="w-6 h-5 shrink-0 rounded text-[10px] font-extrabold flex items-center justify-center ${st.badge}">#${rank}</span>
        <span class="w-6 h-6 shrink-0 rounded-full flex items-center justify-center text-[10px] font-bold text-white" style="background:hsl(${lbAvatarHue(r.name)} 45% 38%)" aria-hidden="true">${escapeHtml(initial)}</span>
        <div class="min-w-0 flex-1">
          <div class="text-[11px] sm:text-xs font-bold text-white truncate">${escapeHtml(r.name)}</div>
          <div class="text-[9px] sm:text-[10px] text-white/45 truncate">${escapeHtml(meta)}</div>
          ${bar}
        </div>
        <span class="shrink-0 text-[10px] sm:text-[11px] font-bold ${st.val}">${escapeHtml(r.value)}</span>
      </div>`;
  }).join("");
}

function renderLbSelect(cmdId, views, activeKey) {
  const active = views.find((v) => v.key === activeKey) || views[0];
  return `
    <div class="relative max-w-xl mt-2" data-lb-select data-lb-cmd="${escapeHtml(cmdId)}">
      <button type="button" data-lb-toggle aria-haspopup="listbox" aria-expanded="false"
        class="w-full flex items-center justify-between gap-3 rounded-lg bg-[#111814] border border-white/10 hover:border-white/25 px-3 py-2.5 text-sm text-white transition">
        <span class="flex items-center gap-2"><span aria-hidden="true">${active.icon}</span>${escapeHtml(active.label)}</span>
        <svg class="w-4 h-4 text-white/70" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06z" clip-rule="evenodd"/></svg>
      </button>
      <div data-lb-menu role="listbox" class="hidden absolute left-0 right-0 bottom-full mb-1 z-20 rounded-lg bg-[#111814] border border-white/15 shadow-xl overflow-hidden">
        ${views.map((v) => `
          <button type="button" role="option" data-lb-option="${escapeHtml(v.key)}" aria-selected="${v.key === active.key}"
            class="w-full flex items-center gap-2 px-3 py-2 text-sm text-left transition ${v.key === active.key ? "bg-white/10 text-white" : "text-nyc-cream/80 hover:bg-white/5"}">
            <span aria-hidden="true">${v.icon}</span>${escapeHtml(v.label)}
          </button>`).join("")}
      </div>
    </div>`;
}

function bindLbDropdown(feed) {
  if (feed.dataset.lbBound) return;
  feed.dataset.lbBound = "1";
  const closeAll = () => feed.querySelectorAll("[data-lb-select]").forEach((sel) => {
    sel.querySelector("[data-lb-menu]")?.classList.add("hidden");
    sel.querySelector("[data-lb-toggle]")?.setAttribute("aria-expanded", "false");
  });
  feed.addEventListener("click", (e) => {
    const toggle = e.target.closest("[data-lb-toggle]");
    const option = e.target.closest("[data-lb-option]");
    if (toggle) {
      const menu = toggle.parentElement.querySelector("[data-lb-menu]");
      const open = menu.classList.contains("hidden");
      closeAll();
      menu.classList.toggle("hidden", !open);
      toggle.setAttribute("aria-expanded", String(open));
      return;
    }
    if (option) {
      const sel = option.closest("[data-lb-select]");
      const cmd = ALL_BOT_COMMANDS.find((c) => c.id === sel.dataset.lbCmd);
      const views = cmd?.demoEmbed?.board?.views;
      const view = views?.find((v) => v.key === option.dataset.lbOption);
      if (!view) return;
      const boardEl = feed.querySelector("[data-lb-board]");
      if (boardEl) boardEl.innerHTML = renderLbBoard(view);
      sel.outerHTML = renderLbSelect(cmd.id, views, view.key);
    }
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-lb-select]")) closeAll();
  });
  feed.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAll();
  });
}

/* Mini Discord markdown for demo embeds:
   `code` chips, **bold**, *italic*, @mentions and <#channel> mentions */
function formatDemoMd(str) {
  return escapeHtml(str)
    .replace(/`([^`]+)`/g, '<code class="px-1 py-px rounded bg-black/40 border border-white/10 font-mono text-[0.85em] text-nyc-cream">$1</code>')
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-white font-bold">$1</strong>')
    .replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>')
    .replace(/&lt;#(.+?)&gt;/g, '<span class="px-1 rounded bg-[#5865F2]/30 text-[#C9CDFB] font-medium"># $1</span>')
    .replace(/(^|[\s(])@(\w+)/g, '$1<span class="px-1 rounded bg-[#5865F2]/30 text-[#C9CDFB] font-medium">@$2</span>');
}

// /help body, built from the command list on this page so it never goes stale
function buildHelpSections() {
  return SERVER_STRUCTURE.botCommandCategories.map((cat) => ({
    heading: t(`commands.categories.${cat.id}.name`),
    note: t(`commands.categories.${cat.id}.desc`),
    items: cat.commands.map((c) => ({ cmds: [c.syntax, ...c.aliases], desc: t(`commands.items.${c.id}`) }))
  }));
}

function renderDemoSections(sections, dividers) {
  return sections.map((s) => {
    const body = s.items
      ? `<div class="space-y-2.5 pt-1">${s.items.map((it) => `
          <div>
            <div class="text-xs sm:text-sm text-nyc-cream/85">• ${it.cmds.map((c) => formatDemoMd("`" + c + "`")).join(" • ")}</div>
            <div class="text-[11px] sm:text-xs text-nyc-cream/60 mt-0.5">${escapeHtml(it.desc)}</div>
          </div>`).join("")}</div>`
      : `<div class="text-xs sm:text-sm text-nyc-cream/85 leading-relaxed whitespace-pre-line">${formatDemoMd(s.text)}</div>`;
    return `
      <div class="${dividers ? "mt-3 pt-3 border-t border-white/10" : "pt-2"} space-y-1">
        <div class="font-bold ${dividers ? "text-base sm:text-lg" : "text-sm"} text-white">${escapeHtml(s.heading)}</div>
        ${s.note ? `<div class="text-xs sm:text-sm italic text-nyc-cream/70">${escapeHtml(s.note)}</div>` : ""}
        ${body}
      </div>`;
  }).join("");
}

function renderDemoThumb(kind) {
  if (kind === "bot") {
    return `<img src="image.png" alt="" width="64" height="64" class="float-right ml-3 mb-2 w-14 h-14 sm:w-16 sm:h-16 rounded-lg bg-white object-cover" />`;
  }
  if (kind === "server") {
    return `<div class="float-right ml-3 mb-2 w-14 h-14 sm:w-16 sm:h-16 rounded-lg bg-nyc-forest flex items-center justify-center p-2" aria-hidden="true"><img src="nyc-logo.webp" alt="" width="56" height="38" class="w-full h-auto" /></div>`;
  }
  return "";
}

// Image-style rank card (!r) — sample values only
function renderRankCard(rc) {
  const initial = (rc.handle.match(/[A-Za-z0-9]/) || ["?"])[0].toUpperCase();
  return `
    <div class="max-w-md rounded-2xl p-4 sm:p-5 flex items-center gap-4 sm:gap-5 shadow-md" style="background:linear-gradient(120deg, #1B4A5A 0%, #1A2F4A 55%, #241D48 100%)">
      <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#F5A524] ring-4 ring-[#F5A524]/25 flex items-center justify-center shrink-0 text-2xl sm:text-3xl font-extrabold text-white" aria-hidden="true">${escapeHtml(initial)}</div>
      <div class="flex-1 min-w-0">
        <div class="inline-block text-lg sm:text-xl font-extrabold text-white border-b-2 border-[#F5A524] pb-0.5 truncate max-w-full">${escapeHtml(rc.handle)}</div>
        <div class="mt-1.5 text-xs sm:text-sm text-white/85">Level: ${escapeHtml(String(rc.level))} XP: ${escapeHtml(rc.xp)} / ${escapeHtml(rc.xpMax)} Rank: ${escapeHtml(String(rc.rank))}</div>
        <div class="mt-2 h-3 rounded-full bg-black/30 overflow-hidden"><div class="h-full rounded-full bg-[#F5A524]" style="width:${Number(rc.progress) || 0}%"></div></div>
      </div>
    </div>`;
}

// "Commands matching …" picker shown above the input while a slash command is typed
function renderDemoSuggest(sug, typed) {
  const el = document.getElementById("demo-suggest");
  if (!el) return;
  const q = typed.trim();
  const matches = sug && q.length >= sug.prefix.length ? sug.options.filter((o) => o.name.startsWith(q)) : [];
  if (!matches.length) {
    el.classList.add("hidden");
    el.innerHTML = "";
    return;
  }
  el.innerHTML = `
    <div class="px-3 pt-2.5 pb-1.5 text-[11px] text-nyc-cream/60">Commands matching <span class="text-nyc-cream/90 font-semibold">${escapeHtml(q)}</span></div>
    <div class="max-h-[220px] overflow-y-auto pb-1.5">
      ${matches.map((o, i) => `
        <div class="flex items-center gap-3 mx-1.5 px-2 py-1.5 rounded-md ${i === 0 ? "bg-white/10" : ""}">
          <img src="image.png" alt="" width="28" height="28" class="w-7 h-7 rounded-full bg-white object-cover shrink-0" />
          <div class="min-w-0 flex-1">
            <div class="text-xs sm:text-sm font-semibold text-white truncate">${escapeHtml(o.name)}</div>
            <div class="text-[11px] text-nyc-cream/55 truncate">${escapeHtml(o.desc)}</div>
          </div>
          <span class="hidden sm:inline text-[10px] text-nyc-cream/40 shrink-0">Mr. Bot</span>
        </div>`).join("")}
    </div>`;
  el.classList.remove("hidden");
}

function buildBotReplyBody(cmd) {
  const e = cmd.demoEmbed;
  if (e.rankCard) return renderRankCard(e.rankCard);

  const sections = e.helpCatalog ? buildHelpSections() : (e.sections || []);
  const sectionsHtml = sections.length ? renderDemoSections(sections, !!e.dividers) : "";
  const fieldsHtml = Array.isArray(e.fields) && e.fields.length
    ? `<div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
        ${e.fields.map((f) => `
          <div class="space-y-0.5">
            <div class="text-xs font-bold text-white">${escapeHtml(f.name)}</div>
            <div class="text-xs text-nyc-cream/90">${formatDemoMd(f.value)}</div>
          </div>`).join("")}
      </div>`
    : "";
  const linesHtml = Array.isArray(e.lines) && e.lines.length
    ? `<div class="space-y-1 text-xs text-nyc-cream/85 font-mono leading-relaxed">${e.lines.map((line) => `<div>${escapeHtml(line)}</div>`).join("")}</div>`
    : "";
  const lbViews = e.board?.views;
  const boardHtml = lbViews?.length
    ? `<div data-lb-board class="rounded-lg bg-[#0B0F14] border border-white/5 p-2.5 space-y-1.5">${renderLbBoard(lbViews[0])}</div>`
    : "";
  const selectHtml = lbViews?.length ? renderLbSelect(cmd.id, lbViews, lbViews[0].key) : "";
  const big = !!(boardHtml || e.dividers);
  const accentStyle = e.accent ? ` style="border-left:4px solid ${e.accent}"` : "";

  return `
    <div class="rounded-lg bg-[#121214] border border-white/10 p-4 max-w-xl shadow-md ${boardHtml ? "" : "max-h-[420px] overflow-y-auto"}"${accentStyle}>
      ${renderDemoThumb(e.thumbnail)}
      <div class="space-y-2">
        <div class="font-bold ${big ? "text-lg sm:text-xl" : "text-sm sm:text-base"} text-white">${escapeHtml(e.title)}</div>
        ${e.subtitle ? `<div class="text-[11px] sm:text-xs text-nyc-cream/60">${formatDemoMd(e.subtitle)}</div>` : ""}
        ${boardHtml}
        ${e.description ? `<div class="text-xs sm:text-sm text-nyc-cream/90 leading-relaxed whitespace-pre-line">${formatDemoMd(e.description)}</div>` : ""}
        ${sectionsHtml}
        ${fieldsHtml}
        ${linesHtml}
        ${e.footer ? `<div class="pt-1.5 border-t border-white/10 text-[11px] text-nyc-cream/55">${escapeHtml(e.footer)}</div>` : ""}
      </div>
      <div class="clear-both"></div>
    </div>
    ${selectHtml}
    ${e.ephemeral ? `
      <div class="mt-1.5 flex items-center gap-1.5 text-[11px] text-nyc-cream/50">
        <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>
        <span>Only you can see this •</span><span class="text-[#00A8FC]">Dismiss message</span>
      </div>` : ""}`;
}

const demoVariantIdx = {};

function playCommandDemo(cmdId) {
  const base = ALL_BOT_COMMANDS.find((c) => c.id === cmdId) || ALL_BOT_COMMANDS[0];
  if (!base) return;

  // Commands with several demo variants (e.g. enable/disable) alternate on each play
  let cmd = base;
  if (Array.isArray(base.demoVariants) && base.demoVariants.length) {
    const next = ((demoVariantIdx[base.id] ?? -1) + 1) % base.demoVariants.length;
    demoVariantIdx[base.id] = next;
    cmd = { ...base, ...base.demoVariants[next] };
  }

  clearDemoTimers();
  state.activeDemoCmdId = cmd.id;

  document.querySelectorAll(".cmd-demo-btn").forEach((btn) => {
    const isThis = btn.getAttribute("data-demo-cmd") === cmd.id;
    btn.classList.toggle("bg-nyc-emerald", isThis);
    btn.classList.toggle("text-white", isThis);
    btn.classList.toggle("bg-nyc-soft", !isThis);
    btn.classList.toggle("text-nyc-forest", !isThis);
  });

  const channelLabel = document.getElementById("demo-channel-label");
  const feed = document.getElementById("demo-chat-feed");
  const typedEl = document.getElementById("demo-typed-text");
  const caretEl = document.getElementById("demo-caret");
  const placeholderEl = document.getElementById("demo-placeholder");
  if (!feed || !typedEl) return;
  bindLbDropdown(feed);

  if (channelLabel) channelLabel.textContent = cmd.demoChannel;
  feed.innerHTML = "";
  typedEl.textContent = "";
  renderDemoSuggest(null, "");
  if (caretEl) caretEl.classList.remove("hidden");
  if (placeholderEl) placeholderEl.classList.add("hidden");

  const text = cmd.demoInput;
  const sug = cmd.demoSuggestions;
  let idx = 0;

  const typeNext = () => {
    if (idx < text.length) {
      typedEl.textContent += text[idx];
      idx++;
      renderDemoSuggest(sug, typedEl.textContent);
      // Linger once the picker first opens so the options can be read
      const pause = sug && typedEl.textContent.trim() === sug.prefix ? 1100 : 0;
      demoTimers.push(setTimeout(typeNext, pause + 42 + Math.random() * 28));
    } else {
      demoTimers.push(setTimeout(() => {
        typedEl.textContent = "";
        renderDemoSuggest(null, "");
        if (caretEl) caretEl.classList.add("hidden");
        if (placeholderEl) placeholderEl.classList.remove("hidden");

        feed.innerHTML = `
          <div class="flex items-start gap-3 embed-pop">
            <div class="w-8 h-8 rounded-full bg-nyc-lime text-nyc-forest font-extrabold text-xs flex items-center justify-center shrink-0">U</div>
            <div class="min-w-0">
              <div class="flex items-center gap-2 text-xs">
                <span class="font-bold text-white">You</span>
                <span class="text-[10px] text-nyc-cream/45 font-mono">Today at 10:42</span>
              </div>
              <div class="mt-0.5 font-mono text-xs sm:text-sm text-nyc-lime">${escapeHtml(text)}</div>
            </div>
          </div>
          <div id="demo-bot-typing-row" class="flex items-center gap-2.5 text-xs text-nyc-cream/70 pl-1">
            <span class="flex items-center gap-1">
              <span class="bot-dot w-1.5 h-1.5 rounded-full bg-nyc-lime inline-block"></span>
              <span class="bot-dot w-1.5 h-1.5 rounded-full bg-nyc-lime inline-block"></span>
              <span class="bot-dot w-1.5 h-1.5 rounded-full bg-nyc-lime inline-block"></span>
            </span>
            <span>${escapeHtml(t("commands.botTyping"))}...</span>
          </div>
        `;

        demoTimers.push(setTimeout(() => {
          const typingRow = document.getElementById("demo-bot-typing-row");
          if (typingRow) typingRow.remove();

          const botHtml = `
            <div class="flex items-start gap-3 embed-pop">
              <img src="image.png" alt="Mr. Bot" width="32" height="32" class="w-8 h-8 rounded-full bg-white object-cover shrink-0 border border-nyc-lime" />
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2 text-xs mb-1.5">
                  <span class="font-bold text-white">Mr. Bot</span>
                  <span class="px-1.5 py-0.5 rounded bg-[#5865F2] text-white text-[10px] font-bold tracking-wide">✓ APP</span>
                  <span class="text-[10px] text-nyc-cream/45 font-mono">09:14</span>
                </div>
                ${buildBotReplyBody(cmd)}
              </div>
            </div>
          `;
          feed.insertAdjacentHTML("beforeend", botHtml);
        }, 680));
      }, 260));
    }
  };

  typeNext();
}

function renderBotCommands() {
  const pillsWrap = document.getElementById("command-filter-pills");
  const container = document.getElementById("commands-container");
  if (!pillsWrap || !container) return;

  const filterKeys = ["all", "cmdcat-teams", "cmdcat-progression", "cmdcat-voice"];
  pillsWrap.innerHTML = filterKeys.map((fk) => {
    const active = state.cmdFilter === fk;
    return `<button type="button" data-cmd-filter="${fk}" class="cmd-filter-btn px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition ${active ? "bg-nyc-forest text-white shadow-sm" : "bg-white border border-nyc-border text-nyc-muted hover:border-nyc-forest"}">${escapeHtml(t(`commands.filters.${fk}`))}</button>`;
  }).join("");

  const visibleCats = SERVER_STRUCTURE.botCommandCategories.filter(
    (c) => state.cmdFilter === "all" || state.cmdFilter === c.id
  );
  const collapsed = state.collapsedCmdCats;
  const allCollapsed = visibleCats.every((c) => collapsed.has(c.id));

  // Expand / collapse every visible category at once
  pillsWrap.insertAdjacentHTML("beforeend", `
    <button type="button" id="cmd-toggle-all" class="ml-auto px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-white border border-nyc-border text-nyc-forest hover:border-nyc-forest transition inline-flex items-center gap-1.5">
      <svg class="w-3.5 h-3.5 transition-transform ${allCollapsed ? "" : "rotate-180"}" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06z" clip-rule="evenodd"/></svg>
      ${escapeHtml(t(allCollapsed ? "commands.expandAll" : "commands.collapseAll"))}
    </button>`);

  pillsWrap.querySelectorAll(".cmd-filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.cmdFilter = btn.getAttribute("data-cmd-filter");
      // Picking a single category always shows it open
      if (state.cmdFilter !== "all") collapsed.delete(state.cmdFilter);
      renderBotCommands();
    });
  });

  pillsWrap.querySelector("#cmd-toggle-all")?.addEventListener("click", () => {
    const expand = visibleCats.every((c) => collapsed.has(c.id));
    visibleCats.forEach((c) => (expand ? collapsed.delete(c.id) : collapsed.add(c.id)));
    renderBotCommands();
  });

  // Keep the "Expand All / Collapse All" button in step after single toggles
  const syncToggleAll = () => {
    const btn = document.getElementById("cmd-toggle-all");
    if (!btn) return;
    const nowAll = visibleCats.every((c) => collapsed.has(c.id));
    btn.querySelector("svg")?.classList.toggle("rotate-180", !nowAll);
    btn.lastChild.textContent = " " + t(nowAll ? "commands.expandAll" : "commands.collapseAll");
  };

  container.innerHTML = visibleCats.map((cat) => {
    const isOpen = !collapsed.has(cat.id);
    return `
    <div class="bg-white border border-nyc-border rounded-3xl overflow-hidden shadow-sm" data-cmd-cat="${cat.id}">
      <h3>
        <button type="button" data-cmd-cat-toggle="${cat.id}" aria-expanded="${isOpen}" aria-controls="cmd-cat-body-${cat.id}"
          class="w-full text-left px-5 sm:px-6 py-4 bg-nyc-soft/60 hover:bg-nyc-soft transition flex items-center gap-3 ${isOpen ? "border-b border-nyc-border" : ""}">
          <span class="w-10 h-10 rounded-2xl bg-white border border-nyc-border flex items-center justify-center text-lg shrink-0" aria-hidden="true">${cat.icon}</span>
          <span class="flex-1 min-w-0 block">
            <span class="flex items-center gap-2">
              <span class="font-extrabold text-base sm:text-lg text-nyc-forest">${escapeHtml(t(`commands.categories.${cat.id}.name`))}</span>
              <span class="text-xs font-mono px-2 py-0.5 rounded-full bg-white border border-nyc-border text-nyc-muted">${cat.commands.length}</span>
            </span>
            <span class="block text-xs sm:text-sm text-nyc-muted font-normal">${escapeHtml(t(`commands.categories.${cat.id}.desc`))}</span>
          </span>
          <span class="w-8 h-8 rounded-full bg-white border border-nyc-border flex items-center justify-center shrink-0 text-nyc-forest" aria-hidden="true">
            <svg class="cmd-cat-chevron w-4 h-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06z" clip-rule="evenodd"/></svg>
          </span>
        </button>
      </h3>

      <div id="cmd-cat-body-${cat.id}" class="cmd-cat-body ${isOpen ? "" : "is-collapsed"}" ${isOpen ? "" : "inert"}>
      <div class="overflow-hidden">
      <div class="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-3.5">
        ${cat.commands.map((cmd) => {
          const isPlaying = state.activeDemoCmdId === cmd.id;
          return `
            <div class="p-4 rounded-2xl bg-nyc-cream/55 border border-nyc-border hover:border-nyc-forest/60 transition flex flex-col justify-between gap-3">
              <div class="space-y-2">
                <div class="flex flex-wrap items-center gap-1.5">
                  <code class="px-2.5 py-1 rounded-lg bg-nyc-forest text-nyc-lime font-mono text-xs font-semibold break-all">${escapeHtml(cmd.syntax)}</code>
                  ${cmd.aliases.map((al) => `<code class="px-2 py-1 rounded-lg bg-white border border-nyc-border text-nyc-ink font-mono text-[11px]">${escapeHtml(al)}</code>`).join("")}
                </div>
                <p class="text-xs sm:text-sm text-nyc-ink/85 leading-relaxed">${escapeHtml(t(`commands.items.${cmd.id}`))}</p>
              </div>

              <div class="flex items-center justify-between gap-2 pt-2 border-t border-nyc-border/70">
                <span class="text-[11px] font-mono text-nyc-muted truncate">${escapeHtml(cmd.demoChannel)}</span>
                <div class="flex items-center gap-1.5 shrink-0">
                  <button type="button" data-copy-cmd="${escapeHtml(cmd.copyText)}" class="cmd-copy-btn px-2.5 py-1 rounded-lg bg-white border border-nyc-border hover:border-nyc-forest text-xs font-semibold text-nyc-ink transition">${escapeHtml(t("commands.copyBtn"))}</button>
                  <button type="button" data-demo-cmd="${cmd.id}" class="cmd-demo-btn px-3 py-1 rounded-lg text-xs font-semibold transition ${isPlaying ? "bg-nyc-emerald text-white" : "bg-nyc-soft text-nyc-forest hover:bg-nyc-forest hover:text-white"}">${escapeHtml(t("commands.tryDemoBtn"))}</button>
                </div>
              </div>
            </div>
          `;
        }).join("")}
      </div>
      </div>
      </div>
    </div>
  `;
  }).join("");

  // Open / minimise one category without re-rendering, so it animates
  container.querySelectorAll("[data-cmd-cat-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-cmd-cat-toggle");
      const body = document.getElementById(`cmd-cat-body-${id}`);
      const open = collapsed.has(id); // currently closed → open it
      if (open) collapsed.delete(id); else collapsed.add(id);
      btn.setAttribute("aria-expanded", String(open));
      btn.classList.toggle("border-b", open);
      btn.classList.toggle("border-nyc-border", open);
      btn.querySelector(".cmd-cat-chevron")?.classList.toggle("rotate-180", open);
      if (body) {
        body.classList.toggle("is-collapsed", !open);
        body.toggleAttribute("inert", !open);
      }
      syncToggleAll();
    });
  });

  container.querySelectorAll(".cmd-demo-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cid = btn.getAttribute("data-demo-cmd");
      playCommandDemo(cid);
      document.getElementById("commands")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  container.querySelectorAll(".cmd-copy-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyToClipboard(btn.getAttribute("data-copy-cmd"), t("commands.copiedToast"));
    });
  });
}

function renderFaq() {
  const container = document.getElementById("faq-container");
  if (!container) return;
  const items = t("faq.items");
  if (!Array.isArray(items)) return;

  container.innerHTML = items.map((item, idx) => {
    const isOpen = state.openFaqIndex === idx;
    return `
      <div class="bg-white border border-nyc-border rounded-2xl overflow-hidden shadow-sm">
        <button type="button" data-faq-idx="${idx}" class="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-nyc-soft/50 transition">
          <span class="font-bold text-sm sm:text-base text-nyc-forest">${escapeHtml(item.q)}</span>
          <span class="text-nyc-muted font-bold text-lg shrink-0 transition-transform ${isOpen ? "rotate-45" : ""}">+</span>
        </button>
        <div class="${isOpen ? "block" : "hidden"} px-5 pb-4 text-xs sm:text-sm text-nyc-muted leading-relaxed border-t border-nyc-border/60 pt-3">
          ${escapeHtml(item.a)}
        </div>
      </div>
    `;
  }).join("");

  container.querySelectorAll("[data-faq-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-faq-idx"));
      state.openFaqIndex = state.openFaqIndex === idx ? -1 : idx;
      renderFaq();
    });
  });
}

/* =========================================================================
   STAFF ID CARDS — edit names, Discord handles and "since" dates here
   ========================================================================= */
const STAFF_DEPTS = {
  executive:  { label: "Executive",  color: "#7C3AED", gradient: "linear-gradient(135deg, #7C3AED 0%, #6D28D9 50%, #4C1D95 100%)" },
  moderation: { label: "Moderation", color: "#DC2626", gradient: "linear-gradient(135deg, #DC2626 0%, #B91C1C 50%, #7F1D1D 100%)" },
  mentorship: { label: "Mentorship", color: "#2563EB", gradient: "linear-gradient(135deg, #2563EB 0%, #1D4ED8 50%, #1E3A8A 100%)" },
  event:      { label: "Event",      color: "#15803D", gradient: "linear-gradient(135deg, #15803D 0%, #166534 50%, #14532D 100%)" }
};

const STAFF_REACH = {
  sm:        "Escalations only. Contact other staff first; they'll escalate it to the Server Manager",
  cm:      "Server direction, partnerships, escalations",
  mentorEvt: "Mentorship sessions, Beyond Sigma course doubts, events, workshops",
  modEvt:    "Moderation, reports, appeals, general server support, server issues, events",
  mod:       "Moderation, reports, appeals, general server support, server issues",
  mentor:    "Beyond Sigma course doubts, general doubts, projects, career guidance",
  event:     "Events, AMAs, workshops"
};

// Leave `since` empty ("") to hide the "Staff since" row.
const STAFF_CARDS = [
  { id: "NYC-S-001", name: "Aayush",      handle: "@aayushchouhan24",   since: "", role: "Server Manager",             depts: ["executive"],            reach: STAFF_REACH.sm },
  { id: "NYC-S-002", name: "Archit",      handle: "@archit_.",          since: "", role: "Community Manager",          depts: ["executive"],            reach: STAFF_REACH.cm },
  { id: "NYC-S-004", name: "Suryapratap", handle: "@valthrex",          since: "", role: "Moderator & Event Manager",  depts: ["moderation", "event"],  reach: STAFF_REACH.modEvt },
  { id: "NYC-S-005", name: "Valiant",     handle: "@valiant09",         since: "", role: "Moderator",                  depts: ["moderation"],           reach: STAFF_REACH.mod },
  { id: "NYC-S-006", name: "Aldros",      handle: "@aldros",            since: "", role: "Moderator",                  depts: ["moderation"],           reach: STAFF_REACH.mod },
  { id: "NYC-S-007", name: "Kabir",       handle: "@singhkabirrana__",  since: "", role: "Moderator",                  depts: ["moderation"],           reach: STAFF_REACH.mod },
  { id: "NYC-S-008", name: "19.e11",      handle: "@19.e11",            since: "", role: "Moderator",                  depts: ["moderation"],           reach: STAFF_REACH.mod },
  { id: "NYC-S-009", name: "Ankit",       handle: "@its_notankit",      since: "", role: "Moderator",                  depts: ["moderation"],           reach: STAFF_REACH.mod },
  { id: "NYC-S-010", name: "Bhavya",      handle: "@bhavya.001_",       since: "", role: "Mentor & Event Manager",     depts: ["mentorship", "event"],  reach: STAFF_REACH.mentorEvt },
  { id: "NYC-S-011", name: "hrst",        handle: "@pixel_411",         since: "", role: "Mentor",                     depts: ["mentorship"],           reach: STAFF_REACH.mentor },
  { id: "NYC-S-012", name: "Frinad",      handle: "@frinad.8555",       since: "", role: "Mentor",                     depts: ["mentorship"],           reach: STAFF_REACH.mentor },
  { id: "NYC-S-013", name: "R4Ga",        handle: "@waddaphakk",        since: "", role: "Event Manager",              depts: ["event"],                reach: STAFF_REACH.event },
  // Last in the list = left of the front card (the carousel is a ring)
  { id: "NYC-S-003", name: "Rishi",       handle: "@rishi_code",        since: "", role: "Community Manager",          depts: ["executive"],            reach: STAFF_REACH.cm }
];

let staffFilter = "all";

function staffInitials(name) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("") || "?";
}

// Signature bars generated from the name + ID, so every card looks unique
function staffWave(seed) {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return Array.from({ length: 30 }, () => {
    h = (h * 1103515245 + 12345) >>> 0;
    return `<i style="height:${6 + (h % 30)}px"></i>`;
  }).join("");
}

/* =========================================================================
   CIRCULAR CAROUSEL — vanilla JS port of React Bits <CircularCarousel /> (JS-CSS)
   Supports all 4 presets (cylinder, orbit, wheel, panorama), custom DOM cards
   via renderItem, spring physics, momentum throw, parallax, stretch, depth fade,
   and rolling odometer captions.
   https://reactbits.dev/components/circular-carousel
   ========================================================================= */
const CC_PRESETS = {
  cylinder: { axis: "y", tilt: -5, perspective: 2500, curve: 1, spread: 1, inward: false, billboard: false, backfaces: true, window: 0 },
  orbit:    { axis: "y", tilt: -16, perspective: 1500, curve: 0, spread: 1.45, inward: false, billboard: true, backfaces: false, window: 0 },
  wheel:    { axis: "x", tilt: 0, perspective: 1800, curve: 0, spread: 1, inward: false, billboard: false, backfaces: true, window: 1.7 },
  panorama: { axis: "y", tilt: 0, perspective: 0, curve: 1, spread: 1, inward: true, billboard: false, backfaces: false, window: 0 }
};

function createCircularCarousel(host, opts = {}) {
  const INTRO_LENGTH = { assemble: 1500, rise: 1400, spin: 1800, none: 0 };
  const TILES = 8;
  const OVERLAP = 2.5;
  const DRAG_THRESHOLD = 5;
  const SPRING = 118;
  const SETTLE_SPEED = 9;
  const CAPTION_SPACE = 76;
  const TO_RAD = Math.PI / 180;

  const clampNum = (v, min, max) => Math.min(max, Math.max(min, v));
  const wrapDeg = (deg) => ((((deg + 180) % 360) + 360) % 360) - 180;
  const easeOut4 = (v) => 1 - Math.pow(1 - v, 4);
  const easeOut5 = (v) => 1 - Math.pow(1 - v, 5);
  const rotX = (p, deg) => {
    const r = deg * TO_RAD, c = Math.cos(r), s = Math.sin(r);
    return [p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c];
  };
  const rotY = (p, deg) => {
    const r = deg * TO_RAD, c = Math.cos(r), s = Math.sin(r);
    return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c];
  };

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const shape = CC_PRESETS[opts.preset] ? opts.preset : "cylinder";
  const layout = CC_PRESETS[shape];
  const axis = layout.axis;

  const cfg = {
    preset: shape,
    layout,
    axis,
    intro: reduced ? "none" : (opts.intro in INTRO_LENGTH ? opts.intro : "rise"),
    cardWidth: Math.max(40, opts.cardWidth ?? 220),
    aspectRatio: clampNum(opts.aspectRatio ?? 1, 0.2, 5),
    gap: opts.gap ?? 25,
    curve: layout.billboard || opts.renderItem ? 0 : clampNum(opts.curve ?? layout.curve, 0, 1),
    tilt: opts.tilt ?? layout.tilt,
    perspectiveOpt: opts.perspective,
    autoplay: reduced ? "off" : (opts.autoplay ?? "drift"),
    speed: opts.speed ?? 14,
    interval: Math.max(0.5, opts.interval ?? 3),
    direction: opts.direction ?? "left",
    draggable: opts.draggable ?? true,
    momentum: clampNum(opts.momentum ?? 0.6, 0, 1),
    snap: opts.snap ?? true,
    pauseOnHover: opts.pauseOnHover ?? true,
    focusOnClick: opts.focusOnClick ?? true,
    parallax: reduced ? 0 : clampNum(opts.parallax ?? 0.3, 0, 1),
    stretch: reduced ? 0 : clampNum(opts.stretch ?? 0.5, 0, 1),
    depthFade: clampNum(opts.depthFade ?? 0.55, 0, 1),
    fadeColor: opts.fadeColor ?? "#F7F7F2",
    innerShade: clampNum(opts.innerShade ?? 0.6, 0, 1),
    cornerRadius: Math.max(0, opts.cornerRadius ?? 12),
    captions: Boolean(opts.captions),
    ariaLabel: opts.ariaLabel ?? "Staff carousel",
    renderItem: typeof opts.renderItem === "function" ? opts.renderItem : null,
    isPaused: typeof opts.isPaused === "function" ? opts.isPaused : null,
    onDragStart: typeof opts.onDragStart === "function" ? opts.onDragStart : null,
    onChange: typeof opts.onChange === "function" ? opts.onChange : null,
    onItemClick: typeof opts.onItemClick === "function" ? opts.onItemClick : null,
    reduced
  };

  const cardW = cfg.cardWidth;
  const cardH = cardW / cfg.aspectRatio;
  const along = axis === "x" ? cardH : cardW;
  const dragSign = layout.inward ? -1 : 1;
  const directionSign = (cfg.direction === "right" ? 1 : -1) * dragSign;

  // Build root DOM skeleton
  host.innerHTML = "";
  const root = document.createElement("div");
  root.className = `circular-carousel ${opts.className || ""}`.trim();
  root.setAttribute("role", "region");
  root.setAttribute("aria-roledescription", "carousel");
  root.setAttribute("aria-label", cfg.ariaLabel);
  root.tabIndex = 0;
  root.dataset.axis = axis;
  root.dataset.shape = shape;
  if (cfg.draggable) root.dataset.draggable = "";
  root.style.setProperty("--cc-fade", cfg.fadeColor);
  root.style.setProperty("--cc-radius", `${cfg.cornerRadius}px`);
  root.style.setProperty("--cc-inner", (1 - cfg.innerShade).toFixed(3));

  const view = document.createElement("div");
  view.className = "circular-carousel__view";
  const stage = document.createElement("div");
  stage.className = "circular-carousel__stage";
  const camera = document.createElement("div");
  camera.className = "circular-carousel__camera";
  const ring = document.createElement("div");
  ring.className = "circular-carousel__ring";

  camera.appendChild(ring);
  stage.appendChild(camera);
  view.appendChild(stage);
  root.appendChild(view);

  // Optional captions & rolling odometer counter
  let captionEl = null;
  let titleSlot = null;
  let digitReels = [];
  let totalEl = null;
  if (cfg.captions) {
    captionEl = document.createElement("div");
    captionEl.className = "circular-carousel__caption";
    captionEl.setAttribute("aria-hidden", "true");

    titleSlot = document.createElement("span");
    titleSlot.className = "circular-carousel__title";
    captionEl.appendChild(titleSlot);

    const countWrap = document.createElement("span");
    countWrap.className = "circular-carousel__count";
    const digitsWrap = document.createElement("span");
    digitsWrap.className = "circular-carousel__digits";

    for (let d = 0; d < 2; d++) {
      const digitBox = document.createElement("span");
      digitBox.className = "circular-carousel__digit";
      const reel = document.createElement("span");
      reel.className = "circular-carousel__reel";
      reel.innerHTML = "0123456789".split("").map((n) => `<span>${n}</span>`).join("");
      digitBox.appendChild(reel);
      digitsWrap.appendChild(digitBox);
      digitReels.push(reel);
    }

    const slash = document.createElement("span");
    slash.className = "circular-carousel__slash";
    slash.textContent = "/";
    totalEl = document.createElement("span");
    totalEl.textContent = "00";

    countWrap.appendChild(digitsWrap);
    countWrap.appendChild(slash);
    countWrap.appendChild(totalEl);
    captionEl.appendChild(countWrap);
    root.appendChild(captionEl);
  }

  const liveEl = document.createElement("div");
  liveEl.className = "circular-carousel__live";
  liveEl.setAttribute("aria-live", "polite");
  liveEl.setAttribute("aria-atomic", "true");
  root.appendChild(liveEl);

  host.appendChild(root);

  let list = [];
  let cardRefs = [];
  let count = 0;
  let step = 360;
  let radius = along;
  let perspective = layout.perspective;
  let active = 0;
  let ready = false;
  let visible = false;
  let raf = 0;
  let loadToken = 0;

  const st = {
    angle: 0,
    velocity: 0,
    target: null,
    dir: directionSign,
    press: null,
    drag: false,
    hover: false,
    pointer: { inside: false, x: 0, y: 0 },
    yaw: 0,
    pitch: 0,
    intro: null,
    introDone: false,
    holdUntil: 0,
    stepAt: 0,
    suppressClick: false,
    wheelTimer: 0,
    fit: 1,
    shift: 0,
    drop: 0,
    last: 0
  };

  const nearest = (angle) => Math.round(angle / step) * step;

  function updateCaption(idx, force = false) {
    if (!count) return;
    const item = list[idx] || list[0];
    const label = item ? (item.title || item.alt || `Item ${idx + 1}`) : "";
    liveEl.textContent = `${label}, ${idx + 1} of ${count}`;

    if (!cfg.captions || !captionEl) return;
    const padded = String(idx + 1).padStart(2, "0");
    digitReels.forEach((reel, i) => {
      reel.style.transform = `translateY(${-Number(padded[i] || 0) * 10}%)`;
    });
    if (totalEl) totalEl.textContent = String(count).padStart(2, "0");

    if (force || titleSlot.dataset.idx !== String(idx)) {
      const nextTitle = document.createElement("span");
      nextTitle.className = "circular-carousel__title";
      nextTitle.dataset.idx = String(idx);
      nextTitle.textContent = item.title || item.alt || "";
      if (item.subtitle) {
        const sub = document.createElement("span");
        sub.className = "circular-carousel__subtitle";
        sub.textContent = item.subtitle;
        nextTitle.appendChild(sub);
      }
      titleSlot.replaceWith(nextTitle);
      titleSlot = nextTitle;
    }
  }

  function computeGeometry() {
    const n = Math.max(count, 3);
    const pitch = (along + cfg.gap) * layout.spread;
    const chord = pitch / (2 * Math.sin(Math.PI / n));
    const arc = (n * pitch) / (2 * Math.PI);
    radius = Math.max(chord + (arc - chord) * cfg.curve, along * 0.6);
    step = count > 0 ? 360 / count : 360;
    perspective = layout.inward ? radius : (cfg.perspectiveOpt ?? layout.perspective);
  }

  function measure() {
    const rect = root.getBoundingClientRect();
    if (!rect.width || !rect.height || !count) return;
    const room = cfg.captions ? CAPTION_SPACE : 0;
    const width = rect.width * 0.94;
    const height = (rect.height - room) * 0.92;
    const P = perspective;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;

    if (layout.inward) {
      minX = -width / 2;
      maxX = width / 2;
      minY = -cardH / 2;
      maxY = cardH / 2;
    } else {
      const corners = [
        [-cardW / 2, -cardH / 2], [cardW / 2, -cardH / 2],
        [-cardW / 2, cardH / 2],  [cardW / 2, cardH / 2]
      ];
      const limit = layout.window ? layout.window * step : 180;
      for (let a = -limit; a <= limit; a += limit / 24) {
        for (const [cx, cy] of corners) {
          let p;
          if (axis === "x") {
            p = rotY(rotX([cx, cy, radius], -a), cfg.tilt);
          } else if (layout.billboard) {
            const c = rotY([0, 0, radius], a);
            p = rotX([c[0] + cx, cy, c[2]], cfg.tilt);
          } else {
            p = rotX(rotY([cx, cy, radius], a), cfg.tilt);
          }
          p = [p[0], p[1], p[2] - radius];
          if (p[2] >= P * 0.95) continue;
          const k = P / (P - p[2]);
          minX = Math.min(minX, p[0] * k);
          maxX = Math.max(maxX, p[0] * k);
          minY = Math.min(minY, p[1] * k);
          maxY = Math.max(maxY, p[1] * k);
        }
      }
    }

    const spanX = Math.max(maxX - minX, 1);
    const spanY = Math.max(maxY - minY, 1);
    // Keep full ring inside container on desktop/tablet while ensuring cards stay legible on narrow phones
    const mobileFloor = Math.min(0.82, (rect.width * 0.66) / cardW);
    const fit = Math.min(1, height / spanY, Math.max(width / spanX, mobileFloor));
    st.fit = fit;
    st.shift = -((minY + maxY) / 2) * fit - room / 2;
    st.drop = axis === "x"
      ? (rect.width / fit) * 0.55 + cardW
      : (rect.height / fit) * 0.55 + cardH;
    stage.style.perspective = `${P}px`;
    stage.style.transform = `translate3d(0, ${st.shift}px, 0) scale(${fit})`;
  }

  function introCard(elapsed, landing) {
    if (!st.intro) return { radius: 1, lift: 0 };
    const type = st.intro.type;
    const reach = Math.abs(wrapDeg(landing + st.angle));
    if (type === "assemble") {
      const delay = (reach / 180) * 420;
      const p = easeOut4(clampNum((elapsed - delay) / 1080, 0, 1));
      return { radius: 1 + 0.6 * (1 - p), lift: 0 };
    }
    if (type === "rise") {
      const delay = (reach / 180) * 480;
      const p = easeOut5(clampNum((elapsed - delay) / 900, 0, 1));
      return { radius: 1, lift: (1 - p) * st.drop };
    }
    if (type === "spin") {
      const p = easeOut4(clampNum(elapsed / INTRO_LENGTH.spin, 0, 1));
      return { radius: 1 + 0.28 * (1 - p), lift: 0 };
    }
    return { radius: 1, lift: 0 };
  }

  function advance(dt, now) {
    if (!st.introDone && ready && visible) {
      if (!st.intro) {
        if (cfg.intro === "none") st.introDone = true;
        else st.intro = { type: cfg.intro, start: now };
      }
      if (st.intro && now - st.intro.start >= INTRO_LENGTH[st.intro.type]) {
        st.intro = null;
        st.introDone = true;
      }
    }

    const externallyPaused = Boolean(cfg.isPaused && cfg.isPaused());
    const paused = (cfg.pauseOnHover && st.hover) || st.drag || externallyPaused || now < st.holdUntil;
    const cruise = cfg.autoplay === "drift" && !paused && !st.intro ? cfg.speed * st.dir : 0;
    let busy = Boolean(st.intro) || st.drag;

    if (st.drag || st.intro) {
      st.velocity = st.drag ? st.velocity : 0;
    } else if (st.target !== null) {
      let remaining = dt;
      const damping = 2 * Math.sqrt(SPRING);
      while (remaining > 0) {
        const h = Math.min(remaining, 1 / 240);
        const accel = SPRING * (st.target - st.angle) - damping * st.velocity;
        st.velocity += accel * h;
        st.angle += st.velocity * h;
        remaining -= h;
      }
      if (Math.abs(st.target - st.angle) < 0.004 && Math.abs(st.velocity) < 0.03) {
        st.angle = st.target;
        st.velocity = 0;
        st.target = null;
      }
      busy = true;
    } else {
      const tau = 0.18 + cfg.momentum * 1.5;
      st.velocity += (cruise - st.velocity) * (1 - Math.exp(-dt / tau));
      st.angle += st.velocity * dt;
      if (cruise === 0 && cfg.snap && !externallyPaused && Math.abs(st.velocity) < SETTLE_SPEED) {
        st.target = nearest(st.angle);
      }
      busy = busy || cruise !== 0 || Math.abs(st.velocity) > 0.01 || st.target !== null;
    }

    if (cfg.autoplay === "step" && !paused && !st.intro && st.introDone) {
      if (!st.stepAt) st.stepAt = now + cfg.interval * 1000;
      if (now >= st.stepAt) {
        st.target = (st.target ?? nearest(st.angle)) + step * st.dir;
        st.stepAt = now + cfg.interval * 1000;
      }
      busy = true;
    } else {
      st.stepAt = 0;
    }

    if (now < st.holdUntil) busy = true;

    const ease = 1 - Math.exp(-dt / 0.35);
    const aimYaw = st.pointer.inside ? st.pointer.x * cfg.parallax * 9 : 0;
    const aimPitch = st.pointer.inside ? -st.pointer.y * cfg.parallax * 6 : 0;
    st.yaw += (aimYaw - st.yaw) * ease;
    st.pitch += (aimPitch - st.pitch) * ease;
    if (Math.abs(aimYaw - st.yaw) > 0.01 || Math.abs(aimPitch - st.pitch) > 0.01) busy = true;

    return busy;
  }

  function renderFrame(now) {
    if (!count) return;
    const elapsed = st.intro ? now - st.intro.start : 0;
    const swell = 1 + cfg.stretch * 0.12 * Math.min(1, Math.abs(st.velocity) / 420);
    let spinOffset = 0;
    if (st.intro?.type === "spin") {
      const p = easeOut4(clampNum(elapsed / INTRO_LENGTH.spin, 0, 1));
      spinOffset = -300 * st.dir * (1 - p);
    } else if (st.intro?.type === "assemble") {
      const p = easeOut4(clampNum(elapsed / INTRO_LENGTH.assemble, 0, 1));
      spinOffset = -32 * st.dir * (1 - p);
    }
    const angle = st.angle + spinOffset;
    const R = radius * swell;

    if (axis === "x") {
      camera.style.transform = `translate3d(0, 0, ${-R}px) rotateY(${cfg.tilt + st.yaw}deg) rotateX(${st.pitch}deg)`;
      ring.style.transform = `rotateX(${-angle}deg)`;
    } else if (layout.inward) {
      camera.style.transform = `translate3d(0, 0, ${perspective - 1}px) rotateX(${cfg.tilt + st.pitch}deg) rotateY(${st.yaw}deg)`;
      ring.style.transform = `rotateY(${angle}deg)`;
    } else {
      camera.style.transform = `translate3d(0, 0, ${-R}px) rotateX(${cfg.tilt + st.pitch}deg) rotateY(${st.yaw}deg)`;
      ring.style.transform = `rotateY(${angle}deg)`;
    }

    for (let i = 0; i < count; i++) {
      const card = cardRefs[i];
      if (!card) continue;
      const base = i * step;
      const mod = introCard(elapsed, base);
      const r = R * mod.radius;
      let tr;
      if (axis === "x") {
        tr = `rotateX(${-base}deg) translateZ(${r}px)`;
      } else if (layout.inward) {
        tr = `rotateY(${base}deg) translateZ(${-r}px)`;
      } else {
        tr = `rotateY(${base}deg) translateZ(${r}px)`;
        if (layout.billboard) tr += ` rotateY(${-(base + angle)}deg)`;
      }
      if (mod.lift) tr += axis === "x" ? ` translateX(${mod.lift}px)` : ` translateY(${mod.lift}px)`;
      card.style.transform = tr;

      const world = wrapDeg(base + angle);
      const facing = Math.cos(world * TO_RAD);
      if (layout.inward) card.style.visibility = Math.abs(world) > 86 ? "hidden" : "";
      const fade = cfg.depthFade * Math.pow((1 - facing) / 2, 1.25);
      card.style.setProperty("--cc-depth", fade.toFixed(3));
    }

    const idx = ((Math.round(-st.angle / step) % count) + count) % count || 0;
    if (idx !== active) {
      active = idx;
      updateCaption(idx);
      cfg.onChange?.(idx);
    }
  }

  function frame(now) {
    raf = 0;
    const dt = st.last ? Math.min((now - st.last) / 1000, 0.05) : 1 / 60;
    st.last = now;
    const busy = advance(dt, now);
    renderFrame(now);
    if (busy && visible && !document.hidden) raf = requestAnimationFrame(frame);
    else st.last = 0;
  }

  function wake() {
    if (!raf && visible && !document.hidden && count > 0) {
      raf = requestAnimationFrame(frame);
    }
  }

  function focusIndex(index) {
    if (!count) return;
    let target = -index * step;
    target += 360 * Math.round((st.angle - target) / 360);
    st.target = target;
    st.holdUntil = performance.now() + 2800;
    wake();
  }

  function stepBy(delta) {
    if (!count) return;
    const base = st.target ?? Math.round(st.angle / step) * step;
    st.target = base - delta * step * (layout.inward ? -1 : 1);
    st.holdUntil = performance.now() + 2800;
    wake();
  }

  function isFrontIndex(index) {
    if (!count) return false;
    const world = Math.abs(wrapDeg(index * step + st.angle));
    return world <= Math.min(step * 0.42, 26);
  }

  function buildTiles() {
    const total = cfg.curve > 0.001 ? TILES : 1;
    const length = along / total;
    const bend = cfg.curve > 0.001 ? radius / cfg.curve : 0;
    return Array.from({ length: total }, (_, index) => {
      const start = index * length - (index > 0 ? OVERLAP / 2 : 0);
      const end = (index + 1) * length + (index < total - 1 ? OVERLAP / 2 : 0);
      const center = (start + end) / 2 - along / 2;
      const alpha = bend ? center / bend : 0;
      const shift = bend ? bend * Math.sin(alpha) : center;
      const sink = bend ? bend * (1 - Math.cos(alpha)) : 0;
      const depth = layout.inward ? sink : -sink;
      const turn = ((layout.inward ? -alpha : alpha) * 180) / Math.PI;
      const move = axis === "x"
        ? `translate3d(0px, ${shift}px, ${depth}px) rotateX(${-turn}deg)`
        : `translate3d(${shift}px, 0px, ${depth}px) rotateY(${turn}deg)`;
      return { index, total, start, end, size: end - start, move };
    });
  }

  function buildPhotoTile(item, tile, back) {
    const strip = back ? tile.total - 1 - tile.index : tile.index;
    const first = strip === 0;
    const last = strip === tile.total - 1;
    const r = "var(--cc-radius)";
    const frameRadius = axis === "x"
      ? `${first ? r : 0} ${first ? r : 0} ${last ? r : 0} ${last ? r : 0}`
      : `${first ? r : 0} ${last ? r : 0} ${last ? r : 0} ${first ? r : 0}`;
    const offset = back ? along - tile.end : tile.start;
    const size = tile.size;
    const tileEl = document.createElement("div");
    tileEl.className = "circular-carousel__tile";
    tileEl.setAttribute("aria-hidden", "true");
    if (axis === "x") {
      Object.assign(tileEl.style, { left: `${-cardW / 2}px`, top: `${-size / 2}px`, width: `${cardW}px`, height: `${size}px` });
    } else {
      Object.assign(tileEl.style, { left: `${-size / 2}px`, top: `${-cardH / 2}px`, width: `${size}px`, height: `${cardH}px` });
    }
    const flip = axis === "x" ? " rotateX(180deg)" : " rotateY(180deg)";
    tileEl.style.transform = tile.move + (back ? flip : "");

    const frameEl = document.createElement("div");
    frameEl.className = "circular-carousel__frame";
    frameEl.style.height = `${axis === "x" ? size : cardH}px`;
    frameEl.style.borderRadius = frameRadius;

    const img = document.createElement("img");
    img.className = "circular-carousel__photo";
    img.src = item.src || "";
    img.alt = "";
    img.draggable = false;
    img.decoding = "async";
    Object.assign(img.style, axis === "x"
      ? { left: "0px", top: `${-offset}px`, width: `${cardW}px`, height: `${cardH}px` }
      : { left: `${-offset}px`, top: "0px", width: `${cardW}px`, height: `${cardH}px` });
    frameEl.appendChild(img);

    if (back) {
      const inner = document.createElement("div");
      inner.className = "circular-carousel__inner";
      frameEl.appendChild(inner);
    }
    const shade = document.createElement("div");
    shade.className = "circular-carousel__shade";
    frameEl.appendChild(shade);
    tileEl.appendChild(frameEl);
    return tileEl;
  }

  function setItems(nextItems) {
    list = Array.isArray(nextItems) ? nextItems : [];
    count = list.length;
    computeGeometry();

    ring.innerHTML = "";
    cardRefs = [];
    const tiles = cfg.renderItem ? null : buildTiles();

    list.forEach((item, index) => {
      const card = document.createElement("div");
      card.className = "circular-carousel__card";
      card.dataset.ccIndex = String(index);
      card.setAttribute("role", "group");
      card.setAttribute("aria-roledescription", "slide");
      card.setAttribute("aria-label", `${item.title || item.alt || `Item ${index + 1}`}, ${index + 1} of ${count}`);

      if (cfg.renderItem) {
        const box = document.createElement("div");
        box.className = "circular-carousel__card-box";
        Object.assign(box.style, {
          left: `${-cardW / 2}px`,
          top: `${-cardH / 2}px`,
          width: `${cardW}px`,
          height: `${cardH}px`
        });
        const node = cfg.renderItem(item, index);
        if (typeof node === "string") box.innerHTML = node;
        else if (node) box.appendChild(node);
        card.appendChild(box);
      } else {
        tiles.forEach((tile) => card.appendChild(buildPhotoTile(item, tile, false)));
        if (layout.backfaces) tiles.forEach((tile) => card.appendChild(buildPhotoTile(item, tile, true)));
      }

      ring.appendChild(card);
      cardRefs.push(card);
    });

    active = 0;
    st.angle = 0;
    st.velocity = 0;
    st.target = null;
    st.intro = null;
    st.introDone = false;
    st.holdUntil = 0;
    st.stepAt = 0;
    st.last = 0;

    ready = false;
    delete root.dataset.ready;
    updateCaption(0, true);
    measure();

    const token = ++loadToken;
    const sources = list.slice(0, 16).map((it) => it.src).filter(Boolean);
    const finishReady = () => {
      if (token !== loadToken) return;
      ready = true;
      root.dataset.ready = "";
      measure();
      renderFrame(performance.now());
      wake();
    };

    if (!sources.length) {
      requestAnimationFrame(finishReady);
    } else {
      const preload = (src) => new Promise((resolve) => {
        const im = new Image();
        im.decoding = "async";
        im.onload = () => (im.decode ? im.decode().then(resolve, resolve) : resolve());
        im.onerror = resolve;
        im.src = src;
      });
      Promise.race([
        Promise.all(sources.map(preload)),
        new Promise((resolve) => setTimeout(resolve, 900))
      ]).then(finishReady);
    }
  }

  // Pointer, wheel & keyboard interaction
  function updatePointer(e) {
    const rect = root.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    st.pointer.x = clampNum(((e.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
    st.pointer.y = clampNum(((e.clientY - rect.top) / rect.height) * 2 - 1, -1, 1);
  }

  root.addEventListener("pointerdown", (e) => {
    st.suppressClick = false;
    if (!cfg.draggable || e.button !== 0) return;
    st.press = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      angle: st.angle,
      moved: false,
      origin: 0,
      samples: [{ time: performance.now(), angle: st.angle }]
    };
  });

  root.addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse") {
      st.pointer.inside = true;
      updatePointer(e);
    }
    const press = st.press;
    if (!press || press.id !== e.pointerId) {
      wake();
      return;
    }
    const delta = axis === "x" ? e.clientY - press.y : e.clientX - press.x;
    const cross = axis === "x" ? e.clientX - press.x : e.clientY - press.y;
    if (!press.moved) {
      if (Math.abs(delta) < DRAG_THRESHOLD) return;
      if (Math.abs(cross) > Math.abs(delta) * 1.2 && e.pointerType !== "mouse") {
        st.press = null;
        return;
      }
      press.moved = true;
      press.origin = delta;
      st.drag = true;
      st.target = null;
      st.velocity = 0;
      root.dataset.dragging = "";
      cfg.onDragStart?.();
      try { root.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    }
    const perPixel = 180 / (Math.PI * radius * st.fit);
    st.angle = press.angle + (delta - press.origin) * perPixel * (layout.inward ? -1 : 1);
    const now = performance.now();
    press.samples.push({ time: now, angle: st.angle });
    while (press.samples.length > 2 && now - press.samples[0].time > 110) press.samples.shift();
    wake();
  });

  const releasePointer = (e) => {
    const press = st.press;
    if (!press || press.id !== e.pointerId) return;
    st.press = null;
    if (!press.moved) return;
    st.drag = false;
    delete root.dataset.dragging;
    st.suppressClick = true;
    const first = press.samples[0];
    const lastSample = press.samples[press.samples.length - 1];
    const span = (lastSample.time - first.time) / 1000;
    const velocity = span > 0.008 ? clampNum((lastSample.angle - first.angle) / span, -1400, 1400) : 0;
    st.velocity = velocity;
    if (Math.abs(velocity) > 60) st.dir = Math.sign(velocity);
    const coasting = cfg.autoplay === "drift" && !(cfg.pauseOnHover && st.hover && e.pointerType === "mouse");
    if (cfg.snap && !coasting) {
      const tau = 0.18 + cfg.momentum * 1.5;
      st.target = Math.round((st.angle + velocity * tau * 0.55) / step) * step;
    }
    wake();
  };
  root.addEventListener("pointerup", releasePointer);
  root.addEventListener("pointercancel", releasePointer);

  root.addEventListener("pointerenter", (e) => {
    if (e.pointerType !== "mouse") return;
    st.hover = true;
    wake();
  });
  root.addEventListener("pointerleave", (e) => {
    if (e.pointerType === "mouse") {
      st.hover = false;
      st.pointer.inside = false;
    }
    wake();
  });

  root.addEventListener("click", (e) => {
    if (st.suppressClick) {
      st.suppressClick = false;
      return;
    }
    const card = e.target.closest?.("[data-cc-index]");
    if (!card) return;
    const index = Number(card.dataset.ccIndex);
    const front = isFrontIndex(index);
    if (cfg.focusOnClick && !front) focusIndex(index);
    cfg.onItemClick?.(list[index], index, { isFront: front, cardEl: card });
  });

  root.addEventListener("keydown", (e) => {
    const forward = axis === "x" ? "ArrowDown" : "ArrowRight";
    const backward = axis === "x" ? "ArrowUp" : "ArrowLeft";
    if (e.key === forward) { cfg.onDragStart?.(); stepBy(1); }
    else if (e.key === backward) { cfg.onDragStart?.(); stepBy(-1); }
    else if (e.key === "Home") { cfg.onDragStart?.(); focusIndex(0); }
    else if (e.key === "End") { cfg.onDragStart?.(); focusIndex(count - 1); }
    else if (e.key === "Enter" || e.key === " ") {
      cfg.onItemClick?.(list[active], active, { isFront: true, cardEl: cardRefs[active] });
    } else return;
    e.preventDefault();
  });

  root.addEventListener("wheel", (e) => {
    if (!cfg.draggable) return;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : 0;
    if (!delta) return;
    e.preventDefault();
    cfg.onDragStart?.();
    const perPixel = 180 / (Math.PI * radius * st.fit);
    st.target = null;
    st.angle -= delta * perPixel * (layout.inward ? -1 : 1);
    st.velocity = -delta * perPixel * (layout.inward ? -1 : 1) * 30;
    st.holdUntil = performance.now() + 1600;
    clearTimeout(st.wheelTimer);
    st.wheelTimer = setTimeout(() => {
      if (cfg.snap) st.target = nearest(st.angle + st.velocity * 0.12);
      wake();
    }, 140);
    wake();
  }, { passive: false });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(raf);
      raf = 0;
      st.last = 0;
    } else wake();
  });

  if ("ResizeObserver" in window) {
    new ResizeObserver(() => { measure(); wake(); }).observe(root);
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
      else {
        cancelAnimationFrame(raf);
        raf = 0;
        st.last = 0;
      }
    }, { threshold: 0.05 }).observe(root);
  } else {
    visible = true;
  }

  if (Array.isArray(opts.items) && opts.items.length) setItems(opts.items);

  return { setItems, focusIndex, stepBy, wake, get active() { return active; } };
}

let staffCarousel = null;
let lastStaffFilter = null;

function buildStaffCardMarkup(m) {
  const colors = m.depts.map((d) => STAFF_DEPTS[d].color);
  const solo = STAFF_DEPTS[m.depts[0]];
  const deptBg = colors.length > 1 ? `linear-gradient(90deg, ${colors.join(", ")})` : (solo.gradient || solo.color);
  const deptLabel = m.depts.map((d) => STAFF_DEPTS[d].label).join(" & ") + " Dept";
  const sinceRow = m.since
    ? `<div class="sc-row"><small>Staff since</small><span>${escapeHtml(m.since)}</span></div>`
    : "";

  return `
    <button type="button" class="sc-card" aria-pressed="false" tabindex="-1"
      aria-label="Staff ID card for ${escapeHtml(m.name)}, ${escapeHtml(m.role)}. Press to flip.">
      <div class="sc-inner">
        <div class="sc-face sc-front">
          <div class="sc-band"><div class="sc-slot"></div><img src="nyc-logo.webp" alt="NYC" width="78" height="52" draggable="false" /></div>
          <div class="sc-avatar" aria-hidden="true">${escapeHtml(staffInitials(m.name))}</div>
          <div class="sc-info">
            <div class="sc-name">${escapeHtml(m.name)}</div>
            <div class="sc-desig">${escapeHtml(m.role)}</div>
            <span class="sc-dept" style="background:${deptBg}">${escapeHtml(deptLabel)}</span>
          </div>
          <div class="sc-foot"><span>Staff ID</span><b>${escapeHtml(m.id)}</b></div>
          <div class="circular-carousel__shade" aria-hidden="true"></div>
        </div>
        <div class="sc-face sc-back">
          <div class="sc-slot"></div>
          <img src="nyc-logo.webp" alt="NYC" width="140" height="94" draggable="false" />
          <div class="sc-rows">
            <div class="sc-row"><small>Discord</small><span>${escapeHtml(m.handle)}</span></div>
            ${sinceRow}
            <div class="sc-row"><small>Reach out for</small><span>${escapeHtml(m.reach)}</span></div>
          </div>
          <div class="sc-wave" aria-hidden="true">${staffWave(m.name + m.id)}</div>
          <p class="sc-note">NYC community staff. Verify staff by checking this ID against the server’s staff list.</p>
          <div class="circular-carousel__shade" aria-hidden="true"></div>
        </div>
      </div>
    </button>`;
}

function unflipAllStaffCards(host) {
  host?.querySelectorAll('.sc-card[aria-pressed="true"]').forEach((btn) => {
    btn.setAttribute("aria-pressed", "false");
  });
}

function renderStaffCards(forceRebuild = false) {
  const host = document.getElementById("staff-carousel");
  if (!host) return;

  // Update filter chip counts & active state
  document.querySelectorAll("[data-staff-filter]").forEach((chip) => {
    const f = chip.dataset.staffFilter;
    const count = f === "all" ? STAFF_CARDS.length : STAFF_CARDS.filter((m) => m.depts.includes(f)).length;
    const countEl = chip.querySelector(".sc-count");
    if (countEl) countEl.textContent = count;
    chip.setAttribute("aria-pressed", String(f === staffFilter));
  });

  if (!staffCarousel) return;
  if (!forceRebuild && lastStaffFilter === staffFilter) return;
  lastStaffFilter = staffFilter;

  const list = staffFilter === "all" ? STAFF_CARDS : STAFF_CARDS.filter((m) => m.depts.includes(staffFilter));
  const items = list.map((m) => ({
    ...m,
    title: m.name,
    subtitle: `${m.role} · ${m.id}`
  }));
  staffCarousel.setItems(items);
}

function initStaffCards() {
  const host = document.getElementById("staff-carousel");
  if (!host) return;

  staffCarousel = createCircularCarousel(host, {
    preset: "cylinder",
    intro: "rise",
    cardWidth: 250,
    aspectRatio: 250 / 390,
    gap: 28,
    speed: 14,
    autoplay: "drift",
    draggable: true,
    momentum: 0.6,
    snap: true,
    pauseOnHover: true,
    focusOnClick: true,
    parallax: 0.3,
    stretch: 0.5,
    depthFade: 0.55,
    fadeColor: "#F7F7F2",
    cornerRadius: 24,
    captions: true,
    ariaLabel: "Not Your College staff ID cards",
    renderItem: (member) => buildStaffCardMarkup(member),
    isPaused: () => Boolean(host.querySelector('.sc-card[aria-pressed="true"]')),
    onDragStart: () => unflipAllStaffCards(host),
    onItemClick: (_item, _index, { isFront, cardEl }) => {
      if (!isFront) {
        unflipAllStaffCards(host);
        return;
      }
      const btn = cardEl?.querySelector(".sc-card");
      if (!btn) return;
      const nextPressed = btn.getAttribute("aria-pressed") !== "true";
      unflipAllStaffCards(host);
      btn.setAttribute("aria-pressed", String(nextPressed));
      staffCarousel?.wake();
    }
  });

  document.querySelectorAll("[data-staff-filter]").forEach((chip) => {
    chip.addEventListener("click", () => {
      staffFilter = chip.dataset.staffFilter;
      renderStaffCards(true);
    });
  });
}

function renderAll() {
  renderStaffCards();
  applyStaticI18n();
  renderForeignLanguagesGrid(document.getElementById("other-lang-search")?.value || "");
  renderOnboarding();
  renderVerifyWalkthrough();
  populateCategoryDropdown();
  updateFilterPills();
  renderDirectory();
  renderFinder();
  renderRoles();
  renderBotCommands();
  renderFaq();
  syncCardNav();
}

/* =========================================================================
   10. MODAL & EVENT LISTENERS
   ========================================================================= */
function openLangModal(allowClose) {
  const modal = document.getElementById("lang-modal");
  const closeBtn = document.getElementById("lang-modal-close");
  if (!modal) return;
  if (closeBtn) closeBtn.classList.toggle("hidden", !allowClose);
  modal.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
}

function closeLangModal() {
  const modal = document.getElementById("lang-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  document.body.classList.remove("overflow-hidden");
}

function resetFilters() {
  state.search = "";
  state.category = "all";
  state.access = "all";
  state.type = "all";
  const searchEl = document.getElementById("channel-search");
  const catEl = document.getElementById("category-filter");
  if (searchEl) searchEl.value = "";
  if (catEl) catEl.value = "all";
  updateFilterPills();
  renderDirectory();
}

function bindEvents() {
  // Primary language cards inside modal
  document.querySelectorAll("#lang-modal .lang-option-card").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const code = btn.getAttribute("data-lang");
      closeLangModal();
      await loadLanguage(code);
    });
  });

  // Expand/collapse foreign languages drawer
  document.getElementById("other-lang-toggle")?.addEventListener("click", () => {
    const panel = document.getElementById("other-lang-panel");
    const chev = document.getElementById("other-lang-chevron");
    if (!panel) return;
    const isHidden = panel.classList.toggle("hidden");
    if (chev) chev.style.transform = isHidden ? "rotate(0deg)" : "rotate(180deg)";
  });

  document.getElementById("other-lang-search")?.addEventListener("input", (e) => {
    renderForeignLanguagesGrid(e.target.value);
  });

  document.getElementById("open-lang-modal-btn")?.addEventListener("click", () => openLangModal(true));
  document.getElementById("lang-modal-close")?.addEventListener("click", closeLangModal);

  // Directory search & filters
  document.getElementById("channel-search")?.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderDirectory();
  });
  document.getElementById("category-filter")?.addEventListener("change", (e) => {
    state.category = e.target.value;
    renderDirectory();
  });

  document.getElementById("expand-all-btn")?.addEventListener("click", () => {
    state.collapsedCategories.clear();
    renderDirectory();
  });
  document.getElementById("collapse-all-btn")?.addEventListener("click", () => {
    SERVER_STRUCTURE.categories.forEach((c) => state.collapsedCategories.add(c.id));
    renderDirectory();
  });

  document.getElementById("clear-filters-btn")?.addEventListener("click", resetFilters);
  document.getElementById("empty-reset-btn")?.addEventListener("click", resetFilters);

  // Bot Command Simulator Controls
  document.getElementById("demo-replay-btn")?.addEventListener("click", () => {
    playCommandDemo(state.activeDemoCmdId);
  });
  document.getElementById("demo-cycle-btn")?.addEventListener("click", () => {
    const curIdx = ALL_BOT_COMMANDS.findIndex((c) => c.id === state.activeDemoCmdId);
    const nextCmd = ALL_BOT_COMMANDS[(curIdx + 1) % ALL_BOT_COMMANDS.length];
    playCommandDemo(nextCmd.id);
  });

  // Escape closes modal if language already chosen
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && safeStorageGet(STORAGE_KEYS.lang)) {
      closeLangModal();
    }
  });
}

/* =========================================================================
   SCREENSHOT HOVER TILT & SCROLL REVEAL
   ========================================================================= */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  items.forEach((el) => observer.observe(el));
}

function initCountUp() {
  const els = document.querySelectorAll("[data-count]");
  const format = (el, v) => {
    const d = Number(el.dataset.decimals || 0);
    el.textContent = v.toFixed(d) + (el.dataset.suffix || "");
  };
  if (prefersReducedMotion || !("IntersectionObserver" in window)) return; // keep the static numbers
  const run = (el) => {
    const target = Number(el.dataset.count);
    const start = performance.now();
    const dur = 1400;
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      format(el, target * (1 - Math.pow(1 - p, 3))); // ease-out
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { run(entry.target); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.6 });
  els.forEach((el) => { format(el, 0); observer.observe(el); });
}

function initCollapsibles() {
  document.querySelectorAll(".collapsible").forEach((box) => {
    const body = box.querySelector(".collapsible-body");
    const btn = box.querySelector(".collapsible-toggle");
    const collapsedPx = () => parseInt(getComputedStyle(box).getPropertyValue("--collapsed"), 10) || 400;
    const update = () => {
      const full = body.scrollHeight;
      box.style.setProperty("--expanded", `${full}px`);
      box.classList.toggle("no-collapse", full <= collapsedPx() + 60); // short content: no button
    };
    btn.addEventListener("click", () => {
      update();
      const expanded = !box.classList.contains("is-expanded");
      box.classList.toggle("is-expanded", expanded);
      btn.setAttribute("aria-expanded", String(expanded));
      if (!expanded) box.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
    });
    if ("ResizeObserver" in window) new ResizeObserver(update).observe(body.firstElementChild || body);
    update();
  });
}

/* =========================================================================
   CARD NAV — vanilla JS port of React Bits <CardNav /> (JS-CSS)
   Spring-physics height expansion, staggered rise/unfold/fade card animations,
   center-unroll intro, dual sliding arrow-up-right hover icons, and responsive
   desktop / 2x2 tablet / narrow mobile layouts.
   https://reactbits.dev/components/card-nav
   ========================================================================= */
const CARD_NAV_THEMES = {
  dark: {
    "--cn-panel": "rgba(20, 42, 30, 0.84)",
    "--cn-solid": "#142A1E",
    "--cn-edge": "rgba(201, 226, 101, 0.18)",
    "--cn-highlight": "rgba(255, 255, 255, 0.11)",
    "--cn-shadow": "0 24px 48px -20px rgba(10, 22, 15, 0.72), 0 6px 16px -8px rgba(10, 22, 15, 0.45)",
    "--cn-text": "#F7F7F2",
    "--cn-muted": "rgba(247, 247, 242, 0.64)",
    "--cn-hover": "rgba(255, 255, 255, 0.08)",
    "--cn-ring": "rgba(201, 226, 101, 0.7)",
    "--cn-tile": "linear-gradient(180deg, rgba(43, 86, 62, 0.78) 0%, rgba(25, 53, 38, 0.9) 100%)",
    "--cn-tile-rim": "inset 0 0 0 1px rgba(255, 255, 255, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 6px 14px -6px rgba(0, 0, 0, 0.45)",
    "--cn-cta": "linear-gradient(180deg, #ffffff 0%, #ebebf0 100%)",
    "--cn-cta-ink": "#142A1E",
    "--cn-cta-shadow": "inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 6px 16px -6px rgba(0, 0, 0, 0.5)",
    "--cn-cta-hover": "brightness(0.95)"
  },
  light: {
    "--cn-panel": "rgba(247, 247, 242, 0.88)",
    "--cn-solid": "#F7F7F2",
    "--cn-edge": "rgba(29, 59, 42, 0.12)",
    "--cn-highlight": "rgba(255, 255, 255, 0.95)",
    "--cn-shadow": "0 24px 48px -24px rgba(22, 38, 29, 0.28), 0 6px 16px -10px rgba(22, 38, 29, 0.14)",
    "--cn-text": "#1D3B2A",
    "--cn-muted": "rgba(29, 59, 42, 0.65)",
    "--cn-hover": "rgba(29, 59, 42, 0.06)",
    "--cn-ring": "rgba(29, 59, 42, 0.45)",
    "--cn-tile": "linear-gradient(180deg, #ffffff 0%, #f4f6ef 100%)",
    "--cn-tile-rim": "inset 0 0 0 1px rgba(29, 59, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 1), 0 4px 10px -5px rgba(22, 38, 29, 0.18)",
    "--cn-cta": "linear-gradient(180deg, #2B563E 0%, #1D3B2A 100%)",
    "--cn-cta-ink": "#ffffff",
    "--cn-cta-shadow": "inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 6px 14px -6px rgba(22, 38, 29, 0.4)",
    "--cn-cta-hover": "brightness(1.15)"
  }
};

function cardNavContrastInk(color) {
  const hex = String(color || "").trim().replace("#", "");
  if (!/^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex)) return null;
  const full = hex.length === 3 ? hex.split("").map((c) => c + c).join("") : hex;
  const channel = (idx) => {
    const v = parseInt(full.slice(idx, idx + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  const lum = 0.2126 * channel(0) + 0.7152 * channel(2) + 0.0722 * channel(4);
  return lum > 0.36 ? "#142A1E" : "#ffffff";
}

function cardNavArrowSvg(cls) {
  return `<svg class="${cls}" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 7L6 18"/><path d="M11 6.13151C11 6.13151 16.6335 5.65662 17.4885 6.51153C18.3434 7.36645 17.8684 13 17.8684 13"/></svg>`;
}

function createCardNav(root, opts = {}) {
  const NARROW = 560;
  const MEDIUM = 820;
  const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
  const clampNum = (v, min, max) => Math.min(max, Math.max(min, v));
  const easeOut3 = (v) => 1 - (1 - v) ** 3;

  const cfg = {
    items: opts.items || [],
    cta: opts.cta || null,
    logoHtml: opts.logoHtml || "",
    logoAlt: opts.logoAlt || "Logo",
    logoHref: opts.logoHref || "#",
    theme: opts.theme || "dark",
    surface: opts.surface || "glass",
    openOn: opts.openOn || "click",
    cardEffect: opts.cardEffect || "rise",
    stagger: clampNum(opts.stagger ?? 0.12, 0, 0.3),
    bounce: clampNum(opts.bounce ?? 0.2, 0, 1),
    speed: clampNum(opts.speed ?? 1, 0.2, 3),
    cardHeight: opts.cardHeight ?? 176,
    maxWidth: opts.maxWidth ?? 960,
    accentColor: opts.accentColor || "",
    menuLabel: opts.menuLabel ?? true,
    intro: opts.intro ?? true,
    ariaLabel: opts.ariaLabel || "Main",
    onLinkClick: typeof opts.onLinkClick === "function" ? opts.onLinkClick : null,
    onOpenChange: typeof opts.onOpenChange === "function" ? opts.onOpenChange : null
  };

  // Apply theme CSS custom properties
  const palette = CARD_NAV_THEMES[cfg.theme] || CARD_NAV_THEMES.dark;
  const vars = {
    ...palette,
    "--cn-max": `${cfg.maxWidth}px`,
    "--cn-bar": "60px",
    "--cn-inset": "8px",
    "--cn-gap": "8px",
    "--cn-radius": "18px",
    "--cn-logo": "28px",
    "--cn-card": `${cfg.cardHeight}px`
  };
  if (cfg.surface === "glass") vars["--cn-blur"] = "blur(20px) saturate(1.6)";
  if (cfg.surface === "solid") {
    vars["--cn-panel"] = palette["--cn-solid"];
    vars["--cn-blur"] = "none";
  }
  if (cfg.accentColor) {
    vars["--cn-cta"] = cfg.accentColor;
    vars["--cn-cta-ink"] = cardNavContrastInk(cfg.accentColor) || "#ffffff";
    vars["--cn-cta-shadow"] = "inset 0 1px 0 rgba(255, 255, 255, 0.28), 0 6px 16px -6px rgba(0, 0, 0, 0.45)";
    vars["--cn-cta-hover"] = "brightness(1.06)";
  }
  Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));

  const contentId = "card-nav-content";
  const ctaHtml = cfg.cta ? `
    <a id="nav-join-btn" href="${escapeHtml(cfg.cta.href || "#")}" target="_blank" rel="noopener noreferrer"
       class="card-nav__cta card-nav__cta--bar js-join-server-link" data-i18n="${escapeHtml(cfg.cta.i18nKey || "")}">
      ${escapeHtml(cfg.cta.label)}
    </a>` : "";

  const ctaWideHtml = cfg.cta ? `
    <div class="card-nav__mobile-cta" data-cn-anim>
      <a href="${escapeHtml(cfg.cta.href || "#")}" target="_blank" rel="noopener noreferrer"
         class="card-nav__cta card-nav__cta--wide js-join-server-link" tabindex="-1" data-i18n="${escapeHtml(cfg.cta.i18nKey || "")}">
        ${escapeHtml(cfg.cta.label)}
      </a>
    </div>` : "";

  const cardsMarkup = cfg.items.map((item, idx) => {
    const tintAttr = item.bgColor ? " data-tinted" : "";
    const tintStyle = item.bgColor
      ? ` style="background:${escapeHtml(item.bgColor)};${item.textColor ? `color:${escapeHtml(item.textColor)};` : ""}"`
      : "";
    const linksHtml = (item.links || []).map((link, lIdx) => {
      const i18nAttr = link.i18nKey ? ` data-i18n="${escapeHtml(link.i18nKey)}"` : "";
      const ariaAttr = link.ariaLabel ? ` aria-label="${escapeHtml(link.ariaLabel)}"` : "";
      return `
        <li>
          <a href="${escapeHtml(link.href || "#")}" class="card-nav__link" data-cn-card="${idx}" data-cn-link="${lIdx}" tabindex="-1"${ariaAttr}>
            <span class="card-nav__arrow" aria-hidden="true">
              ${cardNavArrowSvg("card-nav__arrow-icon card-nav__arrow-icon--out")}
              ${cardNavArrowSvg("card-nav__arrow-icon card-nav__arrow-icon--in")}
            </span>
            <span${i18nAttr}>${escapeHtml(link.label)}</span>
          </a>
        </li>`;
    }).join("");

    return `
      <div class="card-nav__card" data-cn-anim${tintAttr}${tintStyle}>
        <div class="card-nav__card-head">
          <span class="card-nav__label"${item.labelI18n ? ` data-i18n="${escapeHtml(item.labelI18n)}"` : ""}>${escapeHtml(item.label)}</span>
          ${item.description ? `<p class="card-nav__description"${item.descI18n ? ` data-i18n="${escapeHtml(item.descI18n)}"` : ""}>${escapeHtml(item.description)}</p>` : ""}
        </div>
        <ul class="card-nav__links">${linksHtml}</ul>
      </div>`;
  }).join("");

  root.innerHTML = `
    <nav class="card-nav__panel" aria-label="${escapeHtml(cfg.ariaLabel)}">
      <div class="card-nav__bar">
        <button type="button" class="card-nav__menu" aria-expanded="false" aria-controls="${contentId}"${cfg.menuLabel ? "" : ' data-icon-only aria-label="Open menu"'}>
          <span class="card-nav__burger" aria-hidden="true">
            <span class="card-nav__line card-nav__line--top"></span>
            <span class="card-nav__line card-nav__line--bottom"></span>
          </span>
          ${cfg.menuLabel ? `
            <span class="card-nav__menu-label">
              <span class="card-nav__word card-nav__word--open" aria-hidden="false" data-i18n="nav.menu">Menu</span>
              <span class="card-nav__word card-nav__word--close" aria-hidden="true" data-i18n="nav.close">Close</span>
            </span>` : ""}
        </button>

        <a href="${escapeHtml(cfg.logoHref)}" class="card-nav__logo" aria-label="${escapeHtml(cfg.logoAlt)}">
          ${cfg.logoHtml}
        </a>

        <div class="card-nav__actions">
          <a href="#onboarding" class="card-nav__pill card-nav__pill--progress" aria-label="Onboarding checklist progress">
            <span aria-hidden="true">✓</span>
            <span id="nav-progress-pill">0/4</span>
          </a>
          <button id="open-lang-modal-btn" type="button" class="card-nav__pill" aria-label="Change language">
            <span aria-hidden="true">🌐</span>
            <span id="nav-lang-label">EN</span>
          </button>
          ${ctaHtml}
        </div>
      </div>

      <div id="${contentId}" class="card-nav__content" aria-hidden="true">
        <div class="card-nav__cards">${cardsMarkup}</div>
        ${ctaWideHtml}
      </div>
      <span class="card-nav__rim"></span>
    </nav>
  `;

  const panel = root.querySelector(".card-nav__panel");
  const bar = root.querySelector(".card-nav__bar");
  const menuBtn = root.querySelector(".card-nav__menu");
  const wordOpen = root.querySelector(".card-nav__word--open");
  const wordClose = root.querySelector(".card-nav__word--close");
  const content = root.querySelector(".card-nav__content");
  const animEls = Array.from(root.querySelectorAll("[data-cn-anim]"));
  const menuLinks = Array.from(content.querySelectorAll("a, button"));

  let isOpen = false;
  let raf = 0;
  let last = 0;
  let leaveTimer = 0;
  const anim = { p: 0, v: 0, height: content.offsetHeight, bar: 60 };

  function getVisibleAnimEls() {
    return animEls.filter((el) => getComputedStyle(el).display !== "none");
  }

  function render() {
    anim.bar = parseFloat(getComputedStyle(panel).getPropertyValue("--cn-bar")) || 60;
    panel.style.height = `${anim.bar + Math.max(0, anim.p) * anim.height}px`;
    const cards = getVisibleAnimEls();
    const count = cards.length;
    const lag = count > 1 ? Math.min(cfg.stagger, 0.7 / (count - 1)) : 0;
    const span = 1 - lag * (count - 1);

    cards.forEach((card, index) => {
      const local = clampNum((anim.p - index * lag) / Math.max(span, 0.05), 0, 1);
      const e = easeOut3(local);
      if (cfg.cardEffect === "unfold") {
        card.style.transform = `translateY(${(1 - e) * -10}px) rotateX(${(1 - e) * -72}deg)`;
        card.style.opacity = `${clampNum(local * 1.8, 0, 1)}`;
        card.style.filter = "";
      } else if (cfg.cardEffect === "fade") {
        card.style.transform = `translateY(${(1 - e) * 6}px)`;
        card.style.opacity = `${e}`;
        card.style.filter = e < 0.999 ? `blur(${(1 - e) * 6}px)` : "";
      } else {
        card.style.transform = `translateY(${(1 - e) * 26}px) scale(${0.97 + 0.03 * e})`;
        card.style.opacity = `${e}`;
        card.style.filter = "";
      }
    });
  }

  function tick(now) {
    raf = 0;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    const target = isOpen ? 1 : 0;
    if (prefersReducedMotion) {
      anim.p = target;
      anim.v = 0;
    } else {
      const k = 160 * cfg.speed * cfg.speed;
      const zeta = isOpen ? 1 - 0.68 * cfg.bounce : 1;
      const steps = Math.ceil(dt / (1 / 240));
      const h = dt / steps;
      for (let i = 0; i < steps; i++) {
        anim.v += (-k * (anim.p - target) - 2 * zeta * Math.sqrt(k) * anim.v) * h;
        anim.p += anim.v * h;
      }
    }
    const done = Math.abs(anim.p - target) < 0.0005 && Math.abs(anim.v) < 0.002;
    if (done) {
      anim.p = target;
      anim.v = 0;
    }
    render();
    if (done && target === 0) delete root.dataset.shown;
    if (!done) raf = requestAnimationFrame(tick);
  }

  function wake() {
    if (!raf) {
      last = 0;
      raf = requestAnimationFrame(tick);
    }
  }

  function refresh() {
    anim.height = content.offsetHeight;
    render();
  }

  function setOpen(next) {
    if (next === isOpen) return;
    isOpen = next;
    if (isOpen) {
      root.dataset.open = "";
      root.dataset.shown = "";
    } else {
      delete root.dataset.open;
    }
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    if (!cfg.menuLabel) menuBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    if (wordOpen) wordOpen.setAttribute("aria-hidden", String(isOpen));
    if (wordClose) wordClose.setAttribute("aria-hidden", String(!isOpen));
    content.setAttribute("aria-hidden", String(!isOpen));
    menuLinks.forEach((el) => {
      if (isOpen) el.removeAttribute("tabindex");
      else el.setAttribute("tabindex", "-1");
    });
    refresh();
    wake();
    cfg.onOpenChange?.(isOpen);
  }

  function measureWidth() {
    const w = root.offsetWidth;
    if (w < NARROW) {
      root.dataset.narrow = "";
      delete root.dataset.medium;
    } else if (w < MEDIUM) {
      delete root.dataset.narrow;
      root.dataset.medium = "";
    } else {
      delete root.dataset.narrow;
      delete root.dataset.medium;
    }
    refresh();
  }

  // Event bindings
  menuBtn.addEventListener("click", () => setOpen(!isOpen));

  if (cfg.openOn === "hover") {
    root.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "touch") return;
      clearTimeout(leaveTimer);
      setOpen(true);
    });
    root.addEventListener("pointerleave", (e) => {
      if (e.pointerType === "touch") return;
      clearTimeout(leaveTimer);
      leaveTimer = setTimeout(() => setOpen(false), 160);
    });
  }

  content.addEventListener("click", (e) => {
    const linkEl = e.target.closest?.(".card-nav__link");
    if (linkEl) {
      const cIdx = Number(linkEl.dataset.cnCard);
      const lIdx = Number(linkEl.dataset.cnLink);
      const item = cfg.items[cIdx];
      const link = item?.links?.[lIdx];
      cfg.onLinkClick?.(link, item, e);
      setOpen(false);
      return;
    }
    if (e.target.closest?.(".card-nav__cta--wide")) {
      setOpen(false);
    }
  });

  document.addEventListener("pointerdown", (e) => {
    if (!isOpen) return;
    if (e.target instanceof Node && root.contains(e.target)) return;
    setOpen(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !isOpen) return;
    setOpen(false);
    menuBtn.focus();
  });

  if ("ResizeObserver" in window) {
    new ResizeObserver(measureWidth).observe(root);
    new ResizeObserver(refresh).observe(content);
  } else {
    window.addEventListener("resize", measureWidth, { passive: true });
  }

  measureWidth();
  render();

  // Center-unroll mount intro animation (matching React Bits CardNav)
  if (cfg.intro && !prefersReducedMotion && typeof panel.animate === "function") {
    requestAnimationFrame(() => {
      const width = panel.offsetWidth;
      const height = panel.offsetHeight;
      const r = parseFloat(getComputedStyle(panel).borderTopLeftRadius) || 18;
      panel.animate(
        [
          { clipPath: `inset(0px ${Math.max(0, (width - height) / 2)}px round ${height / 2}px)`, opacity: 0 },
          { clipPath: `inset(0px 0px round ${r}px)`, opacity: 1 }
        ],
        { duration: 820, easing: EASE_OUT, fill: "backwards" }
      );
      Array.from(bar.children).forEach((child, index) => {
        child.animate(
          [
            { opacity: 0, transform: "translateY(8px)" },
            { opacity: 1, transform: "translateY(0)" }
          ],
          { duration: 560, delay: 220 + index * 70, easing: EASE_OUT, fill: "backwards" }
        );
      });
    });
  }

  return { setOpen, refresh, get open() { return isOpen; } };
}

let cardNavApi = null;

function syncCardNav() {
  cardNavApi?.refresh();
}

function initCardNav() {
  const host = document.getElementById("site-card-nav");
  if (!host) return;

  cardNavApi = createCardNav(host, {
    logoHtml: '<span class="nyc-brand-logo"></span>',
    logoAlt: "Not Your College Home",
    logoHref: "#",
    theme: "dark",
    surface: "glass",
    openOn: "click",
    cardEffect: "rise",
    stagger: 0.12,
    bounce: 0.2,
    speed: 1,
    cardHeight: 176,
    maxWidth: 960,
    accentColor: "#C9E265",
    menuLabel: true,
    intro: true,
    ariaLabel: "Not Your College navigation",
    cta: {
      label: "Join Server",
      href: SERVER_CONFIG.inviteUrl,
      i18nKey: "nav.joinServer"
    },
    // Cards and links follow the page's section order
    items: [
      {
        label: "NYC Server",
        labelI18n: "nav.cardServerTitle",
        description: "Start here, verify your account & master Mr. Bot.",
        descI18n: "nav.cardServerDesc",
        links: [
          { label: "Start Here", href: "#onboarding", i18nKey: "nav.startHere" },
          { label: "Verify", href: "#verify-walkthrough", i18nKey: "nav.verify" },
          { label: "Commands", href: "#commands", i18nKey: "nav.commands" }
        ]
      },
      {
        label: "Information",
        labelI18n: "nav.cardInfoTitle",
        description: "Channel finder, full directory, roles & Discord basics.",
        descI18n: "nav.cardInfoDesc",
        links: [
          { label: "Finder", href: "#finder", i18nKey: "nav.finder" },
          { label: "Channels", href: "#directory", i18nKey: "nav.channels" },
          { label: "Roles", href: "#roles", i18nKey: "nav.roles" },
          { label: "What is Discord?", href: "#about-discord", i18nKey: "footer.aboutDiscord" }
        ]
      },
      {
        label: "Not Your College",
        labelI18n: "nav.cardNycTitle",
        description: "Videos & the people behind NYC.",
        descI18n: "nav.cardNycDesc",
        links: [
          { label: "Beyond Sigma", href: "#beyond-sigma", i18nKey: "footer.beyondSigma" },
          { label: "Meet the Team", href: "#team", i18nKey: "footer.team" },
          { label: "YouTube Updates", href: "#youtube", i18nKey: "footer.youtube" }
        ]
      },
      {
        label: "Help & Support",
        labelI18n: "nav.cardHelpTitle",
        description: "Open a support ticket or check quick answers.",
        descI18n: "nav.cardHelpDesc",
        links: [
          { label: "Support", href: "#support", i18nKey: "footer.support" },
          { label: "FAQ", href: "#faq", i18nKey: "nav.faq" }
        ]
      }
    ]
  });
}

function initShotTilt() {
  if (prefersReducedMotion || !window.matchMedia("(pointer: fine)").matches) return;
  document.querySelectorAll(".shot").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.style.setProperty("--ry", `${(x - 0.5) * 8}deg`);
      card.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
      card.style.setProperty("--mx", `${x * 100}%`);
      card.style.setProperty("--my", `${y * 100}%`);
    });
    card.addEventListener("pointerleave", () => {
      ["--rx", "--ry"].forEach((v) => card.style.setProperty(v, "0deg"));
    });
  });
}

/* =========================================================================
   VERIFICATION WALKTHROUGH — animated replacement for the screen recording
   ========================================================================= */
function initVerifyFlow() {
  const root = document.getElementById("verify-flow");
  if (!root) return;
  const stage = document.getElementById("vf-stage");
  const scenes = [...stage.querySelectorAll(".vf-scene")];
  const steps = [...root.querySelectorAll(".vf-step")];
  const cursor = document.getElementById("vf-cursor");
  const urlEl = document.getElementById("vf-url");
  const typedEl = document.getElementById("vf-typed");
  const toggle = document.getElementById("vf-toggle");
  const live = document.getElementById("vf-live");
  const EMAIL = "you@example.com";
  const CAPTIONS = [
    "Step 1: click Verify with NYC in #verification.",
    "Step 2: Mr. Bot replies privately. Click Verify Account.",
    "Step 3: sign in on notyourcollege.com and click Verify with NYC.",
    "Step 4: verification complete. Return to Discord with your roles unlocked."
  ];
  const DURATIONS = [3000, 3000, 4200, 4200];

  let current = 0;
  let playing = !prefersReducedMotion;
  let visible = false;
  let timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

  function moveCursorTo(el) {
    const s = stage.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    cursor.style.left = `${((r.left + r.width * 0.55 - s.left) / s.width) * 100}%`;
    cursor.style.top = `${((r.top + r.height * 0.5 - s.top) / s.height) * 100}%`;
  }

  function show(i) {
    clearTimers();
    const animate = playing && visible;
    current = i;
    scenes.forEach((sc, n) => sc.classList.toggle("is-active", n === i));
    steps.forEach((b, n) => {
      b.classList.toggle("is-active", n === i);
      b.classList.toggle("is-done", n < i);
      b.setAttribute("aria-current", n === i ? "step" : "false");
    });
    urlEl.textContent = scenes[i].dataset.url;
    live.textContent = CAPTIONS[i];
    root.style.setProperty("--vf-dur", `${DURATIONS[i]}ms`);
    stage.querySelectorAll(".is-pressed").forEach((el) => el.classList.remove("is-pressed"));
    // Restart the step progress bar animation
    const active = steps[i];
    active.classList.remove("is-active"); void active.offsetWidth; active.classList.add("is-active");

    const target = scenes[i].querySelector(".vf-target");
    typedEl.textContent = (i === 2 && !animate) || i > 2 ? EMAIL : "";
    cursor.classList.toggle("is-hidden", !target || !animate);
    if (!animate) return;

    let t = 500;
    if (i === 2) {
      [...EMAIL].forEach((ch, n) => later(() => { typedEl.textContent += ch; }, 300 + n * 70));
      t = 300 + EMAIL.length * 70 + 200;
    }
    if (target) {
      later(() => moveCursorTo(target), t);
      later(() => {
        target.classList.add("is-pressed");
        cursor.classList.remove("is-click"); void cursor.offsetWidth; cursor.classList.add("is-click");
      }, t + 950);
    }
    later(() => show((i + 1) % scenes.length), DURATIONS[i]);
  }

  function setPlaying(on) {
    playing = on;
    root.classList.toggle("is-playing", on && visible);
    toggle.textContent = on ? "❚❚" : "▶";
    toggle.setAttribute("aria-label", on ? "Pause walkthrough" : "Play walkthrough");
    show(current);
  }

  toggle.addEventListener("click", () => setPlaying(!playing));
  steps.forEach((b) => b.addEventListener("click", () => {
    show(Number(b.dataset.step));
  }));

  // Only animate while the walkthrough is on screen
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      root.classList.toggle("is-playing", visible && playing);
      if (visible && playing) show(current); else clearTimers();
    }, { threshold: 0.35 }).observe(root);
  } else {
    visible = true;
  }
  setPlaying(playing);
}

// =========================================================================
// YOUTUBE THUMBNAIL REEL — animated, CSS-drawn thumbnails of recent uploads
// =========================================================================
const NYC_YOUTUBE = {
  channelUrl: "https://www.youtube.com/@notyourcollege",
  videos: [
    { id: "k7G7mKZcvPk", title: "Your exams will never end. Study like this.", dur: "9:26", theme: "study" },
    { id: "ASMwJg-_FdU", title: "I Built an Exam Hack App in Just 2 Hours", dur: "6:23", theme: "hack" },
    { id: "F2ZBPbsTAoY", title: "Your code works. Can it handle real money? | J.P. Morgan engineer", dur: "4:33", theme: "money" },
    { id: "Sv09vIplrA4", title: "How to Crack GSoC: An Actual Contributor Explains Everything.", dur: "21:28", theme: "gsoc" },
    { id: "P9T_lNxksKg", title: "He Won 14 Hackathons. Here's Everything He Knows.", dur: "22:34", theme: "trophy" },
    { id: "p84v1Y16oiY", title: "This Student Built His Own Vercel !", dur: "14:21", theme: "rocket" },
    { id: "56yD7vsEwwo", title: "Which Programming Language Should You Learn in 2026? | Field-Wise Guide", dur: "16:36", theme: "lang" },
    { id: "r1qGTV3UyV4", title: "Complete Data Science RoadMap | Zero to Job Ready | 2026", dur: "18:20", theme: "data" },
    { id: "KXe9x0Qb-J0", title: "Inside NYC Internship: Day 2", dur: "3:51", theme: "intern" },
    { id: "RhmPOwQl-Vg", title: "How to start coding in 1st Year? | Complete Guide for Beginners | 2026", dur: "14:24", theme: "code" }
  ]
};

const YT_ART = {
  study: `<span class="mb-chip ytr-chip--lilac">EXAMS NEVER END</span>
    <div class="mb-center mb-center--left"><div class="mb-head mb-head--sm">STUDY<br><span class="ytr-c-lilac">LIKE THIS</span></div></div>
    <svg class="mb-deco ytr-bob" style="--x:63%;--y:18%;--w:28%" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#F7F7F2" stroke="#C9A7FF" stroke-width="7"/><path d="M50 16v7M50 77v7M16 50h7M77 50h7" stroke="#2A1659" stroke-width="4" stroke-linecap="round"/><path class="ytr-hand ytr-hand--slow" d="M50 50V31" stroke="#2A1659" stroke-width="6" stroke-linecap="round"/><path class="ytr-hand" d="M50 50H70" stroke="#E05A47" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="50" r="5" fill="#2A1659"/></svg>`,
  hack: `<span class="mb-chip mb-chip--dark">BUILT IN 2 HRS</span>
    <div class="mb-center mb-center--left"><div class="mb-head mb-head--sm">EXAM<br><span class="mb-accent mb-accent--dark">HACK APP</span></div></div>
    <svg class="mb-deco ytr-bob" style="--x:68%;--y:12%;--w:21%" viewBox="0 0 60 110"><rect x="4" y="4" width="52" height="102" rx="10" fill="#1A1206"/><rect x="9" y="12" width="42" height="86" rx="5" fill="#FFF7EC"/><rect x="14" y="20" width="16" height="16" rx="4" fill="#FF7A1A"/><rect class="ytr-grow" style="--d:0s" x="14" y="44" width="32" height="5" rx="2.5" fill="#F2D3B3"/><rect class="ytr-grow" style="--d:.3s" x="14" y="54" width="26" height="5" rx="2.5" fill="#F2D3B3"/><rect class="ytr-grow" style="--d:.6s" x="14" y="64" width="30" height="5" rx="2.5" fill="#F2D3B3"/><rect class="ytr-pulse" x="14" y="82" width="32" height="9" rx="4.5" fill="#FF7A1A"/></svg>
    <span class="ytr-spark" style="--x:62%;--y:16%;--d:0s">✦</span><span class="ytr-spark" style="--x:90%;--y:58%;--d:.7s">✦</span>`,
  money: `<span class="mb-chip ytr-chip--gold">J.P. MORGAN ENGINEER</span>
    <div class="mb-center mb-center--left"><div class="mb-head mb-head--sm">YOUR CODE<br><span class="ytr-c-gold">REAL MONEY?</span></div></div>
    <svg class="mb-deco ytr-flip" style="--x:68%;--y:24%;--w:22%" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#F2C14E"/><circle cx="50" cy="50" r="35" fill="none" stroke="#B8862B" stroke-width="5"/><text x="50" y="66" text-anchor="middle" font-size="46" font-weight="800" fill="#7A5310" font-family="Inter, sans-serif">₹</text></svg>`,
  gsoc: `<span class="mb-chip ytr-chip--sun">CONTRIBUTOR EXPLAINS</span>
    <div class="mb-center mb-center--left"><div class="mb-head">CRACK<br><em>GSoC</em></div></div>
    <svg class="mb-deco" style="--x:64%;--y:18%;--w:30%" viewBox="0 0 100 100"><g class="ytr-hand ytr-hand--rays" stroke="#FFE08A" stroke-width="7" stroke-linecap="round"><path d="M50 4v14M50 82v14M4 50h14M82 50h14M17 17l10 10M73 73l10 10M83 17L73 27M27 73L17 83"/></g><circle cx="50" cy="50" r="24" fill="#FFD23F"/><path d="M41 46l-6 4 6 4M59 46l6 4-6 4" fill="none" stroke="#B3261E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  trophy: `<span class="mb-chip">HACKATHON PLAYBOOK</span>
    <div class="mb-center mb-center--left"><div class="mb-head mb-head--sm">WON 14<br><span class="mb-accent">HACKATHONS</span></div></div>
    <svg class="mb-deco ytr-bob" style="--x:67%;--y:16%;--w:24%" viewBox="0 0 100 110"><path d="M28 10h44v26a22 22 0 0 1-44 0z" fill="#FFD23F"/><path d="M28 18H14v8a16 16 0 0 0 16 16M72 18h14v8a16 16 0 0 1-16 16" fill="none" stroke="#FFD23F" stroke-width="6"/><rect x="44" y="58" width="12" height="18" fill="#E5B520"/><rect x="30" y="76" width="40" height="12" rx="3" fill="#FFD23F"/><rect x="24" y="88" width="52" height="12" rx="3" fill="#1D3B2A"/><text x="50" y="40" text-anchor="middle" font-size="20" font-weight="800" fill="#7A5310" font-family="Inter, sans-serif">14</text></svg>
    <span class="ytr-spark" style="--x:63%;--y:12%;--d:0s">✦</span><span class="ytr-spark" style="--x:91%;--y:22%;--d:.5s">✦</span><span class="ytr-spark" style="--x:88%;--y:66%;--d:1s">✦</span>`,
  rocket: `<span class="mb-chip ytr-chip--mono">STUDENT BUILD</span>
    <div class="mb-center mb-center--left"><div class="mb-head mb-head--sm">BUILT HIS<br><span class="ytr-c-white">OWN VERCEL</span></div></div>
    <svg class="mb-deco ytr-bob" style="--x:68%;--y:10%;--w:20%" viewBox="0 0 60 120"><path class="ytr-flicker" d="M22 92q8 26 8 26t8-26z" fill="#FF7A1A"/><path d="M30 4c14 14 18 36 14 62H16C12 40 16 18 30 4z" fill="#F7F7F2"/><circle cx="30" cy="38" r="8" fill="#5EE6C8" stroke="#0A0A0A" stroke-width="3"/><path d="M16 56L4 76v14l14-12M44 56l12 20v14L42 78" fill="#E05A47"/><rect x="18" y="66" width="24" height="26" rx="4" fill="#CFCFCF"/></svg>`,
  lang: `<div class="mb-center mb-center--left"><div class="mb-head mb-head--sm">WHICH<br>LANGUAGE<br><span class="mb-accent">IN 2026?</span></div></div>
    <div class="ytr-code" style="--x:58%;--y:30%"><span>{</span><span class="ytr-words"><span><i>Python</i><i>Java</i><i>C++</i><i>Go</i><i>Python</i></span></span><span>}</span></div>`,
  data: `<span class="mb-chip ytr-chip--lime">ZERO TO JOB READY</span>
    <div class="mb-center mb-center--left"><div class="mb-head mb-head--sm">DATA<br>SCIENCE<br><span class="ytr-c-lime">ROADMAP</span></div></div>
    <svg class="mb-deco" style="--x:60%;--y:22%;--w:32%" viewBox="0 0 100 80"><path d="M6 74h90" stroke="rgba(255,255,255,.35)" stroke-width="2"/><rect class="ytr-grow" style="--d:0s" x="10" y="44" width="14" height="30" rx="3" fill="#5EE6C8"/><rect class="ytr-grow" style="--d:.25s" x="32" y="32" width="14" height="42" rx="3" fill="#C9E265"/><rect class="ytr-grow" style="--d:.5s" x="54" y="20" width="14" height="54" rx="3" fill="#EBD400"/><rect class="ytr-grow" style="--d:.75s" x="76" y="8" width="14" height="66" rx="3" fill="#F7F7F2"/><path class="ytr-draw" d="M10 40L36 26L58 16L86 4" fill="none" stroke="#E05A47" stroke-width="3" stroke-linecap="round"/></svg>`,
  intern: `<span class="mb-chip ytr-chip--forest">DAY 2</span>
    <span class="ytr-rec"><i></i>REC</span>
    <span class="ytr-vf" aria-hidden="true"></span>
    <div class="mb-center mb-center--left"><div class="mb-head mb-head--sm ytr-ink">INSIDE NYC<br><em>internship</em></div></div>
    <svg class="mb-deco ytr-bob" style="--x:66%;--y:30%;--w:24%" viewBox="0 0 100 70"><rect x="4" y="12" width="66" height="50" rx="8" fill="#1D3B2A"/><path d="M70 30l26-14v40L70 42z" fill="#1D3B2A"/><circle cx="37" cy="37" r="15" fill="#C9E265"/><circle cx="37" cy="37" r="7" fill="#1D3B2A"/><rect x="12" y="4" width="20" height="10" rx="3" fill="#1D3B2A"/></svg>`,
  code: `<span class="mb-chip ytr-chip--lime">1ST YEAR GUIDE</span>
    <div class="mb-center mb-center--left"><div class="mb-head mb-head--sm">START<br>CODING<br><span class="ytr-c-lime">IN 1ST YEAR</span></div></div>
    <div class="ytr-term" style="--x:57%;--y:28%"><div class="ytr-term-bar"><i></i><i></i><i></i></div><div class="ytr-term-body"><b>&gt;</b> <span class="ytr-type">hello, world</span></div></div>`
};

function renderYouTubeCard(v, i, dupe) {
  const hidden = dupe ? ' aria-hidden="true" tabindex="-1"' : "";
  return `<a class="ytr-card" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener noreferrer"${hidden}>
    <div class="ytr-thumb ytr--${v.theme}" style="--i:${(i * 0.7).toFixed(1)}s" aria-hidden="true">
      ${YT_ART[v.theme] || ""}
      <span class="ytr-play"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></span>
      <span class="ytr-dur">${v.dur}</span>
    </div>
    <div class="ytr-meta">
      <span class="ytr-av" aria-hidden="true">NYC</span>
      <span><span class="ytr-title">${v.title}</span><span class="ytr-ch">Not Your College</span></span>
    </div>
  </a>`;
}

function initYouTubeReel() {
  const reel = document.getElementById("yt-reel");
  if (!reel) return;
  const set = (dupe) => NYC_YOUTUBE.videos.map((v, i) => renderYouTubeCard(v, i, dupe)).join("");
  reel.innerHTML = `<div class="ytr-track">${set(false)}${set(true)}</div>`;
}

async function init() {
  // Start the channel directory compact: only the first category open
  SERVER_STRUCTURE.categories.slice(1).forEach((c) => state.collapsedCategories.add(c.id));
  initYouTubeReel();
  initScrollReveal();
  initShotTilt();
  initCardNav();
  initCollapsibles();
  initStaffCards();
  initCountUp();
  renderBrandLogos();
  initVerifyFlow();

  // Restore onboarding checklist progress
  try {
    const savedSteps = JSON.parse(safeStorageGet(STORAGE_KEYS.checklist) || "[]");
    if (Array.isArray(savedSteps)) savedSteps.forEach((s) => state.completedSteps.add(s));
  } catch { /* ignore */ }

  bindEvents();

  const savedLang = safeStorageGet(STORAGE_KEYS.lang);
  if (savedLang && VALID_LANG_CODES.has(savedLang)) {
    await loadLanguage(savedLang);
  } else {
    renderAll();
    openLangModal(false);
  }

  // Start initial Mr. Bot typing demo
  playCommandDemo(state.activeDemoCmdId);
}

document.addEventListener("DOMContentLoaded", init);
