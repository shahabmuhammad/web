import { ChangeChoice } from '../../components/Analytics';
import { FALLBACK_EMAIL } from '../../lib/contact';
import '../method.css';
import '../privacy.css';

// Keep this page true: update it whenever the form, the hosting or any outside service changes.
export default function PageContent(){return <div className="method privacy">
<section className="hero compact ruled" data-reveal="">
<h1>Your details, <em>in plain words.</em></h1>
<p>What this website collects, where it goes and how to ask us about it.</p>
<p className="updated">Last updated <time dateTime="2026-12-25">December 25, 2026</time></p></section>
<section className="ruled" data-reveal="">
<h2>What you send us</h2><div>
<p>When you use the form on our contact page, we receive:</p>
<ul>
<li>your name and email address</li>
<li>what you need, your estimated budget and your message</li>
<li>the tools you use now, if you tell us</li>
<li>whether you want an NDA first</li>
</ul>
<p>We also record when your request arrived and give it a reference number. If you email us instead, we receive your email.</p></div></section>
<section className="ruled" data-reveal="">
<h2>What we use it for</h2><div>
<p>We use your details to read your request, reply to you by email and suggest a next step.</p></div></section>
<section className="ruled" data-reveal="">
<h2>Where it goes</h2><div>
<p>Your request is saved in a Google Sheet in our agency&apos;s Google account, and a copy is sent to our Gmail inbox. Two companies handle it for us:</p>
<ul>
<li><strong>Vercel</strong> hosts this website and passes your request on. Like any web host, it receives your IP address and basic browser details when you open a page. See <a href="https://vercel.com/legal/privacy-policy">Vercel&apos;s privacy policy</a>.</li>
<li><strong>Google</strong> stores the sheet and our email. See <a href="https://policies.google.com/privacy">Google&apos;s privacy policy</a>.</li>
</ul>
<p>Their servers may be in a different country from yours.</p></div></section>
<section className="ruled" data-reveal="">
<h2>Stopping spam</h2><div>
<p>When you send the form, our server checks how long the page was open and how many requests came from your IP address in the last ten minutes. Neither is saved with your request.</p></div></section>
<section className="ruled" id="cookies" data-reveal="">
<h2>Cookies and tracking</h2><div>
<p>We use <strong>PostHog</strong> to learn how people use this website. It stores the data on servers in the European Union. Nothing is sent to PostHog until you answer the cookie banner.</p>
<ul>
<li><strong>If you say yes,</strong> PostHog sets cookies so we can tell when the same browser comes back. We see the pages you open, how long you stay, what you click, where you came from, your browser type and approximate location. We may also watch a recording of your visit.</li>
<li><strong>If you say no,</strong> PostHog sets no cookies and records no video. We still count page views and clicks, without knowing who you are.</li>
</ul>
<p>On the contact form we see which fields were filled in and whether the form was sent. We never send PostHog what you type, and it is hidden in recordings. We have no advertising trackers. See <a href="https://posthog.com/privacy">PostHog&apos;s privacy policy</a>.</p>
<p><ChangeChoice/></p>
<p>If you change the currency on our Process page, your browser remembers that choice on your device. It is not sent to us.</p></div></section>
<section className="ruled" data-reveal="">
<h2>How long we keep it</h2><div>
<p>Requests are not deleted automatically. Yours stays in our sheet and inbox until we remove it.</p></div></section>
<section className="ruled" data-reveal="">
<h2>Your details, your say</h2><div>
<p>Email <a href={`mailto:${FALLBACK_EMAIL}`}>{FALLBACK_EMAIL}</a> to ask what we hold about you, or to have it corrected or deleted. Please write from the address you used, so we can find your request.</p>
<p>If this page changes, we will update the date at the top.</p></div></section></div>; }
