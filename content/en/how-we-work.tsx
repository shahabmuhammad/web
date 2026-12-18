import Link from 'next/link';
import { PRICES, formatPrice } from '../../lib/pricing';
import '../method.css';

export default function PageContent(){return <div className="method">
<section data-reveal="" className="hero compact ruled">
<p className="eyebrow">HOW WE WORK / CLEAR BEFORE CLEVER</p><h1>Small commitments.<br /><em>Visible progress.</em></h1>
<p>You know who is doing the work, what the next decision is and what it costs to continue.</p></section>
<section data-reveal="" className="ruled process">
<aside className="side-panel">
<p className="section-no">§01 / FIVE STEPS</p></aside><div>
<ol className="steps timeline">
<li><b>01</b><strong>Discovery week</strong>
<p>Understand users, constraints and risk. The output is a written scope and decision log.</p></li>
<li><b>02</b><strong>Fixed quote</strong>
<p>Price the scoped milestones and list assumptions before implementation.</p></li>
<li><b>03</b><strong>Two-week sprints</strong>
<p>Review code and working software with a direct line to the engineer.</p></li>
<li><b>04</b><strong>Launch</strong>
<p>Prepare runbooks, alerts, rollback and ownership handoff.</p></li>
<li><b>05</b><strong>Support</strong>
<p>Keep system context with the builders who shipped it.</p></li></ol>
<p className="guarantee">First week risk-free: if discovery does not give you a useful plan, stop there. We waive the discovery fee.</p></div></section>
<section data-reveal="" className="ruled pricing">
<aside className="side-panel">
<p className="section-no">§02 / ENGAGEMENTS</p></aside><div>
<h2>Choose the shape<br />that fits the risk.</h2>
<label className="currency-label" htmlFor="currency">Display currency <select id="currency"><option>USD</option><option>EUR</option><option>GBP</option><option>AED</option><option>SAR</option><option>PKR</option></select></label><div className="price-lines">
<p><span>Discovery · fixed, 1 week</span><span dir="ltr" data-price="discovery">{formatPrice(PRICES.discovery, "USD")}</span></p>
<p><span>Product MVP · from</span><span dir="ltr" data-price="mvp">{formatPrice(PRICES.mvp, "USD")}</span></p>
<p><span>Dedicated engineer · per month, from</span><span dir="ltr" data-price="dedicated">{formatPrice(PRICES.dedicated, "USD")}</span></p>
<p><span>RAG proof of value · from</span><span dir="ltr" data-price="ragPoc">{formatPrice(PRICES.ragPoc, "USD")}</span></p>
<p><span>WordPress site · from</span><span dir="ltr" data-price="wordpress">{formatPrice(PRICES.wordpress, "USD")}</span></p>
<p><span>Advisory · per hour, from</span><span dir="ltr" data-price="hourly">{formatPrice(PRICES.hourly, "USD")}</span></p></div>
<p>Invoices follow agreed milestones. Currency and payment method are set in the proposal.</p></div></section>
<section data-reveal="" className="ruled faq">
<aside className="side-panel">
<p className="section-no">§03 / FAQ</p></aside><div>
<h2>Delivery, risk<br />and ownership.</h2>
<details><summary>What is included in the discovery week?</summary>
<p>Interviews with the decision makers, a review of relevant code or data, a written scope, risks and a fixed quote for the next phase.</p></details>
<details><summary>Can we stop after discovery?</summary>
<p>Yes. The output is yours to use. If the week did not produce a useful plan, our risk-free guarantee waives the discovery fee.</p></details>
<details><summary>How do fixed quotes handle unknowns?</summary>
<p>We write assumptions and exclusions alongside the quote. New information becomes a change request with a cost and schedule impact before work begins.</p></details>
<details><summary>How do two-week sprints work across time zones?</summary>
<p>We agree a daily overlap window, share a short written update and demo working software at each sprint boundary.</p></details>
<details><summary>Who owns source code and intellectual property?</summary>
<p>Your contract assigns project IP to you after payment. Work happens in your repository from day one.</p></details>
<details><summary>Can you start with an NDA?</summary>
<p>Yes. Ask for a mutual NDA before the first call; we will send it for review.</p></details>
<details><summary>Do you support existing software?</summary>
<p>Yes. We review the deploy path, tests and production risks, then define a safe, scoped change plan.</p></details>
<details><summary>What does support after launch look like?</summary>
<p>Choose a monthly allocation or a response-time support plan. The engineers who built the system remain available.</p></details>
<details><summary>Can you work with our compliance team?</summary>
<p>Yes. We can document data flows, retention and access controls and support GDPR/DPA or HIPAA-oriented reviews. We do not claim certifications.</p></details>
<details><summary>How do payments work internationally?</summary>
<p>We agree currency and milestones in the proposal. Cross-border payment rails and tax treatment are confirmed before kickoff.</p></details></div></section>
<section data-reveal="" className="closing ruled"><div>
<h2>Start with one week.</h2>
<p>Leave with a plan, even if you decide to build it elsewhere.</p></div><div><Link className="button" href="/contact">Request a discovery week ↗</Link></div></section></div>; }
