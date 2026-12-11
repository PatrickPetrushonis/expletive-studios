import { Fragment } from 'react';

const LINKS = [
  {
    href: 'http://www.facebook.com/expletivestudios',
    icon: '/img/icon-social-facebook.png',
    label: 'Facebook',
  },
  {
    href: 'http://www.instagram.com/expletivestudios',
    icon: '/img/icon-social-instagram.png',
    label: 'Instagram',
  },
  {
    href: 'http://www.twitter.com/ExpletiveStudio',
    icon: '/img/icon-social-twitter.png',
    label: 'Twitter',
  },
];

// The icons are separated by a space, as the original's markup separated them: inline-block
// items render it as a gap.
const SocialLinks = () => (
  <div className="marg-bottom-2 text-center">
    <ul className="social__list">
      {LINKS.map(({ href, icon, label }, index) => (
        <Fragment key={href}>
          {index > 0 && ' '}
          <li>
            <a className="social__link" target="_blank" rel="noopener" href={href}>
              <img src={icon} alt={label} />
            </a>
          </li>
        </Fragment>
      ))}
    </ul>
  </div>
);

export default SocialLinks;
