import type { Service, QA } from '../components/blocks';

// Single source for service copy, used by the home page, service pages and structured data.

export const webServices: Service[] = [
  {
    id: 'web-apps', name: 'Custom web apps, SaaS and MVPs',
    outcome: 'Go from idea to a launched product that people can sign up to, log in to and pay for.',
    forWho: ['have an idea or a validated brief and need a first version', 'want a SaaS product with plans and subscriptions', 'have outgrown spreadsheets and off-the-shelf tools'],
    includes: ['Scope for the smallest useful first release', 'Logins, user roles and permissions', 'Payments, subscriptions and checkout', 'Admin area to manage users and content', 'Hosting, backups and monitoring set up for launch'],
    example: 'a booking platform for a group of clinics, where patients book online, staff manage calendars and the owner sees payments in one place.',
    cta: 'Plan my product',
  },
  {
    id: 'integrations', name: 'Integrations and APIs',
    outcome: 'Make your website, app and business tools share data, so nobody copies it between them by hand.',
    forWho: ['re-type the same data into several systems', 'need your site or app to talk to your CRM, payments or calendar', 'have a tool with an API and no one to connect it'],
    includes: ['CRMs such as HubSpot, Salesforce or Zoho', 'Payments such as Stripe and PayPal', 'Email, calendars and messaging apps', 'Accounting and spreadsheet tools', 'Error alerts and retries, so a failed sync gets noticed'],
    example: 'new website orders create a customer in the CRM, send an invoice from the accounting tool and post a message to the team chat.',
    cta: 'Connect my tools',
  },
  {
    id: 'rescue', name: 'Rescue, fix and finish',
    outcome: 'Take an unfinished, slow or buggy project, including one built with AI or no-code tools, and get it working and launched.',
    forWho: ['have a project a previous developer left half done', 'built a prototype with AI coding or no-code tools that breaks under real use', 'have a live app that is slow, buggy or insecure'],
    includes: ['Audit first: a written list of what works, what is broken and what it will take', 'Fixes for bugs, security gaps and slow pages', 'Tests for the parts that keep breaking', 'Finishing the missing features', 'Launch and a handover document'],
    example: 'a founder’s app built with an AI coding tool works in demos but loses data. We audit it, keep what works, fix the database and logins, then launch.',
    cta: 'Get my project audited',
  },
  {
    id: 'dashboards', name: 'Dashboards, portals and internal systems',
    outcome: 'Give your team and your clients one place to see and manage what matters.',
    forWho: ['run the business from scattered spreadsheets', 'want clients to log in and see their orders, files or invoices', 'need a CRM or management tool that fits how you work'],
    includes: ['Client portals with secure logins', 'Admin panels and staff dashboards', 'Custom CRM and management systems', 'Reports and exports', 'Roles, so each person sees only what they should'],
    example: 'a client portal for an accounting firm, where clients upload documents, see deadlines and download reports.',
    cta: 'Plan my dashboard',
  },
  {
    id: 'websites', name: 'Business websites and online stores',
    outcome: 'A fast, mobile-friendly website that ranks in search and lets customers book or buy.',
    forWho: ['need a new site or a rebuild of a slow one', 'want online booking or checkout', 'want to edit content without calling a developer'],
    includes: ['Design and build, including WordPress and WooCommerce where they fit', 'Online booking and scheduling', 'Checkout and online payments', 'Page speed and search basics done properly', 'Training so your team can update content'],
    example: 'a restaurant site with the menu, table booking and online ordering, all easy for the staff to update.',
    cta: 'Plan my website',
  },
  {
    id: 'care', name: 'Care and ongoing development',
    outcome: 'Keep your site or app updated, secure and fast, and keep adding features as you grow.',
    forWho: ['have a live product and no developer on hand', 'want security updates and backups looked after', 'have a list of improvements waiting'],
    includes: ['Updates, security fixes and backups', 'Uptime and error monitoring', 'Performance checks', 'A monthly allocation for new features', 'One team that already knows your system'],
    example: 'a monthly plan for an online store: updates, a backup check, a speed report and two small new features each month.',
    cta: 'Ask about a care plan',
  },
];

