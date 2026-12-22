import React from 'react';
import {
  FaFacebook,
  FaInstagram,
  FaTiktok,
  FaXTwitter,
  FaTelegram,
  FaDiscord,
  FaSnapchat,
  FaWhatsapp,
  FaGoogle,
  FaMicrosoft,
  FaYahoo,
  FaLinkedin,
  FaReddit,
  FaYoutube,
  FaTwitch,
  FaSteam,
  FaPlaystation,
  FaXbox,
  FaSpotify,
  FaAmazon,
  FaApple,
  FaPaypal,
  FaStripe,
  FaGithub,
  FaPinterest,
  FaSlack,
  FaSkype,
  FaGlobe,
  FaShieldHalved,
  FaViber,
  FaHeart,
  FaEnvelope,
  FaCommentDots
} from 'react-icons/fa6';

import {
  SiIcloud,
  SiNordvpn,
  SiExpressvpn,
  SiSurfshark,
  SiProtonvpn,
  SiProtonmail,
  SiGmail,
  SiNetflix,
  SiKick,
  SiRoblox,
  SiEpicgames,
  SiBluesky,
  SiMastodon,
  SiSignal,
  SiZoom,
  SiNotion,
  SiTrello,
  SiFigma,
  SiCashapp,
  SiBinance,
  SiCoinbase,
  SiEbay,
  SiAliexpress,
  SiShopify,
  SiWordpress,
  SiTinder,
  SiBadoo
} from 'react-icons/si';

import { TbBrandOpenai } from 'react-icons/tb';

