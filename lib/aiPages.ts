import { PRICES, formatPrice } from './pricing';
import type { QA } from '../components/blocks';

// One page for each AI service, under /ai-solutions. The service facts (what is included, who it suits, the example)
// come from lib/services.ts, so they are written once. Prices come from lib/pricing.ts.
export type AiPage = {
  id: string; slug: string;
  title: string; description: string;
  heading: string; accent: string; answer: string;
  flowLabel: string; flow: [string, string][];
  needs: string[]; simpler: [string, string][];
  cost: string; faq: QA[];
  /** Pages the answers rely on, as [name, address], and the day the page last changed. */
  sources?: [string, string][]; updated?: string;
};

const audit = formatPrice(PRICES.discovery), assistant = formatPrice(PRICES.ragPoc), monthly = formatPrice(PRICES.dedicated);
const start = `The first stage is an audit or scope at a fixed ${audit}. It takes one week and ends with a written plan and a fixed quote for the next stage.`;
const assistantCost = `${start} A first working AI assistant, tested on your own content, starts from ${assistant}. If you want us to keep improving it, ongoing development starts from ${monthly} a month.`;
const projectCost = `${start} What the build costs depends on how many tools and exceptions are involved, so we quote it after that week. If you want us to keep improving it, ongoing development starts from ${monthly} a month.`;

