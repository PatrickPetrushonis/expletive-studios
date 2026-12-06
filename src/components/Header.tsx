import { useCallback, useState } from 'react'
import { useHeaderReveal } from '../hooks/useHeaderReveal'

// Mirrors $small-screen in styles/utilities/_variables.scss.
const MOBILE_MAX_WIDTH = 767

const Header = () => {
  const [open, setOpen] = useState(false)
  const closeNav = useCallback(() => setOpen(false), [])
  const [headerRef, placement] = useHeaderReveal(closeNav)

  return (
    <div ref={headerRef} className="header">
      {placement && (
        <style id="header-placement-style">
          {`@media (max-width: ${MOBILE_MAX_WIDTH}px) { .header { position: ${placement.position}; top: ${placement.top}px; } }`}
        </style>
      )}
      <h1 className="header__logo">
        <a href="/">
          expletive|<span className="color__primary-light--text bold">studios</span>
        </a>
      </h1>

      <div className="nav__container">
        <div className="nav__toggle">
          <input
            className="nav__toggle-switch"
            type="checkbox"
            name="nav-toggle"
            aria-label="Toggle the menu"
            aria-expanded={open}
            checked={open}
            onChange={(event) => setOpen(event.target.checked)}
          />
          <span className="nav__toggle-icon" />
        </div>
        {/* The items are separated by a space, as the original's markup separated them: inline-block
            items render it as a gap. */}
        <ul className={open ? 'nav__menu is-open' : 'nav__menu'}>
          <li>
            <a href="https://www.eidetus.com" className="button">
              Eidetus
            </a>
          </li>
          {' '}
          <li>
            <a href="/#newsletter">Newsletter</a>
          </li>
          {' '}
          <li>
            <a href="/#team">Team</a>
          </li>
          {' '}
          <li>
            <a href="/contact">Contact</a>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Header