// Brand icons registry with search keywords, categories, and vector components
export const BRAND_ICONS = [
  // Social & Community
  { id: 'facebook', name: 'Facebook', component: FaFacebook, category: 'Social', color: '#1877F2', keywords: ['facebook', 'fb', 'meta', 'social', 'messenger', '📘'] },
  { id: 'instagram', name: 'Instagram', component: FaInstagram, category: 'Social', color: '#E4405F', keywords: ['instagram', 'ig', 'insta', 'meta', 'photos', '📷'] },
  { id: 'tiktok', name: 'TikTok', component: FaTiktok, category: 'Social', color: '#00F2FE', keywords: ['tiktok', 'tik tok', 'douyin', 'video', 'social', '🎵'] },
  { id: 'x', name: 'X / Twitter', component: FaXTwitter, category: 'Social', color: '#FFFFFF', keywords: ['twitter', 'x', 'tweet', 'social', '🐦'] },
  { id: 'telegram', name: 'Telegram', component: FaTelegram, category: 'Messaging', color: '#26A5E4', keywords: ['telegram', 'tg', 'chat', 'messaging', '✈️'] },
  { id: 'discord', name: 'Discord', component: FaDiscord, category: 'Social', color: '#5865F2', keywords: ['discord', 'community', 'gaming', 'nitro', '🎮'] },
  { id: 'whatsapp', name: 'WhatsApp', component: FaWhatsapp, category: 'Messaging', color: '#25D366', keywords: ['whatsapp', 'wa', 'chat', 'meta', 'messaging', '💬'] },
  { id: 'snapchat', name: 'Snapchat', component: FaSnapchat, category: 'Social', color: '#FFFC00', keywords: ['snapchat', 'snap', 'social', '👻'] },
  { id: 'reddit', name: 'Reddit', component: FaReddit, category: 'Social', color: '#FF4500', keywords: ['reddit', 'social', 'forum', 'community'] },
  { id: 'linkedin', name: 'LinkedIn', category: 'Professional', component: FaLinkedin, color: '#0A66C2', keywords: ['linkedin', 'jobs', 'professional', 'business'] },
  { id: 'pinterest', name: 'Pinterest', category: 'Social', component: FaPinterest, color: '#E60023', keywords: ['pinterest', 'pins', 'images'] },
  { id: 'bluesky', name: 'Bluesky', category: 'Social', component: SiBluesky, color: '#1185FE', keywords: ['bluesky', 'bsky', 'social'] },
  { id: 'mastodon', name: 'Mastodon', category: 'Social', component: SiMastodon, color: '#6364FF', keywords: ['mastodon', 'fediverse', 'social'] },
  { id: 'signal', name: 'Signal', category: 'Messaging', component: SiSignal, color: '#3A76F0', keywords: ['signal', 'messaging', 'private'] },
  { id: 'viber', name: 'Viber', category: 'Messaging', component: FaViber, color: '#7360F2', keywords: ['viber', 'calling', 'chat'] },

  // Dating & Romance
  { id: 'tinder', name: 'Tinder', category: 'Dating', component: SiTinder, color: '#FF4458', keywords: ['tinder', 'dating', 'swipe', 'tind swipe app', 'oi'] },
  { id: 'match', name: 'Match.com', category: 'Dating', component: FaHeart, color: '#ED1C24', keywords: ['match', 'dating', 'match.com', 'axr'] },
  { id: 'okcupid', name: 'OkCupid', category: 'Dating', component: FaHeart, color: '#0070CD', keywords: ['okcupid', 'cupid', 'dating', 'vm'] },
  { id: 'badoo', name: 'Badoo', category: 'Dating', component: SiBadoo, color: '#783BF9', keywords: ['badoo', 'dating', 'qv'] },

  // Apple & Big Tech Ecosystems
  { id: 'apple', name: 'Apple', category: 'Tech', component: FaApple, color: '#FFFFFF', keywords: ['apple', 'ios', 'iphone', 'mac', 'appstore', '🍎'] },
  { id: 'icloud', name: 'iCloud', category: 'Cloud', component: SiIcloud, color: '#3699FF', keywords: ['icloud', 'apple', 'cloud', 'backup', 'mail', '☁️'] },
  { id: 'google', name: 'Google', category: 'Tech', component: FaGoogle, color: '#4285F4', keywords: ['google', 'search', 'workspace', 'gmail', '🔍'] },
  { id: 'gmail', name: 'Gmail', category: 'Email', component: SiGmail, color: '#EA4335', keywords: ['gmail', 'google', 'mail', 'email', '✉️'] },
  { id: 'microsoft', name: 'Microsoft / Outlook', category: 'Tech', component: FaMicrosoft, color: '#00A4EF', keywords: ['microsoft', 'ms', 'office', 'windows', 'outlook', 'hotmail'] },
  { id: 'yahoo', name: 'Yahoo', category: 'Email', component: FaYahoo, color: '#6001D2', keywords: ['yahoo', 'mail', 'email'] },
  { id: 'gmx', name: 'GMX Mail', category: 'Email', component: FaEnvelope, color: '#1C449B', keywords: ['gmx', 'mail', 'email'] },

  // VPN & Security Services
  { id: 'nordvpn', name: 'NordVPN', category: 'Security', component: SiNordvpn, color: '#4687FF', keywords: ['nordvpn', 'nord', 'vpn', 'security', 'privacy', 'proxy', '🛡️'] },
  { id: 'expressvpn', name: 'ExpressVPN', category: 'Security', component: SiExpressvpn, color: '#DA3940', keywords: ['expressvpn', 'express', 'vpn', 'privacy'] },
  { id: 'surfshark', name: 'Surfshark', category: 'Security', component: SiSurfshark, color: '#17C4B5', keywords: ['surfshark', 'vpn', 'proxy', 'privacy'] },
  { id: 'protonvpn', name: 'ProtonVPN', category: 'Security', component: SiProtonvpn, color: '#6D4AFF', keywords: ['protonvpn', 'proton', 'vpn', 'privacy'] },
  { id: 'protonmail', name: 'ProtonMail', category: 'Email', component: SiProtonmail, color: '#6D4AFF', keywords: ['protonmail', 'proton', 'email', 'encrypted'] },

  // AI & Developer Tools
  { id: 'openai', name: 'OpenAI / ChatGPT', category: 'AI', component: TbBrandOpenai, color: '#10A37F', keywords: ['openai', 'chatgpt', 'gpt', 'ai', 'bot', '🤖'] },
  { id: 'github', name: 'GitHub', category: 'Developer', component: FaGithub, color: '#FFFFFF', keywords: ['github', 'code', 'git', 'developer', 'repo'] },
  { id: 'notion', name: 'Notion', category: 'Productivity', component: SiNotion, color: '#FFFFFF', keywords: ['notion', 'notes', 'workspace'] },
  { id: 'trello', name: 'Trello', category: 'Productivity', component: SiTrello, color: '#0079BF', keywords: ['trello', 'kanban', 'tasks'] },
  { id: 'figma', name: 'Figma', category: 'Design', component: SiFigma, color: '#F24E1E', keywords: ['figma', 'design', 'ui'] },
  { id: 'slack', name: 'Slack', category: 'Workplace', component: FaSlack, color: '#E01E5A', keywords: ['slack', 'chat', 'workplace'] },
  { id: 'skype', name: 'Skype', category: 'Workplace', component: FaSkype, color: '#00AFF0', keywords: ['skype', 'calls', 'microsoft'] },
  { id: 'zoom', name: 'Zoom', category: 'Workplace', component: SiZoom, color: '#2D8CFF', keywords: ['zoom', 'meetings', 'video'] },

  // Streaming & Media
  { id: 'netflix', name: 'Netflix', category: 'Streaming', component: SiNetflix, color: '#E50914', keywords: ['netflix', 'streaming', 'movies', 'series', '🎬'] },
  { id: 'spotify', name: 'Spotify', category: 'Streaming', component: FaSpotify, color: '#1DB954', keywords: ['spotify', 'music', 'streaming', 'audio', '🎧'] },
  { id: 'youtube', name: 'YouTube', category: 'Streaming', component: FaYoutube, color: '#FF0000', keywords: ['youtube', 'yt', 'video', 'streaming', '▶️'] },
  { id: 'twitch', name: 'Twitch', category: 'Streaming', component: FaTwitch, color: '#9146FF', keywords: ['twitch', 'streaming', 'live', 'gaming', '📺'] },
  { id: 'kick', name: 'Kick', category: 'Streaming', component: SiKick, color: '#53FC18', keywords: ['kick', 'streaming', 'gaming'] },

  // Gaming
  { id: 'steam', name: 'Steam', category: 'Gaming', component: FaSteam, color: '#66C0F4', keywords: ['steam', 'gaming', 'valve', 'pc', '🕹️'] },
  { id: 'roblox', name: 'Roblox', category: 'Gaming', component: SiRoblox, color: '#FFFFFF', keywords: ['roblox', 'games', 'metaverse'] },
  { id: 'epicgames', name: 'Epic Games', category: 'Gaming', component: SiEpicgames, color: '#FFFFFF', keywords: ['epicgames', 'epic', 'fortnite', 'gaming'] },
  { id: 'playstation', name: 'PlayStation', category: 'Gaming', component: FaPlaystation, color: '#003791', keywords: ['playstation', 'psn', 'ps4', 'ps5', 'sony'] },
  { id: 'xbox', name: 'Xbox', category: 'Gaming', component: FaXbox, color: '#107C10', keywords: ['xbox', 'microsoft', 'gaming', 'gamepass'] },

  // Financial & Crypto
  { id: 'paypal', name: 'PayPal', category: 'Finance', component: FaPaypal, color: '#00457C', keywords: ['paypal', 'payment', 'wallet', 'money', '💳'] },
  { id: 'cashapp', name: 'Cash App', category: 'Finance', component: SiCashapp, color: '#00D632', keywords: ['cashapp', 'cash app', 'payment', 'money'] },
  { id: 'stripe', name: 'Stripe', category: 'Finance', component: FaStripe, color: '#635BFF', keywords: ['stripe', 'payments', 'billing'] },
  { id: 'binance', name: 'Binance', category: 'Crypto', component: SiBinance, color: '#F3BA2F', keywords: ['binance', 'crypto', 'bitcoin'] },
  { id: 'coinbase', name: 'Coinbase', category: 'Crypto', component: SiCoinbase, color: '#0052FF', keywords: ['coinbase', 'crypto', 'wallet'] },

  // E-commerce & Web
  { id: 'amazon', name: 'Amazon', category: 'Shopping', component: FaAmazon, color: '#FF9900', keywords: ['amazon', 'shopping', 'prime'] },
  { id: 'ebay', name: 'eBay', category: 'Shopping', component: SiEbay, color: '#E53238', keywords: ['ebay', 'shopping', 'marketplace'] },
  { id: 'aliexpress', name: 'AliExpress', category: 'Shopping', component: SiAliexpress, color: '#FF4747', keywords: ['aliexpress', 'alibaba', 'shopping'] },
  { id: 'shopify', name: 'Shopify', category: 'Shopping', component: SiShopify, color: '#96BF48', keywords: ['shopify', 'ecommerce', 'store'] },
  { id: 'wordpress', name: 'WordPress', category: 'Web', component: SiWordpress, color: '#21759B', keywords: ['wordpress', 'wp', 'cms', 'blog'] },

  // Generic Fallbacks
  { id: 'other', name: 'Any Other Service', category: 'Generic', component: FaCommentDots, color: '#38BDF8', keywords: ['other', 'any other', 'unlisted', 'ot', 'carrier'] },
  { id: 'generic_shield', name: 'Security / VPN', category: 'Generic', component: FaShieldHalved, color: '#38BDF8', keywords: ['security', 'shield', 'protect', 'vpn', 'safe', '🛡️'] },
  { id: 'generic_globe', name: 'Web / Platform', category: 'Generic', component: FaGlobe, color: '#818CF8', keywords: ['web', 'website', 'online', 'globe', '🌐'] }
];

