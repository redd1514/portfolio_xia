import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { email, eveningStudy, phone, sections, type Study } from '../data/portfolio';
import { Render } from './Views';
import { BrandMark } from './BrandMark';

function EmailContact() {
  const [feedback, setFeedback] = useState('');
  const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const address = useRef<HTMLAnchorElement>(null);
  useEffect(() => () => clearTimeout(reset.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setFeedback('Email copied');
    } catch {
      if (!address.current) return;
      const range = document.createRange();
      range.selectNodeContents(address.current);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      setFeedback('Email selected for copying');
    }
    clearTimeout(reset.current);
    reset.current = setTimeout(() => setFeedback(''), 3000);
  }

  return <div className="footer-channel">
    <dt>Email</dt>
    <dd>
      <a ref={address} href={'mailto:' + email}>{email}</a>
      <button type="button" className="copy-email" onClick={copyEmail} aria-label="Copy email address" title="Copy email address">
        <span className="copy-symbol" aria-hidden="true" />
      </button>
      <span role="status" className="copy-feedback">{feedback}</span>
    </dd>
  </div>;
}

type Props = { openStudy: (study: Study) => void; followLink: (event: MouseEvent<HTMLAnchorElement>) => void };

export function ContactFooter({ openStudy, followLink }: Props) {
  return <footer className="contact" id="contact" aria-labelledby="contact-title">
    <div className="shell">
      <div className="footer-spread">
        <div className="footer-invitation">
          <p className="eyebrow footer-kicker"><span aria-hidden="true" />Contact</p>
          <h2 id="contact-title">Let's talk<br/><em>architecture.</em></h2>
          <dl className="contact-channels">
            <EmailContact />
            <div className="footer-channel"><dt>Phone</dt><dd><a href={phone.href}>{phone.label}</a></dd></div>
          </dl>
        </div>
        <button className="footer-study" type="button" onClick={() => openStudy(eveningStudy)}
          aria-label="Open Daylight & dusk residential study">
          <span className="footer-photo" data-parallax><span className="image-layer">
            <Render view={eveningStudy.views[0]} sizes="(max-width: 759px) 100vw, 45vw" />
          </span></span>
          <span className="footer-plate-caption"><span className="plate-title">Daylight <i>&amp;</i> dusk</span>
            <span className="plate-action">View study <span aria-hidden="true">+</span></span></span>
        </button>
      </div>
      <div className="footer-rule" aria-hidden="true" />
      <div className="footer-directory">
        <div className="footer-identity"><BrandMark /><div>
          <strong>Xiannele Mykaela A. Bermejo</strong><span>Quezon City, Philippines</span>
        </div></div>
        <nav aria-label="Footer navigation"><h3>Sections</h3><ul>
          {sections.map(section => <li key={section.id}><a href={'#' + section.id} onClick={followLink}>{section.fullName}</a></li>)}
          <li><a href="#contact" onClick={followLink}>Contact</a></li>
        </ul></nav>
        <a className="back-top" href="#top" onClick={followLink}>Back to top <span aria-hidden="true" className="up-chevron" /></a>
      </div>
    </div>
  </footer>;
}
