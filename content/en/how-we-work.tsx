import Link from 'next/link';
import { PRICES, formatPrice } from '../../lib/pricing';
import '../method.css';

export default function PageContent(){return <div className="method">
<section data-reveal="" className="hero compact ruled">
<h1>Small steps.<br /><em>Visible progress.</em></h1>
<p>You always know who is doing the work, what comes next and what it costs to continue.</p></section>
<section data-reveal="" className="ruled process" aria-label="Six steps"><div>
<ol className="steps timeline">
<li><b>01</b><strong>Short discovery call</strong>
<p>We talk about the problem, the tools you use and what a good result looks like.</p></li>
<li><b>02</b><strong>Audit or scope, with a fixed plan</strong>
<p>For a new build we write the scope. For an existing project or AI system we audit it first. Either way you get a written plan and a fixed price for the next stage.</p></li>
<li><b>03</b><strong>A small first milestone</strong>
<p>We start with one useful piece, so you see it working before you commit to more.</p></li>
<li><b>04</b><strong>Build with regular demos</strong>
<p>Working software every two weeks, and a direct line to the person building it.</p></li>
<li><b>05</b><strong>Launch, documentation and training</strong>
<p>We launch with monitoring and alerts in place, write down how it works and train your team.</p></li>
<li><b>06</b><strong>Ongoing support</strong>
<p>If you want, the same team keeps it updated, secure and improving each month.</p></li></ol>
<p className="guarantee">First week risk-free: if the audit or scope week does not give you a useful plan, stop there and we waive the fee.</p></div></section>
<section data-reveal="" className="ruled pricing">
<h2>Ways to<br />start.</h2><div>
<label className="currency-label" htmlFor="currency">Display currency <select id="currency"><option>USD</option><option>EUR</option><option>GBP</option><option>AED</option><option>SAR</option><option>PKR</option></select></label><div className="price-lines">
<p><span>Audit or scope · fixed, 1 week</span><span dir="ltr" data-price="discovery">{formatPrice(PRICES.discovery, "USD")}</span></p>
<p><span>Product MVP · from</span><span dir="ltr" data-price="mvp">{formatPrice(PRICES.mvp, "USD")}</span></p>
<p><span>Ongoing development · per month, from</span><span dir="ltr" data-price="dedicated">{formatPrice(PRICES.dedicated, "USD")}</span></p>
<p><span>AI assistant proof of value · from</span><span dir="ltr" data-price="ragPoc">{formatPrice(PRICES.ragPoc, "USD")}</span></p>
<p><span>WordPress site · from</span><span dir="ltr" data-price="wordpress">{formatPrice(PRICES.wordpress, "USD")}</span></p>
<p><span>Advisory · per hour, from</span><span dir="ltr" data-price="hourly">{formatPrice(PRICES.hourly, "USD")}</span></p></div>
<p>Invoices follow agreed milestones. Currency and payment method are set in the proposal.</p></div></section>
<section data-reveal="" className="ruled faq">
<h2>Delivery, risk<br />and ownership.</h2><div>
<details><summary>What is included in the audit or scope week?</summary>
<p>Conversations with the people who make decisions, a review of any existing code, tools or data, and a written plan with risks and a fixed quote for the next stage.</p></details>
<details><summary>Can we stop after the first week?</summary>
<p>Yes. The output is yours to use. If the week did not produce a useful plan, our risk-free guarantee waives the discovery fee.</p></details>
<details><summary>How do fixed quotes handle unknowns?</summary>
<p>We write assumptions and exclusions alongside the quote. New information becomes a change request with a cost and schedule impact before work begins.</p></details>
<details><summary>How do you work across time zones?</summary>
<p>We agree a daily overlap window, share a short written update and demo working software every two weeks.</p></details>
<details><summary>Who owns source code and intellectual property?</summary>
<p>Your contract assigns project IP to you after payment. Work happens in your repository from day one.</p></details>
<details><summary>Can you start with an NDA?</summary>
<p>Yes. Ask for a mutual NDA before the first call; we will send it for review.</p></details>
<details><summary>Do you support existing software?</summary>
<p>Yes. We review the deploy path, tests and production risks, then define a safe, scoped change plan.</p></details>
<details><summary>What does support after launch look like?</summary>
<p>Choose a monthly care plan for updates, monitoring and new features. The people who built the system stay available.</p></details>
<details><summary>Can you work with our compliance team?</summary>
<p>Yes. We can document data flows, retention and access controls and support GDPR/DPA or HIPAA-oriented reviews. We do not claim certifications.</p></details>
<details><summary>How do payments work internationally?</summary>
<p>We agree currency and milestones in the proposal. Cross-border payment rails and tax treatment are confirmed before kickoff.</p></details></div></section>
<section data-reveal="" className="closing ruled"><div>
<h2>Start small.</h2>
<p>Leave with a plan, even if you decide to build it elsewhere.</p></div><div><Link className="button" href="/contact">Start a project ↗</Link></div></section></div>; }