// Emoji and keyword mapping table to auto-resolve legacy or emoji strings to official brand IDs
const EMOJI_AND_ALIAS_MAP = {
  'viber': 'viber',
  'signal': 'signal',
  'tinder': 'tinder',
  'tind swipe app': 'tinder',
  'match': 'match',
  'match.com': 'match',
  'okcupid': 'okcupid',
  'badoo': 'badoo',
  'gmx': 'gmx',
  'other': 'other',
  'any other': 'other',
  '📘': 'facebook',
  'fb': 'facebook',
  'facebook': 'facebook',
  '🎵': 'tiktok',
  'tiktok': 'tiktok',
  'tik tok': 'tiktok',
  '📷': 'instagram',
  'ig': 'instagram',
  'instagram': 'instagram',
  '🐦': 'x',
  'twitter': 'x',
  'x': 'x',
  '🍎': 'apple',
  'apple': 'apple',
  'ios': 'apple',
  '☁️': 'icloud',
  'icloud': 'icloud',
  '🛡️': 'nordvpn',
  'vpn': 'nordvpn',
  'nordvpn': 'nordvpn',
  'nord': 'nordvpn',
  'expressvpn': 'expressvpn',
  'surfshark': 'surfshark',
  'protonvpn': 'protonvpn',
  '✈️': 'telegram',
  'telegram': 'telegram',
  'tg': 'telegram',
  '🎮': 'discord',
  'discord': 'discord',
  '💬': 'whatsapp',
  'whatsapp': 'whatsapp',
  'wa': 'whatsapp',
  '👻': 'snapchat',
  'snapchat': 'snapchat',
  '🔍': 'google',
  'google': 'google',
  '✉️': 'gmail',
  'gmail': 'gmail',
  'outlook': 'microsoft',
  'microsoft': 'microsoft',
  'yahoo': 'yahoo',
  '🎬': 'netflix',
  'netflix': 'netflix',
  '🎧': 'spotify',
  'spotify': 'spotify',
  '▶️': 'youtube',
  'youtube': 'youtube',
  '📺': 'twitch',
  'twitch': 'twitch',
  'kick': 'kick',
  '🕹️': 'steam',
  'steam': 'steam',
  'roblox': 'roblox',
  'playstation': 'playstation',
  'xbox': 'xbox',
  '🤖': 'openai',
  'openai': 'openai',
  'chatgpt': 'openai',
  'github': 'github',
  '💳': 'paypal',
  'paypal': 'paypal',
  'cashapp': 'cashapp',
  'stripe': 'stripe',
  'binance': 'binance',
  'coinbase': 'coinbase',
  'amazon': 'amazon',
  'ebay': 'ebay',
  'aliexpress': 'aliexpress',
  'shopify': 'shopify'
};

