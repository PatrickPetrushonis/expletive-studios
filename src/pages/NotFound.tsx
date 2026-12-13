import BreakoutGame from '../components/BreakoutGame';

// The game needs a mouse or keyboard: phones and tablets get the link home instead.
const isMobile = () =>
  /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

const NotFound = () => (
  <div className="content">
    <div className="content__container hide-on-mobile">
      <h3>
        Oops! Looks like you are lost! Please enjoy the game below. You will be redirected when it
        is over.
      </h3>
      {!isMobile() && <BreakoutGame />}
    </div>

    <div className="mobile-only">
      <h1>Oops! Looks like you are lost! Please head back with the back button or click below.</h1>
      <a href="/" className="button button--primary">
        Take me home
      </a>
    </div>
  </div>
);

export default NotFound;
