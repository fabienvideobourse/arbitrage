import { SocialLinks } from './social-links';

// Pied de page identique à celui de videobourse.fr
export function SiteFooter() {
  return (
    <footer className='vbs-footer'>
      <div className='vbs-footer-txt'>
        <div className='vbs-in'>
          <p>
            VideoBourse est le média des investisseurs et traders particuliers depuis 2007 : vidéos et webinaires avec des
            professionnels des marchés, <a href='https://videobourse.fr/forum-trading-bourse/'>forum de trading et de bourse</a>,{' '}
            <a href='https://videobourse.fr/comparatif/brokers'>comparatif des courtiers</a>,{' '}
            <a href='https://videobourse.fr/code-promo-broker/'>codes promo des courtiers</a> et{' '}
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
          <span>VideoBourse © 2007 - 2027. Tous droits réservés.</span>
          <SocialLinks className='vbs-social' />
        </div>
      </div>
    </footer>
  );
}