/**
 * Returns theme-aware Light Mode tile styling for any brand entry.
 * Mirrors the Chris Shopper Light Mode mockup: solid brand tiles for major
 * social/messaging apps, and crisp frosted sky-white tiles for utility/cloud apps.
 */
const LIGHT_BRAND_STYLES = {
  // Solid vibrant tiles matching the Light Mode reference
  facebook: { bg: '#1877F2', color: '#FFFFFF', border: 'rgba(24, 119, 242, 0.2)', shadow: '0 6px 14px rgba(24, 119, 242, 0.25)' },
  instagram: { bg: 'linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)', color: '#FFFFFF', border: 'rgba(220, 39, 67, 0.2)', shadow: '0 6px 14px rgba(220, 39, 67, 0.25)' },
  tiktok: { bg: '#0B0F19', color: '#FFFFFF', border: 'rgba(11, 15, 25, 0.16)', shadow: '0 6px 14px rgba(11, 15, 25, 0.22)' },
  x: { bg: '#0B0F19', color: '#FFFFFF', border: 'rgba(11, 15, 25, 0.16)', shadow: '0 6px 14px rgba(11, 15, 25, 0.22)' },
  reddit: { bg: '#FF4500', color: '#FFFFFF', border: 'rgba(255, 69, 0, 0.2)', shadow: '0 6px 14px rgba(255, 69, 0, 0.24)' },
  youtube: { bg: '#FF0000', color: '#FFFFFF', border: 'rgba(255, 0, 0, 0.2)', shadow: '0 6px 14px rgba(255, 0, 0, 0.22)' },
  whatsapp: { bg: '#25D366', color: '#FFFFFF', border: 'rgba(37, 211, 102, 0.25)', shadow: '0 6px 14px rgba(37, 211, 102, 0.26)' },
  telegram: { bg: 'linear-gradient(135deg, #37aee2 0%, #1e96c8 100%)', color: '#FFFFFF', border: 'rgba(30, 150, 200, 0.22)', shadow: '0 6px 14px rgba(30, 150, 200, 0.24)' },
  discord: { bg: '#5865F2', color: '#FFFFFF', border: 'rgba(88, 101, 242, 0.22)', shadow: '0 6px 14px rgba(88, 101, 242, 0.24)' },
  signal: { bg: '#3A76F0', color: '#FFFFFF', border: 'rgba(58, 118, 240, 0.22)', shadow: '0 6px 14px rgba(58, 118, 240, 0.24)' },
  viber: { bg: '#7360F2', color: '#FFFFFF', border: 'rgba(115, 96, 242, 0.22)', shadow: '0 6px 14px rgba(115, 96, 242, 0.24)' },
  snapchat: { bg: '#FFFC00', color: '#0B0F19', border: 'rgba(202, 198, 0, 0.35)', shadow: '0 6px 14px rgba(234, 179, 8, 0.22)' },
  linkedin: { bg: '#0A66C2', color: '#FFFFFF', border: 'rgba(10, 102, 194, 0.22)', shadow: '0 6px 14px rgba(10, 102, 194, 0.22)' },
  pinterest: { bg: '#E60023', color: '#FFFFFF', border: 'rgba(230, 0, 35, 0.2)', shadow: '0 6px 14px rgba(230, 0, 35, 0.22)' },
  bluesky: { bg: '#1185FE', color: '#FFFFFF', border: 'rgba(17, 133, 254, 0.2)', shadow: '0 6px 14px rgba(17, 133, 254, 0.22)' },
  mastodon: { bg: '#6364FF', color: '#FFFFFF', border: 'rgba(99, 100, 255, 0.2)', shadow: '0 6px 14px rgba(99, 100, 255, 0.22)' },
  tinder: { bg: 'linear-gradient(135deg, #ff6b6b 0%, #fe3c72 100%)', color: '#FFFFFF', border: 'rgba(254, 60, 114, 0.22)', shadow: '0 6px 14px rgba(254, 60, 114, 0.24)' },
  match: { bg: '#ED1C24', color: '#FFFFFF', border: 'rgba(237, 28, 36, 0.22)', shadow: '0 6px 14px rgba(237, 28, 36, 0.2)' },
  okcupid: { bg: '#0070CD', color: '#FFFFFF', border: 'rgba(0, 112, 205, 0.22)', shadow: '0 6px 14px rgba(0, 112, 205, 0.2)' },
  badoo: { bg: '#783BF9', color: '#FFFFFF', border: 'rgba(120, 59, 249, 0.22)', shadow: '0 6px 14px rgba(120, 59, 249, 0.22)' },
  netflix: { bg: '#111827', color: '#E50914', border: 'rgba(17, 24, 39, 0.14)', shadow: '0 6px 14px rgba(17, 24, 39, 0.18)' },
  spotify: { bg: '#1DB954', color: '#FFFFFF', border: 'rgba(29, 185, 84, 0.22)', shadow: '0 6px 14px rgba(29, 185, 84, 0.22)' },
  twitch: { bg: '#9146FF', color: '#FFFFFF', border: 'rgba(145, 70, 255, 0.22)', shadow: '0 6px 14px rgba(145, 70, 255, 0.24)' },
  kick: { bg: '#0B0F19', color: '#53FC18', border: 'rgba(11, 15, 25, 0.16)', shadow: '0 6px 14px rgba(11, 15, 25, 0.2)' },
  cashapp: { bg: '#00D632', color: '#FFFFFF', border: 'rgba(0, 214, 50, 0.22)', shadow: '0 6px 14px rgba(0, 214, 50, 0.22)' },
  stripe: { bg: '#635BFF', color: '#FFFFFF', border: 'rgba(99, 91, 255, 0.22)', shadow: '0 6px 14px rgba(99, 91, 255, 0.22)' },
  coinbase: { bg: '#0052FF', color: '#FFFFFF', border: 'rgba(0, 82, 255, 0.22)', shadow: '0 6px 14px rgba(0, 82, 255, 0.22)' },
  binance: { bg: '#181A20', color: '#F3BA2F', border: 'rgba(24, 26, 32, 0.16)', shadow: '0 6px 14px rgba(24, 26, 32, 0.18)' },
  yahoo: { bg: '#6001D2', color: '#FFFFFF', border: 'rgba(96, 1, 210, 0.2)', shadow: '0 6px 14px rgba(96, 1, 210, 0.2)' },

  // Frosted white / sky-tinted tiles matching iCloud in the reference
  icloud: { bg: 'linear-gradient(180deg, #ffffff 0%, #eaf4ff 100%)', color: '#1D8BF1', border: 'rgba(29, 139, 241, 0.2)', shadow: '0 6px 14px rgba(29, 139, 241, 0.14)' },
  apple: { bg: '#FFFFFF', color: '#0B1528', border: 'rgba(15, 23, 42, 0.1)', shadow: '0 5px 12px rgba(15, 23, 42, 0.08)' },
  github: { bg: '#FFFFFF', color: '#0B1528', border: 'rgba(15, 23, 42, 0.1)', shadow: '0 5px 12px rgba(15, 23, 42, 0.08)' },
  notion: { bg: '#FFFFFF', color: '#0B1528', border: 'rgba(15, 23, 42, 0.1)', shadow: '0 5px 12px rgba(15, 23, 42, 0.08)' },
  roblox: { bg: '#FFFFFF', color: '#0B1528', border: 'rgba(15, 23, 42, 0.1)', shadow: '0 5px 12px rgba(15, 23, 42, 0.08)' },
  epicgames: { bg: '#FFFFFF', color: '#0B1528', border: 'rgba(15, 23, 42, 0.1)', shadow: '0 5px 12px rgba(15, 23, 42, 0.08)' },
  google: { bg: '#FFFFFF', color: '#4285F4', border: 'rgba(66, 133, 244, 0.18)', shadow: '0 5px 14px rgba(66, 133, 244, 0.12)' },
  gmail: { bg: '#FFFFFF', color: '#EA4335', border: 'rgba(234, 67, 53, 0.16)', shadow: '0 5px 14px rgba(234, 67, 53, 0.12)' },
  microsoft: { bg: '#FFFFFF', color: '#00A4EF', border: 'rgba(0, 164, 239, 0.18)', shadow: '0 5px 14px rgba(0, 164, 239, 0.12)' },
  openai: { bg: '#FFFFFF', color: '#10A37F', border: 'rgba(16, 163, 127, 0.18)', shadow: '0 5px 14px rgba(16, 163, 127, 0.14)' },
  paypal: { bg: '#FFFFFF', color: '#00457C', border: 'rgba(0, 69, 124, 0.16)', shadow: '0 5px 14px rgba(0, 69, 124, 0.12)' },
  amazon: { bg: '#FFFFFF', color: '#FF9900', border: 'rgba(255, 153, 0, 0.2)', shadow: '0 5px 14px rgba(255, 153, 0, 0.14)' },
  ebay: { bg: '#FFFFFF', color: '#E53238', border: 'rgba(229, 50, 56, 0.16)', shadow: '0 5px 14px rgba(229, 50, 56, 0.12)' },
  other: { bg: 'linear-gradient(180deg, #ffffff 0%, #eef5ff 100%)', color: '#0066FF', border: 'rgba(0, 102, 255, 0.18)', shadow: '0 5px 14px rgba(0, 102, 255, 0.12)' },
  generic_shield: { bg: 'linear-gradient(180deg, #ffffff 0%, #eef5ff 100%)', color: '#0066FF', border: 'rgba(0, 102, 255, 0.18)', shadow: '0 5px 14px rgba(0, 102, 255, 0.12)' },
  generic_globe: { bg: 'linear-gradient(180deg, #ffffff 0%, #eef5ff 100%)', color: '#2563EB', border: 'rgba(37, 99, 235, 0.16)', shadow: '0 5px 14px rgba(37, 99, 235, 0.12)' },
};