export const aiPages: AiPage[] = [
  {
    id: 'chat-assistants', slug: 'ai-chat-assistants',
    title: 'AI Chat Assistants for Websites and WhatsApp | AISRTIX',
    description: 'An AI assistant that answers customers on your website or WhatsApp from your own content, and hands over to a person. How it works and what it costs.',
    heading: 'AI chat assistants that answer', accent: 'from your own content.',
    answer: 'An AI chat assistant replies to customers on your website or WhatsApp, using your own pages, policies and documents. It handles the common questions at any hour and passes the rest to a person, with the conversation attached.',
    flowLabel: 'How an AI chat assistant answers a customer',
    flow: [
      ['Customer asks', 'On your website or a messaging app, at any hour.'],
      ['Assistant looks it up', 'In your pages, policies and documents.'],
      ['Customer gets an answer', 'Or the status of an order or booking, if it is connected to that system.'],
      ['Unsure? A person steps in', 'With the whole conversation in front of them.'],
      ['Answers improve', 'Conversations are reviewed each week.'],
    ],
    needs: ['Your pages, policies and product information', 'Real questions customers have asked you', 'A person or inbox to receive handovers', 'Access to your order or booking system, if it should look things up'],
    simpler: [
      ['You get a few questions a week', 'A clear questions page on your website may do the job.'],
      ['Your policies are not written down', 'Write them first. An assistant can only be as good as the content behind it.'],
      ['Most messages are complaints', 'Those need a person. An assistant should pass them on, not handle them.'],
    ],
    cost: assistantCost,
    faq: [
      ['How much does an AI chat assistant cost?', assistantCost],
      ['Can the assistant make things up?', 'AI can be wrong, so we design for it. The assistant answers from your content, says so when it does not know, and is tested on real questions before launch. Anything it should not handle goes to a person.'],
      ['Does it work on WhatsApp?', 'Yes. WhatsApp has its own rules and charges for businesses that message customers through software, and we check how they apply to you before we quote.'],
      ['What does WhatsApp charge for replies?', 'WhatsApp bills this separately from our work. Replies sent through its business platform are charged per message after the first 1,000 a month for each phone number, and the rate depends on the country. Meta publishes the current rates.'],
      ['Should we use WhatsApp’s own AI agent instead?', 'For simple questions, try it first. Meta Business Agent learns from your website, Facebook Page and past chats. It is not offered in every country, and Meta leaves out some industries, such as health and finance. A custom assistant makes sense when you also need it on your website, or when it has to follow your own approval steps.'],
      ['Will it replace our support team?', 'No. It takes the repeated questions, so your team has time for the conversations that need judgement.'],
    ],
    sources: [
      ['WhatsApp pricing, Meta', 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing'],
      ['Meta Business Agent, WhatsApp', 'https://whatsappbusiness.com/products/business-app-ai-agent/'],
      ['Who can use Meta Business Agent, Meta', 'https://developers.facebook.com/documentation/meta-business-agent/overview'],
    ],
    updated: '2026-12-29',
  },
  {
    id: 'workflow-automation', slug: 'workflow-automation',
    title: 'AI Workflow Automation for Businesses | AISRTIX',
    description: 'Stop retyping data between email, documents, spreadsheets and business tools. Which jobs to automate first, how to work out the saving, and what it costs.',
    heading: 'Workflow automation that', accent: 'removes repeat work.',
    answer: 'Workflow automation moves information between your email, documents, spreadsheets and business tools, so nobody has to retype it. AI does the steps that need reading, sorting or drafting, and a person checks anything uncertain.',
    flowLabel: 'How an automated workflow runs',
    flow: [
      ['Something arrives', 'An email, a form, a file or an order.'],
      ['The details are read', 'AI picks out what matters, such as a name, date or amount.'],
      ['They are checked', 'Against the rules you set.'],
      ['Your tools are updated', 'Spreadsheet, CRM, accounts or team chat.'],
      ['Exceptions wait', 'For a person to decide.'],
    ],
    needs: ['The steps as your team does them today', 'A few real examples, including the awkward ones', 'Access to the tools involved', 'Someone who can decide what happens to exceptions'],
    simpler: [
      ['The job is rare', 'If it takes ten minutes once a month, automating it is unlikely to pay back.'],
      ['Your tools already connect', 'Many tools have a built-in link to each other. If yours do, we will tell you to use it.'],
      ['The process keeps changing', 'Settle the steps first, then automate them.'],
    ],
    cost: projectCost,
    faq: [
      ['Which jobs should we automate first?', 'Look for a job that happens often, follows clear rules, starts from something digital and is easy to check. Copying details from emails into a spreadsheet is a common first one.'],
      ['How do we work out what we would save?', 'Multiply how often the job is done by how long it takes. A six minute job done 40 times a week is four hours a week. Compare the cost of those hours with the cost of building and running the automation, and allow for the time people still spend checking.'],
      ['How much does workflow automation cost?', projectCost],
      ['Could we build it ourselves in Zapier or Make?', 'Often, yes. If they cover your tools and the steps are simple, that is a good first try. Check the running cost too: Zapier counts most actions as a task, and each plan includes a set number a month. Bring us in when a step needs judgement, a tool has no ready connection, or a missed step would cost you.'],
      ['What is the difference between workflow automation and an AI agent?', 'A workflow follows the same steps every time. An AI agent decides which step to take next, within limits you set. If the steps are always the same, a workflow is usually simpler and cheaper to run.'],
      ['What happens when a step fails?', 'Your team gets an alert. We build in retries and error handling, so a failed step is noticed and fixed instead of being found weeks later.'],
    ],
    sources: [['What counts as a task, Zapier', 'https://zapier.com/blog/what-is-a-task-in-zapier/']],
    updated: '2026-12-29',
  },
  {
    id: 'sales-agents', slug: 'ai-sales-agents',
    title: 'AI Sales Agents for Lead Follow-Up and CRM | AISRTIX',
    description: 'An AI agent that answers new enquiries, asks your qualifying questions, books meetings and keeps your CRM up to date. How it works and what it costs.',
    heading: 'AI sales agents that', accent: 'answer, qualify and book.',
    answer: 'An AI sales agent replies to new enquiries, asks the questions you set, offers a meeting time and writes the details into your CRM. Your team approves the follow-up messages before they are sent.',
    flowLabel: 'How an AI sales agent handles a new enquiry',
    flow: [
      ['Enquiry arrives', 'From your website, email or WhatsApp, at any hour.'],
      ['Agent qualifies', 'Asks the questions you set, such as budget and timing.'],
      ['Meeting booked', 'Offers free slots and books one into your calendar.'],
      ['CRM updated', 'Creates the contact with notes from the conversation.'],
      ['Person approves', 'Your team checks the follow-up message before it is sent.'],
    ],
    needs: ['The questions you ask every new lead', 'What makes a lead a good fit, and what rules one out', 'Access to your calendar and CRM', 'Examples of follow-up messages in your own voice'],
    simpler: [
      ['You get a few leads and reply the same day', 'A contact form with an email alert may be enough.'],
      ['Your CRM is full of duplicates', 'Clean it first, or the agent will add to the mess.'],
      ['Every sale needs a long conversation', 'Let the agent book the call, and keep the selling with people.'],
    ],
    cost: projectCost,
    faq: [
      ['Which CRMs can it work with?', 'CRMs that offer an API, which is a way for software to talk to other software. HubSpot, Salesforce and Zoho all do. If yours is less common, we check it before we quote.'],
      ['Can our CRM’s own AI do this?', 'Perhaps, so check there first. HubSpot, for example, sells AI agents that answer customers and qualify prospects, and charges by result. A custom agent makes more sense when an enquiry has to pass through several tools, or when your CRM has no such feature.'],
      ['Does it send messages without us?', 'Not unless you decide it should. By default a person approves follow-up messages, and you choose which ones, if any, can go out on their own.'],
      ['Should customers know they are talking to AI?', 'We suggest saying so at the start of the conversation. It is honest, some places require it, and people can still ask for a person.'],
      ['How much does an AI sales agent cost?', projectCost],
    ],
    sources: [['How HubSpot charges for its AI agents, HubSpot', 'https://www.hubspot.com/company-news/hubspots-customer-agent-and-prospecting-agent-now-you-pay-when-the-task-is-complete']],
    updated: '2026-12-29',
  },
  {
    id: 'knowledge-assistants', slug: 'document-and-knowledge-assistants',
    title: 'AI Document and Knowledge Assistants | AISRTIX',
    description: 'Ask questions of your own company files and see the source, or pull the details out of invoices, receipts and forms. How it works and what it costs.',
    heading: 'AI that finds answers', accent: 'in your company files.',
    answer: 'A knowledge assistant answers staff questions from your own files and shows where each answer came from. The same approach can read invoices, receipts and forms, and put the details into your systems.',
    flowLabel: 'How a knowledge assistant answers a question',
    flow: [
      ['Someone asks', 'In plain words, such as “what is our refund policy for corporate clients?”'],
      ['It checks access', 'People only get answers from files they are allowed to see.'],
      ['It finds the passage', 'In your own documents.'],
      ['It answers with the source', 'So anyone can open the document and check.'],
    ],
    needs: ['The files it should use, and the ones it should not', 'Who is allowed to see what', 'Questions your staff ask most', 'Sample invoices or forms, if it should read those too'],
    simpler: [
      ['You have a handful of documents', 'A tidy shared folder with clear names may be enough.'],
      ['Your files contradict each other', 'Decide which version is right first, or the answers will conflict too.'],
      ['Every invoice has the same layout', 'A basic template reader may do it without AI.'],
    ],
    cost: assistantCost,
    faq: [
      ['Who can see our documents?', 'Only the people you allow. We set access rules, work in your accounts where possible and agree how data is stored and used before work starts. We can sign an NDA before you share anything.'],
      ['Can we use ChatGPT for this instead?', 'If your files are in tools it connects to, such as Google Drive or SharePoint, try that first. ChatGPT’s business plans can answer from company files, show the source and respect who may see what. A custom assistant makes sense when your files are in other systems, when it should enter details into your software, or when customers will use it too.'],
      ['Can it read scanned invoices?', 'Often, if the scan is clear. We test it on your own samples, and anything it cannot read with confidence goes to a person.'],
      ['What happens when a document changes?', 'The assistant is updated when your documents change, so it does not keep answering from the old version.'],
      ['How much does a knowledge assistant cost?', assistantCost],
    ],
    sources: [['Company knowledge in ChatGPT, OpenAI', 'https://openai.com/index/introducing-company-knowledge/']],
    updated: '2026-12-29',
  },
  {
    id: 'multi-agent', slug: 'multi-agent-systems',
    title: 'Custom AI Agents and Multi-Agent Systems | AISRTIX',
    description: 'Several AI agents that each do one job in a longer process, with approvals, logs and monitoring. When you need more than one, and what it costs.',
    heading: 'Custom AI agents for', accent: 'longer processes.',
    answer: 'A multi-agent system splits a long process between several AI agents that each do one job, such as reading an order, checking stock or drafting a purchase order. A person approves the important steps, and every action is logged.',
    flowLabel: 'Example: how several agents handle a supplier order',
    flow: [
      ['First agent reads', 'It takes the details from the supplier order.'],
      ['Second agent checks', 'It compares them with your stock.'],
      ['Third agent drafts', 'It prepares the purchase order.'],
      ['Manager approves', 'Nothing is sent before that.'],
      ['Every step is logged', 'So you can see what was done and why.'],
    ],
    needs: ['A map of the process, including who decides what', 'Access to the systems each step touches', 'The steps that must always wait for a person', 'Past examples to test against'],
    simpler: [
      ['One agent can do the whole job', 'Fewer agents are easier to test and cheaper to run. We start with one where we can.'],
      ['The steps never vary', 'A plain workflow is more predictable than an agent.'],
      ['Nobody owns the process', 'Agree who is responsible for the result before automating it.'],
    ],
    cost: projectCost,
    faq: [
      ['When do you need more than one AI agent?', 'When the work splits into jobs that need different tools, access or checks. If one agent can do it reliably, one is better.'],
      ['How do you keep agents under control?', 'Each agent can only use the tools and data its job needs. Important actions wait for approval, every step is logged, and your team gets an alert if something fails.'],
      ['Can we start with one part of the process?', 'Yes, and we suggest it. We start with one useful step, so you see it working before you commit to the rest.'],
      ['How much does a custom AI agent cost?', projectCost],
    ],
  },
  {
    id: 'ai-repair', slug: 'ai-audit-and-repair',
    title: 'Fix a Broken AI Chatbot or Automation | AISRTIX',
    description: 'An AI chatbot that makes things up, or an automation that keeps failing? Common causes, how an audit works, and when to repair instead of rebuild.',
    heading: 'Fix an AI chatbot or automation', accent: 'that keeps failing.',
    answer: 'If your AI gives wrong answers, breaks often or was never finished, we audit it and give you a written list of the problems, the fixes and what they will take. You can then decide to repair it, rebuild it or stop.',
    flowLabel: 'How an AI audit and repair works',
    flow: [
      ['You show us the problem', 'With real examples of what goes wrong.'],
      ['We audit it', 'Content, instructions, connections and error handling.'],
      ['You get a written list', 'Problems, fixes and a fixed quote.'],
      ['We fix and test', 'Against your real examples.'],
      ['We hand it over', 'With notes, so your team understands it.'],
    ],
    needs: ['Examples of wrong answers or failed runs', 'Access to the system and its settings', 'The content or data it works from', 'What a correct result should look like'],
    simpler: [
      ['It fails on one kind of question', 'Correcting the source content may fix it without any code.'],
      ['Nobody uses it', 'Find out why first. The best fix may be switching it off.'],
      ['The tool has a known fault', 'If the maker is already fixing it, waiting can be cheaper.'],
    ],
    cost: projectCost,
    faq: [
      ['Why does an AI chatbot give wrong answers?', 'Common causes are missing or outdated source content, instructions that are too vague, a search step that picks the wrong passage, and no testing on real questions. The audit shows which of these applies to yours.'],
      ['Can you fix something another team built?', 'Yes. We start with an audit of the code and the setup, then tell you what works, what is broken and what it will take.'],
      ['Is it better to repair or rebuild?', 'Repair when the foundations are sound and the problems are in the content, instructions or checks. Rebuild when fixes in one place keep breaking another. The audit gives you a recommendation with the reasons.'],
      ['How much does an AI audit cost?', `The audit is a fixed ${audit} and takes one week. If it does not give you a useful plan, stop there and we waive the fee.`],
    ],
  },
];

export const aiPath = (id: string) => {
  const page = aiPages.find((p) => p.id === id);
  if (!page) throw new Error(`No page for the AI service "${id}"`);
  return `/ai-solutions/${page.slug}`;
};
