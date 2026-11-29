// Edit these entries to update the public roadmap. Platform and status keys are defined in worker.mjs.
export default [
  {
    "status": "up-next",
    "title": "Thumbnail scrubbing",
    "description": "Preview scenes as you seek, with a fast timestamp fallback on unsupported streams.",
    "platforms": [
      "android"
    ],
    "note": "Android TV first; limited seek previews already exist in the Windows preview and webOS development client."
  },
  {
    "status": "in-development",
    "title": "LG webOS",
    "description": "Native LG television client, with physical-device playback and compatibility testing before a stable release.",
    "platforms": [
      "webos"
    ],
    "source": "platforms/webos"
  },
  {
    "status": "awaiting-approval",
    "title": "Windows code signing",
    "description": "Sign Windows installers through SignPath if the application is approved. Current previews are unsigned.",
    "platforms": [
      "windows"
    ],
    "link": "/code-signing"
  },
  {
    "status": "planned",
    "title": "Smart subtitle repair",
    "description": "Improve handling of misencoded subtitles and keep subtitle controls reliable.",
    "platforms": [
      "android",
      "windows",
      "webos"
    ]
  },
  {
    "status": "planned",
    "title": "Next episode prebuffering",
    "description": "Investigate preparing media ahead of the next episode without disrupting current playback.",
    "platforms": [
      "android",
      "windows",
      "webos"
    ]
  },
  {
    "status": "planned",
    "title": "Smarter episode transitions",
    "description": "Extend existing intro skipping with better recap and credits handling when reliable timings are available.",
    "platforms": [
      "android",
      "windows",
      "webos"
    ]
  },
  {
    "status": "planned",
    "title": "Tarn Cloud",
    "description": "A future Tarn account with cross-device profiles, viewing history and preferences. Not currently operational.",
    "platforms": [
      "all"
    ]
  },
  {
    "status": "planned",
    "title": "Roku",
    "description": "Investigate a native Roku client and platform-specific playback constraints.",
    "platforms": [
      "roku"
    ]
  },
  {
    "status": "exploring",
    "title": "Android mobile",
    "description": "A touch-first experience for phones and tablets.",
    "platforms": [
      "mobile"
    ]
  },
  {
    "status": "exploring",
    "title": "Tarn Connect",
    "description": "Use another device to control playback or move a viewing session between screens.",
    "platforms": [
      "all"
    ]
  },
  {
    "status": "exploring",
    "title": "Personalised home screens",
    "description": "More control over catalogue rows, featured content and profile-specific layouts.",
    "platforms": [
      "all"
    ]
  },
  {
    "status": "preview",
    "title": "Windows desktop",
    "description": "A dedicated Windows client with mouse and keyboard controls, currently available as an experimental preview.",
    "platforms": [
      "windows"
    ],
    "source": "platforms/desktop"
  },
  {
    "status": "preview",
    "title": "Automatic update notifications",
    "description": "Background update checks with manual checks in Settings on Windows.",
    "platforms": [
      "windows"
    ],
    "source": "platforms/desktop"
  },
  {
    "status": "preview",
    "title": "Desktop seek previews",
    "description": "Storyboard previews and optional frame generation on compatible seekable sources.",
    "platforms": [
      "windows"
    ],
    "source": "platforms/desktop"
  },
  {
    "status": "released",
    "title": "Independent profiles",
    "description": "Separate local viewing histories, profile settings and optional PINs.",
    "platforms": [
      "android"
    ]
  },
  {
    "status": "released",
    "title": "Preferred server memory",
    "description": "Remember your preferred stream provider for each series, with fallback if it is unavailable.",
    "platforms": [
      "android"
    ]
  },
  {
    "status": "released",
    "title": "Seamless next-episode autoplay",
    "description": "A five-second countdown advances to the next episode when appropriate.",
    "platforms": [
      "android"
    ]
  },
  {
    "status": "released",
    "title": "Custom profile avatars",
    "description": "Choose a gallery avatar, initials or upload your own image.",
    "platforms": [
      "android"
    ]
  },
  {
    "status": "released",
    "title": "Are you still watching?",
    "description": "An inactivity check during unattended autoplay, with a session-only opt-out.",
    "platforms": [
      "android"
    ]
  },
  {
    "status": "released",
    "title": "Skip intro",
    "description": "Skip introductions when validated timings are available.",
    "platforms": [
      "android"
    ]
  }
];

// Verified GitHub API snapshot used only if fresh and cached statistics are unavailable.
export const STATS_SNAPSHOT = {"stars":0,"releases":12,"downloads":38,"at":1795929723480};