export function getLightBrandStyle(brand) {
  if (!brand) {
    return { bg: '#FFFFFF', color: '#0066FF', border: 'rgba(15, 23, 42, 0.1)', shadow: '0 5px 12px rgba(15, 23, 42, 0.08)' };
  }
  const preset = LIGHT_BRAND_STYLES[brand.id];
  if (preset) return preset;

  const isPureWhite = !brand.color || brand.color.toUpperCase() === '#FFFFFF' || brand.color.toUpperCase() === '#FFF';
  return {
    bg: '#FFFFFF',
    color: isPureWhite ? '#0B1528' : brand.color,
    border: 'rgba(15, 23, 42, 0.1)',
    shadow: '0 5px 12px rgba(15, 23, 42, 0.08)',
  };
}

/**
 * Resolves an icon key, emoji, or title into a BRAND_ICONS entry.
 */
export function resolveBrandIcon(iconKeyOrTitle) {
  if (!iconKeyOrTitle) return BRAND_ICONS.find(b => b.id === 'generic_globe');

  const normalized = String(iconKeyOrTitle).trim().toLowerCase();

  // 1. Direct match on id
  let match = BRAND_ICONS.find(b => b.id === normalized);
  if (match) return match;

  // 2. Check alias and emoji map
  const mappedId = EMOJI_AND_ALIAS_MAP[normalized] || EMOJI_AND_ALIAS_MAP[iconKeyOrTitle.trim()];
  if (mappedId) {
    match = BRAND_ICONS.find(b => b.id === mappedId);
    if (match) return match;
  }

  // 3. Search keywords or title substrings
  match = BRAND_ICONS.find(b => {
    if (b.name.toLowerCase().includes(normalized)) return true;
    return b.keywords.some(k => normalized.includes(k) || k.includes(normalized));
  });
  if (match) return match;

  // 4. Default fallback
  return BRAND_ICONS.find(b => b.id === 'generic_globe');
}

/**
 * Fuzzy search across all brand icons.
 */
export function searchBrandIcons(searchQuery = '') {
  const q = searchQuery.trim().toLowerCase();
  if (!q) return BRAND_ICONS;

  return BRAND_ICONS.filter(brand => {
    if (brand.id.toLowerCase().includes(q)) return true;
    if (brand.name.toLowerCase().includes(q)) return true;
    if (brand.category.toLowerCase().includes(q)) return true;
    return brand.keywords.some(k => k.toLowerCase().includes(q));
  });
}
