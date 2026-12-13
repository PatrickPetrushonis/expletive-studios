// Mailchimp sign-up form. It is rendered hidden and its markup is copied into the modal
// (utils/modal.ts), so it holds no state and no event handlers.
const NewsletterForm = () => (
  <div className="hide" data-modal-content="newsletter-modal">
    <h3 className="text-center text-upper marg-bottom-4">Sign up for our newsletter</h3>

    <form
      action="//expletivestudios.us15.list-manage.com/subscribe/post?u=2e07229fedd317f43de1a7336&amp;id=9132aaa9b3"
      method="post"
      name="mc-embedded-subscribe-form"
      target="_blank"
      noValidate
    >
      <input
        type="email"
        defaultValue=""
        name="EMAIL"
        placeholder="email address"
        required
        size={35}
      />
      <div className="newsletter__honeypot" aria-hidden="true">
        <input
          type="text"
          name="b_2e07229fedd317f43de1a7336_9132aaa9b3"
          tabIndex={-1}
          defaultValue=""
        />
      </div>
      {'   '}
      <input type="submit" value="Sign-up" name="subscribe" className="button button--primary button--control button--full-width" />
    </form>
  </div>
);

export default NewsletterForm;
