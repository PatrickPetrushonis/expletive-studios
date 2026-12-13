import DiscordLink from '../components/DiscordLink';
import NewsletterForm from '../components/NewsletterForm';
import SocialLinks from '../components/SocialLinks';
import TeamCard from '../components/TeamCard';
import { openModal } from '../utils/modal';
import { scrollToAnchor } from '../utils/scroll';

const TEAM = [
  {
    name: 'Alex Kintner',
    role: 'Art & Animation',
    image: '/img/Portrait-Alex.jpg',
    game: "Oddworld: Stranger's Wrath",
  },
  {
    name: 'Joe Faiella',
    role: 'Community & Design',
    image: '/img/Portrait-Placeholder.jpg',
    game: 'Dota 2',
  },
  {
    name: 'Pat Petrushonis',
    role: 'Gameplay & Systems',
    image: '/img/Portrait-Patrick.jpg',
    game: 'Armored Core',
  },
  {
    name: 'Max Kintner',
    role: 'Sound & Music',
    image: '/img/Portrait-Max.jpg',
    game: 'Deadly Premonition',
  },
  {
    name: 'Bea Schuster',
    role: 'Narration & Story',
    image: '/img/Portrait-Placeholder.jpg',
    game: 'Zelda: Breath of the Wild',
  },
];

const Home = () => (
  <div className="content">
    <div className="banner">
      <div className="banner__hero--image" />

      <div className="banner__overlay">
        <div className="banner__inner">
          <h1>
            expletive|<span className="color__primary-light--text bold">studios</span>
          </h1>
        </div>

        <div className="banner__overlay--button-container">
          <div className="button__icon--container">
            <a
              className="button__icon"
              href="#intro"
              onClick={scrollToAnchor}
              aria-label="Scroll down"
            >
              <i className="button__icon--down-caret" />
            </a>
            <span className="button__icon--animation" />
          </div>
        </div>
      </div>
    </div>

    <div className="banner__full-width banner__full-width--alt">
      <div id="intro" className="content__container content__container--narrow">
        <p className="text-center">
          At Expletive Studios, we&apos;re a little <b>!%£@?&amp;#</b> indie with big{' '}
          <b>!%£@?&amp;#</b> dreams. Founded around a kitchen table with a lot of coffee; we started
          out as a bunch of friends with an idea to make a game. A game that would be the spiritual
          successor of sorts to some of our favorites with tastely unique and memorable additions.
          Fast-forward years of concepting and garnering experience, pursing higher education and
          complementary career paths, all the while making consistent progress.
        </p>
      </div>
    </div>

    <div className="banner__full-width">
      <div className="content__container content__container--narrow">
        <div className="flex-row">
          <div className="col-md-3">
            <a className="content__brand link__brand marg-bottom-2" href="https://playeidetus.com">
              <img src="/img/branding-eidetus.jpg" alt="Eidetus" />
            </a>
          </div>
          <div className="col-md-9">
            <p className="text-center">
              Eidetus is a third-person shooter meets collectible card game set in a dystopian
              sci-fi landscape. Play as a Psypher channeling memories through psychic power while
              drawing from the deck of abilities you’ve assembled to defeat your opponents.
            </p>

            <div className="text-center">
              <h3 className="marg-bottom-2 text-center text-upper">Coming soon to</h3>

              <a
                className="button button--image"
                href="https://store.steampowered.com/app/681710/Eidetus/"
                target="_blank"
                rel="noopener"
              >
                <img src="/img/branding-steam-light.jpg" alt="Steam" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="banner__full-width banner__full-width--alt">
      <div id="team" className="content__container">
        <h2 className="text-center text-upper">
          <strong>Team</strong>
        </h2>

        <div className="flex-row cards">
          {TEAM.map((member) => (
            <TeamCard key={member.name} {...member} />
          ))}
        </div>
      </div>
    </div>

    <div id="newsletter" className="content__anchor">
      <div className="content__container">
        <h2 className="text-upper text-center">
          <strong>Get Connected</strong>
        </h2>

        <div className="text-center">
          <a
            className="button button--primary button--control"
            role="button"
            tabIndex={0}
            onClick={() => openModal('newsletter-modal')}
            onKeyDown={(event) => event.key === 'Enter' && openModal('newsletter-modal')}
          >
            Join our newsletter
          </a>
        </div>

        <NewsletterForm />

        <p className="text-center">
          Use the below link to join our growing community on Discord. We&apos;ll also be
          occasionally pulling from the audience for exclusive playtests.
        </p>

        <DiscordLink />

        <p className="text-center">
          Don&apos;t forget to follow <strong>@ExpletiveStudios</strong> on all social media for the
          latest updates on our upcoming game.
        </p>

        <SocialLinks />
      </div>
    </div>
  </div>
);

export default Home;
