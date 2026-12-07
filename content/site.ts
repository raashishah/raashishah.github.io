import type { FooterSocialLink, FooterSocialLinkId, SocialLink, SocialLinkId } from "./types";

export const nameEasterEggHref =
  "https://open.spotify.com/track/0Si6B4gh96eFsjFMplPGtJ";

export const footerDiscoveryHintBefore = "something";
export const footerDiscoveryHintAfter = "hidden";
export const footerDiscoveryHint = `${footerDiscoveryHintBefore} ${footerDiscoveryHintAfter}`;
export const footerDiscoveryHoverBefore = "you're perfect";
export const footerDiscoveryHoverAfter = "you're cool";
export const footerDiscoveryHoverText = `${footerDiscoveryHoverBefore} ${footerDiscoveryHoverAfter}`;

export const socialLinks = [
  {
    id: "giphy",
    label: "Giphy",
    href: "https://giphy.com/channel/raashshah",
  },
  {
    id: "medium",
    label: "Medium",
    href: "https://raashishah.medium.com",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rhshah14/",
  },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/raashishah",
  },
  {
    id: "spotify",
    label: "Spotify",
    href: "https://open.spotify.com/playlist/40DrG9wUH1NO3G5IWN0YQ9",
  },
  {
    id: "twitter",
    label: "Twitter",
    href: "https://x.com/rash_driving",
  },
  {
    id: "duolingo",
    label: "Duolingo",
    href: "https://www.duolingo.com/profile/Raashi_Shah",
  },
  {
    id: "soundcloud",
    label: "SoundCloud",
    href: "https://m.soundcloud.com/raashi-shah",
  },
  {
    id: "email",
    label: "email me",
    href: "mailto:raashishah.work@gmail.com",
  },
  {
    id: "calendly",
    label: "let's meet sometime",
    href: "https://cal.com/raashishah",
  },
] as const satisfies readonly SocialLink[];

const linksById = Object.fromEntries(
  socialLinks.map((link) => [link.id, link]),
) as Record<SocialLinkId, SocialLink>;

export { linksById };

export const footerLinkOrder = [
  "linkedin",
  "twitter",
  "github",
  "medium",
  "spotify",
  "soundcloud",
] as const satisfies readonly FooterSocialLinkId[];

export const footerLinks = footerLinkOrder.map(
  (id) => linksById[id],
) as readonly FooterSocialLink[];

export const emailLink = linksById.email;
export const calendlyLink = linksById.calendly;

export const cursorProfileAvatar = {
  src: "/img/raashi.jpg",
  width: 460,
  height: 460,
} as const;

export const cursorProfile = {
  href: "https://cursor.com/@rashdriving",
  handle: "@rashdriving",
  label: "Cursor profile @rashdriving",
  avatar: cursorProfileAvatar,
} as const;

export const coral = {
  src: "/img/coral.svg",
} as const;

export const homePortrait = {
  src: "/img/rambo.jpg",
  alt: "Rambo the cat",
  width: 1536,
  height: 1152,
} as const;
