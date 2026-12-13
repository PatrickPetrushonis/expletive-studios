const Contact = () => (
  <div className="content content--below-header">
    <div className="content__container">
      <div className="flex-row">
        <div className="col-xs-12 col-sm-6">
          <h3>Frequently Asked Questions</h3>

          <p className="color__primary-light--text marg-bottom-0">
            Q: When will Eidetus be released?
          </p>
          <p>
            A: There is no official release date for Eidetus yet, but we can assure you that we will
            release it as soon as it&apos;s ready.
          </p>

          <br />

          <p className="color__primary-light--text marg-bottom-0">Q: How can I play Eidetus now?</p>
          <p>
            A: We&apos;ll be opening up testing soon. Join our{' '}
            <a target="_blank" rel="noopener" href="/#newsletter">
              newsletter
            </a>{' '}
            to find out the moment we update.
          </p>

          <br />

          <p className="color__primary-light--text marg-bottom-0">
            Q: Are there any job opportunities at Expletive Studios?
          </p>
          <p>
            A: While we&apos;re always on the lookout for new talent, we are currently not offering
            employment or internships at Expletive Studios. Check back for job and internship
            opportunities as they open up.
          </p>

          <br />
        </div>

        <div className="col-xs-12 col-sm-6">
          <h3>Have a question for us at Expletive Studios?</h3>

          <p>
            Please fill in the following form to get in touch with us. For quick questions, try
            connecting with us{' '}
            <a target="_blank" rel="noopener" href="http://www.twitter.com/ExpletiveStudio">
              @ExpletiveStudio
            </a>{' '}
            on Twitter.
          </p>

          <form method="POST" action="//formspree.io/support@expletivestudios.com">
            <input type="email" name="_replyto" placeholder="email address" />
            <input type="hidden" name="_subject" value="Website contact" />
            <textarea name="message" placeholder="message" />
            <input type="text" name="_gotcha" className="hide" />
            <input type="submit" value="Send" className="button button--primary button--control" />
          </form>
        </div>
      </div>
    </div>
  </div>
);

export default Contact;
