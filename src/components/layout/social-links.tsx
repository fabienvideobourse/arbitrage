import {
  IconBrandAmazon, IconBrandApple, IconBrandDiscord, IconBrandFacebook, IconBrandInstagram,
  IconBrandLinkedin, IconBrandReddit, IconBrandSpotify, IconBrandTiktok, IconBrandX, IconBrandYoutube,
} from '@tabler/icons-react';

// Mêmes réseaux et même ordre que dans le menu de videobourse.fr
const SOCIAL = [
  { label: 'YouTube', href: 'https://www.youtube.com/user/VideoBoursefr', Icon: IconBrandYoutube },
  { label: 'Discord', href: 'https://discord.gg/FkUvPZfSzZ', Icon: IconBrandDiscord },
  { label: 'X', href: 'https://x.com/VideoBourse_fr', Icon: IconBrandX },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/fabien-labrousse-videobourse/', Icon: IconBrandLinkedin },
  { label: 'Instagram', href: 'https://www.instagram.com/videobourse/', Icon: IconBrandInstagram },
  { label: 'TikTok', href: 'https://www.tiktok.com/@videobourse', Icon: IconBrandTiktok },
  { label: 'Spotify', href: 'https://open.spotify.com/show/51H9jqkMabLNsMYcctrCuv', Icon: IconBrandSpotify },
  { label: 'Apple Podcasts', href: 'https://podcasts.apple.com/fr/podcast/bourse-trading-videobourse/id1605473093', Icon: IconBrandApple },
  { label: 'Amazon Music', href: 'https://music.amazon.fr/podcasts/3c4542cd-1895-485c-93bd-2c4e6246f337/videobourse-bourse-et-trading', Icon: IconBrandAmazon },
  { label: 'Reddit', href: 'https://www.reddit.com/r/videobourse/', Icon: IconBrandReddit },
  { label: 'Facebook', href: 'https://www.facebook.com/VideoBourse/', Icon: IconBrandFacebook },
];

export function SocialLinks({ className, size = 20, max }: { className: string; size?: number; max?: number }) {
  return (
    <span className={className}>
      {SOCIAL.slice(0, max).map(({ label, href, Icon }) => (
        <a key={label} href={href} target='_blank' rel='noopener' aria-label={`VideoBourse sur ${label}`} title={label}><Icon size={size} /></a>
      ))}
    </span>
  );
}