export const aiServices: Service[] = [
  {
    id: 'chat-assistants', name: 'AI chat assistants',
    outcome: 'Answer customer questions on your website and messaging apps, day and night, using your own content, and hand over to a person when needed.',
    forWho: ['answer the same questions every day', 'lose enquiries outside office hours', 'want an assistant on your website or WhatsApp'],
    includes: ['Assistant for your website or messaging apps such as WhatsApp', 'Answers drawn from your own pages, policies and documents', 'Hand-over to a person, with the conversation attached', 'Limits on what it may say and do', 'Weekly review of conversations to improve answers'],
    example: 'a website assistant for an online store that answers delivery and returns questions, looks up an order and passes complaints to staff.',
    cta: 'Plan my assistant',
  },
  {
    id: 'workflow-automation', name: 'Workflow automation',
    outcome: 'Remove the repetitive steps your team does across email, documents, spreadsheets and business tools.',
    forWho: ['spend hours a week copying data between tools', 'send the same emails and reports by hand', 'want social posts or content drafted on a schedule'],
    includes: ['Map of the current process and where time goes', 'Automations across email, forms, spreadsheets and apps', 'AI steps for reading, sorting and drafting', 'Review queues for anything uncertain', 'Alerts if a step fails'],
    example: 'incoming emails are sorted, the important details go into a spreadsheet and a draft reply waits for approval. Another example: draft social posts are prepared each week from new blog articles, for your team to approve.',
    cta: 'Automate my workflow',
  },
  {
    id: 'sales-agents', name: 'AI sales and CRM agents',
    outcome: 'Capture every lead, ask the right questions, follow up on time and keep your CRM up to date.',
    forWho: ['miss leads because replies are slow', 'have a CRM nobody keeps updated', 'want follow-ups sent without chasing'],
    includes: ['Lead capture from forms, chat and email', 'Qualifying questions you define', 'Meeting booking into your calendar', 'Follow-up messages you approve', 'CRM records created and updated automatically'],
    example: 'a real estate enquiry arrives at night. The agent asks budget and area, books a viewing call, adds the lead to the CRM and alerts the agent in the morning.',
    cta: 'Plan my sales agent',
  },
  {
    id: 'knowledge-assistants', name: 'Knowledge and document assistants',
    outcome: 'Find answers in your company files in seconds, and pull data out of documents like invoices and forms.',
    forWho: ['have knowledge spread across folders and tools', 'have staff asking the same internal questions', 'type data from invoices, receipts or forms by hand'],
    includes: ['Internal assistant that answers from your files and shows the source', 'Access rules, so people only see files they are allowed to', 'Data extraction from invoices, receipts and forms', 'Checks that send unclear documents to a person', 'Updates when your documents change'],
    example: 'staff ask “what is our refund policy for corporate clients?” and get the answer with a link to the exact document.',
    cta: 'Plan my assistant',
  },
  {
    id: 'multi-agent', name: 'Custom and multi-agent systems',
    outcome: 'Hand a larger process to several AI agents that each do one job, with approvals and monitoring built in.',
    forWho: ['have a process with many steps across teams', 'tried a single chatbot and it was not enough', 'need a record of every action taken'],
    includes: ['Design of each agent’s job and limits', 'Connections to your systems through their APIs', 'Approval steps for important actions', 'Logs of every step and decision', 'Monitoring and alerts after launch'],
    example: 'one agent reads a supplier order, another checks stock, a third drafts the purchase order, and a manager approves before anything is sent.',
    cta: 'Discuss my process',
  },
  {
    id: 'ai-repair', name: 'AI audit and repair',
    outcome: 'Fix an automation or AI agent that gives wrong answers, breaks often or was never finished.',
    forWho: ['have a chatbot that makes things up', 'have automations that fail without anyone noticing', 'have an AI project a previous team did not finish'],
    includes: ['Audit with a written list of problems and fixes', 'Tests built from real examples', 'Better source content and instructions', 'Error handling, retries and alerts', 'Handover notes so your team understands it'],
    example: 'an automation that sometimes creates duplicate CRM records. We find the cause, add checks and alerts, and document how it works.',
    cta: 'Get my AI audited',
  },
];

export const bridge = {
  title: 'Add AI to the website or software you already have',
  text: 'You do not need to rebuild. We add AI features to your current product through its backend, so your data, keys and costs stay under your control.',
  items: ['An assistant inside your app or site', 'Smart search across your content', 'Summaries and drafts of long text', 'Data pulled out of uploaded documents'],
};

export const homeFaq: QA[] = [
  ['Can you take over an existing or half-finished project?', 'Yes. We start with an audit of the code and the setup, then give you a written list of what works, what is broken and what it will take to finish. You decide whether to continue.'],
  ['Can you add AI to our current website or software?', 'Yes. We connect AI features to your existing product through its backend, such as an assistant, smart search or document reading. In most cases nothing needs to be rebuilt.'],
  ['Which tools can you connect to?', 'Most tools that offer an API (a way for software to talk to other software). That includes CRMs, payment providers, email, calendars, messaging apps, spreadsheets and accounting tools. If we are unsure about a tool, we check before we quote.'],
  ['How do you stop an AI agent from giving wrong answers or acting on its own?', 'An AI agent is software that can take steps for you, such as replying or updating a record. We limit what it can do, make it answer from your own content, test it on real examples, and require a person to approve important actions. Every action is logged.'],
  ['What happens to our data?', 'We work in your accounts where possible, give the system access only to the data it needs and can sign an NDA before you share details. We agree how data is stored and used before work starts.'],
  ['Do we own the code?', 'Yes. Your contract assigns the project code and intellectual property to you after payment, and the work happens in your repository from day one.'],
  ['Can we start small?', 'Yes. Most projects start with a short audit or scope, then one small milestone. You see it working before you commit to more.'],
  ['Do you support it after launch?', 'Yes, if you want us to. You can choose a monthly care plan for updates, monitoring and new features. The people who built it stay available.'],
];
