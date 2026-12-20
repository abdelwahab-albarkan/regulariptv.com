export interface RedirectRule {
  source: string;
  destination: string;
  permanent: boolean;
}

/**
 * Centralized 301 Redirect Registry.
 * Only genuinely relevant semantic replacements are redirected here.
 * Removed thin/unapproved `/themen/*` pages intentionally return HTTP 404
 * instead of being blindly redirected to the homepage.
 */
export const REDIRECT_RULES: RedirectRule[] = [
  // Language / legacy convenience aliases
  { source: "/home", destination: "/", permanent: true },
  { source: "/about", destination: "/ueber-uns", permanent: true },
  { source: "/contact", destination: "/kontakt", permanent: true },
  { source: "/pricing", destination: "/preise", permanent: true },
  { source: "/devices", destination: "/geraete", permanent: true },
  { source: "/guides", destination: "/anleitungen", permanent: true },
  { source: "/blog", destination: "/ratgeber", permanent: true },

  // Wave 1 foundational editorial articles relocated from /themen/* to /ratgeber/*
  { source: "/themen/internet-tv", destination: "/ratgeber/internet-tv", permanent: true },
  { source: "/themen/live-tv-online", destination: "/ratgeber/live-tv-online", permanent: true },
  {
    source: "/themen/live-tv-ueber-internet",
    destination: "/ratgeber/live-tv-ueber-internet",
    permanent: true,
  },
  {
    source: "/themen/fernsehen-ohne-sat-schuessel-und-kabel",
    destination: "/ratgeber/fernsehen-ohne-sat-schuessel-und-kabel",
    permanent: true,
  },
  { source: "/themen", destination: "/ratgeber", permanent: true },

  // Consolidated Topic Hubs (exact topical replacements)
  {
    source: "/hub/iptv-buffering-und-ruckeln",
    destination: "/hub/iptv-probleme-loesen",
    permanent: true,
  },
  {
    source: "/hub/iptv-bild-und-tonprobleme",
    destination: "/hub/iptv-probleme-loesen",
    permanent: true,
  },
  {
    source: "/hub/iptv-epg-und-senderlisten",
    destination: "/hub/iptv-probleme-loesen",
    permanent: true,
  },
  {
    source: "/hub/iptv-installation-und-einrichtung",
    destination: "/anleitungen",
    permanent: true,
  },
  {
    source: "/hub/internet-tv-und-streaming-grundlagen",
    destination: "/ratgeber",
    permanent: true,
  },
  {
    source: "/hub/iptv-auf-fire-tv-stick",
    destination: "/hub/iptv-auf-streaming-geraeten",
    permanent: true,
  },
  {
    source: "/hub/iptv-auf-android-tv",
    destination: "/hub/iptv-auf-streaming-geraeten",
    permanent: true,
  },
  {
    source: "/hub/iptv-auf-apple-tv",
    destination: "/hub/iptv-auf-streaming-geraeten",
    permanent: true,
  },
];
