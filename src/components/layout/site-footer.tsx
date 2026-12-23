import {
  IconBrandAmazon, IconBrandApple, IconBrandDiscord, IconBrandFacebook, IconBrandInstagram,
  IconBrandLinkedin, IconBrandReddit, IconBrandSpotify, IconBrandTiktok, IconBrandTwitter, IconBrandYoutube,
} from '@tabler/icons-react';

// Pied de page identique à celui de videobourse.fr
const SOCIAL = [
  { label: 'YouTube', href: 'https://www.youtube.com/user/VideoBoursefr', Icon: IconBrandYoutube },
  { label: 'Discord', href: 'https://discord.gg/FkUvPZfSzZ', Icon: IconBrandDiscord },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/fabien-labrousse-videobourse/', Icon: IconBrandLinkedin },
  { label: 'Twitter', href: 'https://twitter.com/VideoBourse_fr', Icon: IconBrandTwitter },
  { label: 'Spotify', href: 'https://open.spotify.com/show/51H9jqkMabLNsMYcctrCuv', Icon: IconBrandSpotify },
  { label: 'Apple Podcasts', href: 'https://podcasts.apple.com/fr/podcast/bourse-trading-videobourse/id1605473093', Icon: IconBrandApple },
  { label: 'TikTok', href: 'https://www.tiktok.com/@videobourse', Icon: IconBrandTiktok },
  { label: 'Amazon Music', href: 'https://music.amazon.fr/podcasts/3c4542cd-1895-485c-93bd-2c4e6246f337/videobourse-bourse-et-trading', Icon: IconBrandAmazon },
  { label: 'Reddit', href: 'https://www.reddit.com/r/videobourse/', Icon: IconBrandReddit },
  { label: 'Facebook', href: 'https://www.facebook.com/VideoBourse/', Icon: IconBrandFacebook },
  { label: 'Instagram', href: 'https://www.instagram.com/videobourse/', Icon: IconBrandInstagram },
];

export function SiteFooter() {
  return (
    <footer className='vbs-footer'>
      <div className='vbs-footer-txt'>
        <div className='vbs-in'>
          <p>
            VideoBourse est le média des investisseurs et traders particuliers depuis 2007 : vidéos et webinaires avec des
            professionnels des marchés, <a href='https://videobourse.fr/forum-trading-bourse/'>forum de trading et de bourse</a>,{' '}
            <a href='https://videobourse.fr/comparatif/'>comparatif des courtiers</a> et{' '}
            <a href='https://videobourse.fr/formation-bourse-trading/'>formation gratuite au trading</a>. Actions, indices, Forex,
            cryptomonnaies, matières premières, options et futures : analyse technique et fondamentale, stratégies de trading et
            d&apos;investissement, trading automatique et intelligence artificielle, dans un esprit d&apos;échange entre les membres de
            la communauté.
          </p>
          <p>
            Avertissement sur les risques : les instruments financiers à effet de levier (CFD, Forex, options, futures) présentent un
            risque élevé de perte rapide, qui peut dépasser l&apos;investissement initial pour certains d&apos;entre eux. Ils
            s&apos;adressent à des investisseurs avertis, capables d&apos;évaluer et de supporter ces risques. Les contenus de
            VideoBourse sont proposés à titre informatif et pédagogique et ne constituent pas un conseil en investissement. Certains
            liens vers des courtiers sont des liens partenaires.
          </p>
          <p className='vbs-center'>
            VideoBourse.fr © 2007 - 2027 · Site français |{' '}
            <a href='https://videobourse.fr/qui-sommes-nous-presentation/'>Qui sommes-nous ?</a> |{' '}
            <a href='https://videobourse.fr/contact-videobourse/'>Nous contacter</a> |{' '}
            <a href='https://videobourse.fr/annonceurs/'>Devenir annonceur</a>
          </p>
        </div>
      </div>
      <div className='vbs-footer-bar'>
        <div className='vbs-in'>
          <span>VideoBourse © 2007 - 2026. Tous droits réservés.</span>
          <span className='vbs-social'>
            {SOCIAL.map(({ label, href, Icon }) => (
              <a key={label} href={href} target='_blank' rel='noopener' aria-label={label} title={label}><Icon size={20} /></a>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
