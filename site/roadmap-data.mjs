// Edit these entries to update the public roadmap. Platform and status keys are defined in worker.mjs.
export default [
  {
    "status": "up-next",
    "title": "Thumbnail scrubbing",
    "description": "Show a preview image as you move along the timeline. Show the time instead if a thumbnail cannot be loaded.",
    "platforms": [
      "android"
    ],
    "note": "Android TV first. Windows and webOS already have limited seek previews."
  },
  {
    "status": "in-development",
    "title": "LG webOS",
    "description": "The LG TV app is being tested. It needs real-TV playback testing before a stable release.",
    "platforms": [
      "webos"
    ],
    "source": "platforms/webos"
  },
  {
    "status": "awaiting-approval",
    "title": "Windows code signing",
    "description": "SignPath application pending. Windows previews are currently unsigned.",
    "platforms": [
      "windows"
    ],
    "link": "/code-signing"
  },
  {
    "status": "planned",
    "title": "Subtitle encoding fixes",
    "description": "Fix garbled characters in subtitles, such as accents appearing as the wrong symbols.",
    "platforms": [
      "android",
      "windows",
      "webos"
    ]
  },
  {
    "status": "planned",
    "title": "Next episode prebuffering",
    "description": "Start loading the next episode before the current one ends, where the stream allows it.",
    "platforms": [
      "android",
      "windows",
      "webos"
    ]
  },
  {
    "status": "planned",
    "title": "Intro, recap and credits skipping",
    "description": "Improve skipping of recaps and credits using available timings.",
    "platforms": [
      "android",
      "windows",
      "webos"
    ]
  },
  {
    "status": "planned",
    "title": "Tarn Cloud",
    "description": "Sync profiles, watch history and settings between devices using a Tarn account. Not available yet.",
    "platforms": [
      "all"
    ]
  },
  {
    "status": "planned",
    "title": "Roku",
    "description": "Build a separate app for Roku TVs and streaming sticks, subject to playback support.",
    "platforms": [
      "roku"
    ]
  },
  {
    "status": "exploring",
    "title": "Android mobile",
    "description": "An Android app designed for touchscreens.",
    "platforms": [
      "mobile"
    ]
  },
  {
    "status": "exploring",
    "title": "Tarn Connect",
    "description": "Use your phone as a remote or move playback to another device.",
    "platforms": [
      "all"
    ]
  },
  {
    "status": "exploring",
    "title": "Personalised home screens",
    "description": "Choose which catalogue rows appear on Home and change their order per profile.",
    "platforms": [
      "all"
    ]
  },
  {
    "status": "preview",
    "title": "Windows desktop",
    "description": "A Windows app with mouse and keyboard controls. Available as a preview.",
    "platforms": [
      "windows"
    ],
    "source": "platforms/desktop"
  },
  {
    "status": "preview",
    "title": "Automatic update notifications",
    "description": "Check for updates automatically or manually in Settings.",
    "platforms": [
      "windows"
    ],
    "source": "platforms/desktop"
  },
  {
    "status": "preview",
    "title": "Desktop seek previews",
    "description": "Show images while seeking on streams that provide thumbnails or support frame extraction.",
    "platforms": [
      "windows"
    ],
    "source": "platforms/desktop"
  },
  {
    "status": "released",
    "title": "Independent profiles",
    "description": "Up to five profiles with their own watch history and settings. Optional PIN protection.",
    "platforms": [
      "android"
    ]
  },
  {
    "status": "released",
    "title": "Preferred server memory",
    "description": "Remember the stream provider you choose for a series. Try another if it fails.",
    "platforms": [
      "android"
    ]
  },
  {
    "status": "released",
    "title": "Next-episode autoplay",
    "description": "Start the next episode after a five-second countdown.",
    "platforms": [
      "android"
    ]
  },
  {
    "status": "released",
    "title": "Custom profile avatars",
    "description": "Use a built-in avatar, initials or a picture from your phone.",
    "platforms": [
      "android"
    ]
  },
  {
    "status": "released",
    "title": "Are you still watching?",
    "description": "Ask if you are still watching after three unattended automatic episode starts. Dismiss for the rest of the session.",
    "platforms": [
      "android"
    ]
  },
  {
    "status": "released",
    "title": "Skip intro",
    "description": "Skip the intro when timing data is available.",
    "platforms": [
      "android"
    ]
  }
];

// Verified GitHub API snapshot used only if fresh and cached statistics are unavailable.
export const STATS_SNAPSHOT = {"stars":0,"releases":12,"downloads":38,"at":1795929723480};
