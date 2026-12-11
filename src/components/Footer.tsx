import type { Ref } from 'react';

const YEAR = new Date().getFullYear();

type FooterProps = {
  ref?: Ref<HTMLDivElement>;
};

const Footer = ({ ref }: FooterProps) => (
  <div className="footer" ref={ref}>
    <div>
      <small className="text-upper">
        © <span>{YEAR}</span>{' '}
        <a href="/" target="_blank" rel="noopener noreferrer">
          Expletive Studios
        </a>
        . All rights reserved.
      </small>
    </div>
  </div>
);

export default Footer;
