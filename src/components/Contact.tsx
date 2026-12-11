import { event } from "../content";
import { InquiryForm } from "./InquiryForm";

/** The inquiry form, in morning light at the end of the page. */
export function Contact({ interest }: { interest: string | null }) {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact__grid">
        <div data-rise="left">
          <h2 id="contact-title">Let's talk.</h2>
          <p className="sub contact__lede">
            Tell us a bit about your company and what you'd like to do at HooHacks. Our sponsorship team will get back to you by email.
          </p>
          <p className="contact__meta">
            Prefer email? <a href={`mailto:${event.email}`}>{event.email}</a>
          </p>
        </div>
        <div data-rise="right" data-i="1">
          <InquiryForm interest={interest} />
        </div>
      </div>
    </section>
  );
}
