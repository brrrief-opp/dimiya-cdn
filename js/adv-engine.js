/* DIMIYA Solution Advisor — engine only (14 Dec): catalog + questions copied from advisor.js, scoring as pure functions.
   Used by the advisor concepts page (js/adv-concepts.js). */
(() => {
  'use strict';
  /* ---------- Catalog (content) ---------- */
  const C = {
    'managed-it': { type: 'Service', name: 'Managed IT Services', url: 'managed-services.html', line: 'Reliable, proactive IT operations: service desk, devices, cloud and applications under one partner.', why: 'It takes day-to-day IT off your plate, with agreed service levels and a team that knows your environment.', out: ['Fewer technology disruptions', 'Predictable support with agreed service levels', 'More time for your team to focus on the business'], first: ['A managed services conversation', 'We review your environment and support needs, then propose a service scope.'], comp: ['soc-mdr', 'backup'] },
    'co-managed': { type: 'Service', name: 'Co-Managed IT Services', url: 'managed-services.html#ms-models', line: 'Extend your internal IT team with specialist expertise, extra capacity and after-hours cover.', why: 'You already have an IT team: this adds capacity and specialist skills without replacing what works.', out: ['Extra capacity when your team needs it', 'Specialist skills on demand', 'After-hours and holiday cover'], first: ['A co-managed scoping call', 'We agree where DIMIYA adds most value alongside your team.'], comp: ['resourcing'] },
    'soc-mdr': { type: 'Service', name: 'Managed SOC & MDR', url: 'cybersecurity.html#service-soc-mdr', line: '24/7 monitoring, managed detection and response, threat intelligence and hunting.', why: 'It gives you round-the-clock visibility of threats and a team ready to respond.', out: ['Threats detected and contained faster', 'Round-the-clock visibility', 'Less pressure on your internal team'], first: ['A security assessment', 'We review your current posture and monitoring gaps before recommending a service level.'], comp: ['identity', 'grc'] },
    vapt: { type: 'Service', name: 'Vulnerability & Penetration Testing', url: 'cybersecurity.html#service-vapt', line: 'Find and fix weaknesses before attackers do, with clear fix priorities.', why: 'Testing shows where you are actually exposed, so effort goes where it matters most.', out: ['A clear, ranked list of weaknesses', 'Evidence for audits and customers', 'Confidence in your defences'], first: ['A scoping call for a security test', 'We agree what to test and how, around your systems and timelines.'], comp: ['soc-mdr'] },
    grc: { type: 'Service', name: 'Governance, Risk & Compliance', url: 'cybersecurity.html#service-grc', line: 'Policies, risk management and alignment with frameworks such as ISO 27001, Essential Eight and NIST.', why: 'It turns unclear requirements into a practical, prioritised compliance plan.', out: ['Clarity on what applies to you', 'A prioritised improvement roadmap', 'Audit-ready evidence'], first: ['A compliance gap assessment', 'We map where you stand against the frameworks that apply to you.'], comp: ['vapt'] },
    identity: { type: 'Service', name: 'Identity & Cloud Security', url: 'cybersecurity.html#service-identity-cloud-security', line: 'Stronger access controls across identities, endpoints, networks and cloud.', why: 'Most attacks start with identity; securing access closes the most common door.', out: ['Stronger sign-in protection', 'Consistent controls across cloud and devices', 'Reduced attack surface'], first: ['A security assessment', 'We review identities, access and cloud configuration.'], comp: ['soc-mdr'] },
    'incident-response': { type: 'Service', name: 'Incident Response & Recovery', url: 'cybersecurity.html#service-incident-response', line: 'Contain breaches, recover operations and strengthen continuity.', why: 'A tested response plan limits damage and gets you back to business sooner.', out: ['Faster containment', 'A clear plan when something goes wrong', 'Lessons that prevent repeat incidents'], first: ['An incident readiness review', 'We test your response plan and fill the gaps.'], comp: ['dr'] },
    awareness: { type: 'Service', name: 'Security Awareness', url: 'cybersecurity.html#service-security-awareness', line: 'Training, phishing simulations and human risk assessments.', why: 'People are the first line of defence; training reduces the most common risk.', out: ['Fewer successful phishing attempts', 'A security-aware culture', 'Measurable human-risk reduction'], first: ['A phishing baseline', 'We measure where you are today and plan training around it.'], comp: ['identity'] },
    'ai-strategy': { type: 'Service', name: 'AI Strategy & Readiness', url: 'ai-services.html#service-ai-strategy', line: 'Find where AI delivers real value and build a practical adoption roadmap.', why: 'Before investing, it pinpoints which processes would benefit most and what needs to be ready.', out: ['Clear, prioritised AI opportunities', 'Understanding of data and security readiness', 'A practical, phased roadmap'], first: ['An AI strategy session', 'We explore your workflows and identify the most valuable opportunities.'], comp: ['ai-integration', 'ai-governance'] },
    'ai-platforms': { type: 'Service', name: 'Enterprise AI Platforms', url: 'ai-services.html#service-enterprise-ai-platforms', line: 'Secure AI assistants for every employee: Copilot, ChatGPT Enterprise, Claude, Gemini.', why: 'Assistants that respect your permissions help people draft, summarise and find information faster.', out: ['Less time drafting, searching and summarising', 'Secure, permission-aware AI', 'Measurable adoption'], first: ['A platform and readiness review', 'We help choose the right platform and plan a safe pilot.'], comp: ['ai-governance'] },
    automation: { type: 'Service', name: 'Custom AI & Automation', url: 'ai-services.html#service-custom-ai-agentic', line: 'Assistants and AI agents built around your processes, knowledge and systems.', why: 'Repetitive, multi-step work is where agents and automation remove the most effort.', out: ['Less repetitive manual work', 'Faster turnaround on routine processes', 'Capacity to grow without adding effort'], first: ['A process discovery workshop', 'We map one or two processes and size the automation opportunity.'], comp: ['ai-integration', 'ai-strategy'] },
    'ai-integration': { type: 'Service', name: 'AI Integration & Enterprise Knowledge', url: 'ai-services.html#service-ai-integration-knowledge', line: 'Connect AI securely to your applications, data and organisational knowledge.', why: 'It brings scattered information together so people and AI can find accurate answers.', out: ['Better access to business information', 'Context-aware answers', 'Fewer hand-offs between systems'], first: ['A knowledge and systems review', 'We map where your information lives and how to connect it safely.'], comp: ['automation'] },
    'ai-governance': { type: 'Service', name: 'AI Governance & Security', url: 'ai-services.html#service-ai-governance-security', line: 'Policies, data protection and responsible AI practices.', why: 'It lets people use AI without putting sensitive data or reputation at risk.', out: ['Safe, approved AI use', 'Protected sensitive data', 'Visibility of shadow AI'], first: ['An AI risk review', 'We assess current AI use and set the guardrails you need.'], comp: ['ai-platforms'] },
    migration: { type: 'Service', name: 'Cloud Migration', url: 'cloud.html#service-cloud-migration', line: 'Applications, workloads and infrastructure migrated in planned, low-disruption waves.', why: 'Moving off ageing infrastructure improves reliability and gives you room to scale.', out: ['Modern, scalable infrastructure', 'Less time maintaining old systems', 'Planned, low-risk cut-overs'], first: ['A cloud readiness assessment', 'We inventory workloads and recommend the right target and plan.'], comp: ['managed-it', 'backup'] },
    'private-cloud': { type: 'Service', name: 'Private & Hybrid Cloud', url: 'cloud.html#service-private-cloud-hosting', line: 'Dedicated, secure cloud environments, connected with your existing infrastructure.', why: 'It gives you control over cost, performance and where your data lives.', out: ['Greater control over critical systems', 'Predictable cloud costs', 'Room to grow'], first: ['A cloud options review', 'We compare private, public and hybrid options for your workloads.'], comp: ['dr'] },
    dr: { type: 'Service', name: 'Disaster Recovery & Business Continuity', url: 'cloud.html#service-disaster-recovery', line: 'Recovery sites, failover plans and regular tests for critical systems.', why: 'It reduces the impact of outages so the business keeps running.', out: ['Less downtime after an outage', 'Tested, documented recovery', 'Confidence for customers and auditors'], first: ['A resilience assessment', 'We identify critical systems and agree recovery targets.'], comp: ['backup', 'incident-response'] },
    backup: { type: 'Service', name: 'Backup & Recovery', url: 'cloud.html#service-backup-recovery', line: 'Enterprise-grade backup with verified restores.', why: 'Verified backups protect you from data loss, ransomware and mistakes.', out: ['Protected business data', 'Verified, tested restores', 'Peace of mind'], first: ['A backup health check', 'We review what is protected today and how quickly it can be restored.'], comp: ['dr'] },
    resourcing: { type: 'Service', name: 'Technology Resourcing', url: 'technology-resourcing.html', line: 'Specialists and teams that join your organisation for a project, a role or an ongoing need.', why: 'It adds the exact skills you are missing, without a long hiring process.', out: ['Skills gaps filled quickly', 'Extra delivery capacity', 'Flexible engagement terms'], first: ['A resourcing conversation', 'We discuss the skills, availability and working model you need.'], comp: ['co-managed'] },
    crm: { type: 'Solution', name: 'CRM Solutions (Salesforce & Dynamics 365)', url: 'enterprise-applications.html', line: 'One connected view of every customer across sales, service and marketing.', why: 'Customer information in one place lets your teams respond faster and more personally.', out: ['A single view of each customer', 'More consistent service', 'Better pipeline visibility'], first: ['A CRM discovery session', 'We review your customer processes and current systems.'], comp: ['bi', 'ai-integration'] },
    erp: { type: 'Solution', name: 'ERP Solutions (Dynamics 365)', url: 'dynamics-365-erp.html', line: 'Finance, operations and supply chain on one modern platform.', why: 'Replacing disconnected legacy systems gives you a foundation that scales with the business.', out: ['Connected finance and operations', 'Less manual reconciliation', 'A platform that scales'], first: ['An ERP discovery session', 'We map your processes and the systems they depend on today.'], comp: ['bi', 'integration'] },
    bi: { type: 'Solution', name: 'Power BI & Data Analytics', url: 'power-bi-data-analytics.html', line: 'Trusted dashboards and reporting built on connected, reliable data.', why: 'Reliable, connected data turns reporting from a chore into a basis for decisions.', out: ['Trusted, up-to-date reporting', 'Less time compiling spreadsheets', 'Better-informed decisions'], first: ['A data and reporting review', 'We look at your data sources and the decisions you need to support.'], comp: ['integration', 'ai-integration'] },
    integration: { type: 'Solution', name: 'Enterprise Integration & Digital Platforms', url: 'digital-platforms.html', line: 'Connect your business systems so data flows without re-keying.', why: 'Systems that share data remove duplicate work and errors between teams.', out: ['Systems that work together', 'Less duplicate data entry', 'Faster processes end to end'], first: ['A systems and integration review', 'We map how information moves between your systems today.'], comp: ['bi', 'automation'] },
    discovery: { type: 'Consultation', name: 'Technology Discovery Consultation', url: 'contact.html', line: 'A short conversation with a senior specialist to clarify needs and priorities.', why: 'Your answers point in several directions, so the most useful first step is a focused conversation rather than a guess.', out: ['A clear view of priorities', 'Options explained in plain language', 'A recommended first step'], first: ['A free discovery consultation', 'A senior specialist reviews your answers with you and agrees priorities.'], comp: [] }
  };

  /* ---------- Questions (content). s = signals {offering: weight}, th = theme weights, u = phrase for the summary ---------- */
  const INTENTS = [
    { v: 'goal', l: 'I have a business goal I want to achieve', d: 'Start from the outcome you want.' },
    { v: 'challenge', l: 'I’m facing a business or technology challenge', d: 'Start from what isn’t working.' },
    { v: 'tech', l: 'I’m looking for a specific technology or service', d: 'Go straight to the area you have in mind.' },
    { v: 'explore', l: 'I’d like to explore what’s possible', d: 'Answer a few quick questions about your organisation.' }
  ];
  const GOALS = [
    { v: 'productivity', l: 'Improve productivity', u: 'improve productivity', th: { productivity: 3 } },
    { v: 'cost', l: 'Reduce operational costs', u: 'reduce operational costs', th: { cost: 3 } },
    { v: 'decisions', l: 'Make better business decisions', u: 'make better decisions with your data', th: { data: 3 } },
    { v: 'cx', l: 'Improve customer experience', u: 'improve customer experience', th: { cx: 3 } },
    { v: 'risk', l: 'Reduce business and technology risk', u: 'reduce risk', th: { security: 2, continuity: 1 } },
    { v: 'scale', l: 'Scale business operations', u: 'scale your operations', th: { scale: 3 } },
    { v: 'continuity', l: 'Improve business continuity', u: 'keep the business running through disruption', th: { continuity: 3 } },
    { v: 'transform', l: 'Accelerate digital transformation', u: 'accelerate digital transformation', th: { modernise: 2, ai: 1 } }
  ];
  const CHALLENGES = [
    { v: 'manual', l: 'Employees spend too much time on manual tasks', u: 'too much manual work', th: { productivity: 3 }, s: { automation: 2 } },
    { v: 'disconnected', l: 'Our business systems don’t work well together', u: 'disconnected systems', th: { integration: 3 }, s: { integration: 2 } },
    { v: 'data', l: 'We struggle to access reliable business data', u: 'unreliable access to data', th: { data: 3 }, s: { bi: 2 } },
    { v: 'unreliable', l: 'Our IT systems are unreliable', u: 'unreliable IT', th: { reliability: 3 }, s: { 'managed-it': 2 } },
    { v: 'cyber', l: 'We’re concerned about cyber threats', u: 'concern about cyber threats', th: { security: 3 } },
    { v: 'outdated', l: 'Our technology is becoming outdated', u: 'ageing technology', th: { modernise: 3 } },
    { v: 'skills', l: 'We don’t have enough internal technology expertise', u: 'not enough in-house expertise', th: { capacity: 3 } },
    { v: 'growth', l: 'Our systems can’t support business growth', u: 'systems that can’t keep up with growth', th: { scale: 3 } }
  ];
  const TECH = [
    { v: 'ms', l: 'Managed IT Services', u: 'managed IT services', th: { reliability: 3 }, s: { 'managed-it': 2 } },
    { v: 'cy', l: 'Cybersecurity', u: 'cybersecurity', th: { security: 3 } },
    { v: 'ai', l: 'AI & Automation', u: 'AI and automation', th: { ai: 3 } },
    { v: 'apps', l: 'Enterprise Applications (CRM, ERP, BI)', u: 'enterprise applications', th: { apps: 3 } },
    { v: 'cl', l: 'Cloud & Infrastructure', u: 'cloud and infrastructure', th: { modernise: 2, continuity: 1 } },
    { v: 'tr', l: 'Technology Resourcing', u: 'specialist resourcing', th: { capacity: 3 }, s: { resourcing: 2 } }
  ];
  const EXPLORE_STATE = [
    { v: 'basic', l: 'We run on a few core tools and manage IT ourselves', u: 'a lean setup managed in-house', th: { reliability: 2, security: 1 } },
    { v: 'growing', l: 'We’re growing and our systems are starting to strain', u: 'systems starting to strain under growth', th: { scale: 2, integration: 1 } },
    { v: 'complex', l: 'We have many systems that don’t always connect', u: 'many systems that don’t always connect', th: { integration: 2, data: 1 } },
    { v: 'mature', l: 'Our foundations are solid; we want to innovate', u: 'solid foundations and a wish to innovate', th: { ai: 2, data: 1 } }
  ];
  const EXPLORE_PRIO = [
    { v: 'p-eff', l: 'Getting more done with the same team', u: 'get more done with the same team', th: { productivity: 2 } },
    { v: 'p-sec', l: 'Being better protected', u: 'be better protected', th: { security: 2 } },
    { v: 'p-data', l: 'Seeing the business more clearly', u: 'see the business more clearly', th: { data: 2 } },
    { v: 'p-cust', l: 'Serving customers better', u: 'serve customers better', th: { cx: 2 } },
    { v: 'p-mod', l: 'Modernising ageing technology', u: 'modernise ageing technology', th: { modernise: 2 } },
    { v: 'p-ai', l: 'Using AI responsibly', u: 'use AI responsibly', th: { ai: 2 } }
  ];
  const NS = { v: 'unsure', l: 'I’m not sure yet', u: '', s: { discovery: 2 } };
  /* adaptive follow-ups, one per theme */
  const FOLLOW = {
    productivity: { q: 'What’s currently preventing your teams from working more efficiently?', o: [
      { v: 'f-manual', l: 'Too much repetitive manual work', u: 'repetitive manual work', s: { automation: 4, 'ai-strategy': 2 } },
      { v: 'f-scatter', l: 'Information is scattered across different systems', u: 'information scattered across systems', s: { integration: 3, 'ai-integration': 3 } },
      { v: 'f-old', l: 'Our existing software is outdated', u: 'outdated software', s: { erp: 2, crm: 1, migration: 2 } },
      { v: 'f-find', l: 'We struggle to find the information we need', u: 'difficulty finding information', s: { 'ai-integration': 3, 'ai-platforms': 2, bi: 1 } },
      { v: 'f-it', l: 'Technology issues frequently interrupt our work', u: 'frequent IT interruptions', s: { 'managed-it': 4 } },
      { v: 'f-people', l: 'We don’t have enough internal resources', u: 'limited internal resources', s: { resourcing: 3, 'co-managed': 2 } }, NS] },
    cost: { q: 'Where do you see the most avoidable cost today?', o: [
      { v: 'c-process', l: 'Inefficient, manual business processes', u: 'inefficient processes', s: { automation: 4, integration: 2 } },
      { v: 'c-infra', l: 'Infrastructure and cloud spend', u: 'infrastructure and cloud spend', s: { 'private-cloud': 4, migration: 2 } },
      { v: 'c-it', l: 'Running IT in-house', u: 'the cost of running IT in-house', s: { 'managed-it': 4 } },
      { v: 'c-licences', l: 'Too many overlapping tools and licences', u: 'overlapping tools and licences', s: { integration: 2, erp: 2, 'managed-it': 1 } }, NS] },
    data: { q: 'What makes it hard to rely on your business data?', o: [
      { v: 'd-frag', l: 'It’s spread across many systems and spreadsheets', u: 'data spread across systems and spreadsheets', s: { bi: 4, integration: 2 } },
      { v: 'd-manual', l: 'Reports take too long to put together', u: 'slow, manual reporting', s: { bi: 4, automation: 1 } },
      { v: 'd-trust', l: 'Numbers don’t match between teams', u: 'numbers that don’t match between teams', s: { bi: 3, erp: 2 } },
      { v: 'd-ai', l: 'We want AI to answer questions from our data', u: 'a wish to ask AI questions of your data', s: { 'ai-integration': 4, bi: 2 } }, NS] },
    cx: { q: 'What gets in the way of a great customer experience?', o: [
      { v: 'x-view', l: 'No single view of each customer', u: 'no single view of the customer', s: { crm: 5 } },
      { v: 'x-slow', l: 'Slow responses to customer requests', u: 'slow responses to customers', s: { crm: 3, automation: 2, 'ai-platforms': 1 } },
      { v: 'x-self', l: 'Customers can’t help themselves online', u: 'limited self-service', s: { automation: 3, integration: 2 } },
      { v: 'x-insight', l: 'We don’t know what customers value most', u: 'limited customer insight', s: { bi: 3, crm: 2 } }, NS] },
    security: { q: 'What would you most like to improve about your organisation’s security?', o: [
      { v: 's-see', l: 'Visibility of threats, around the clock', u: 'limited visibility of threats', s: { 'soc-mdr': 5 } },
      { v: 's-weak', l: 'Knowing where we’re vulnerable', u: 'not knowing where you’re vulnerable', s: { vapt: 5, grc: 1 } },
      { v: 's-comply', l: 'Meeting compliance or customer requirements', u: 'compliance requirements', s: { grc: 5 } },
      { v: 's-access', l: 'Protecting accounts, devices and cloud access', u: 'protecting accounts and access', s: { identity: 5 } },
      { v: 's-people', l: 'Reducing phishing and human error', u: 'phishing and human error', s: { awareness: 5 } },
      { v: 's-incident', l: 'Being ready if something goes wrong', u: 'readiness for an incident', s: { 'incident-response': 4, dr: 2 } }, NS] },
    scale: { q: 'What would hold you back if the business doubled?', o: [
      { v: 'g-ops', l: 'Our operational and finance systems', u: 'operational systems that won’t scale', s: { erp: 5, integration: 1 } },
      { v: 'g-cust', l: 'How we manage customers and sales', u: 'customer and sales management', s: { crm: 5 } },
      { v: 'g-infra', l: 'Our infrastructure and hosting', u: 'infrastructure that won’t scale', s: { migration: 4, 'private-cloud': 2 } },
      { v: 'g-people', l: 'Not enough people with the right skills', u: 'not enough skilled people', s: { resourcing: 4, 'co-managed': 1 } }, NS] },
    continuity: { q: 'What worries you most about disruption?', o: [
      { v: 'r-down', l: 'Systems going down for hours or days', u: 'risk of extended downtime', s: { dr: 5 } },
      { v: 'r-data', l: 'Losing important data', u: 'risk of data loss', s: { backup: 5 } },
      { v: 'r-ransom', l: 'A ransomware attack', u: 'ransomware', s: { backup: 3, 'incident-response': 3, 'soc-mdr': 2 } },
      { v: 'r-plan', l: 'We don’t have a tested recovery plan', u: 'no tested recovery plan', s: { dr: 4, 'incident-response': 1 } }, NS] },
    modernise: { q: 'What would you most like to modernise?', o: [
      { v: 'm-infra', l: 'Servers and on-premise infrastructure', u: 'ageing infrastructure', s: { migration: 5, 'private-cloud': 2 } },
      { v: 'm-apps', l: 'Core business applications', u: 'core business applications', s: { erp: 3, crm: 3 } },
      { v: 'm-work', l: 'How people work day to day', u: 'everyday ways of working', s: { 'ai-platforms': 3, 'managed-it': 2 } },
      { v: 'm-dr', l: 'Backup and recovery', u: 'backup and recovery', s: { backup: 3, dr: 3 } }, NS] },
    reliability: { q: 'How is IT supported today?', o: [
      { v: 'it-none', l: 'Informally, or by one person', u: 'informal IT support', s: { 'managed-it': 5 } },
      { v: 'it-team', l: 'By an internal team that’s stretched', u: 'a stretched internal team', s: { 'co-managed': 5, resourcing: 1 } },
      { v: 'it-vendor', l: 'By a provider we’re not happy with', u: 'an unsatisfying current provider', s: { 'managed-it': 5 } },
      { v: 'it-ok', l: 'It works, but security worries us', u: 'security worries', s: { 'soc-mdr': 3, identity: 2 } }, NS] },
    capacity: { q: 'What kind of help do you need most?', o: [
      { v: 'k-role', l: 'A specialist for a specific role', u: 'a specialist for a defined role', s: { resourcing: 5 } },
      { v: 'k-team', l: 'A team for a project', u: 'a team for a project', s: { resourcing: 4, migration: 1 } },
      { v: 'k-ops', l: 'Someone to run IT for us', u: 'someone to run IT for you', s: { 'managed-it': 5 } },
      { v: 'k-extend', l: 'Extra capacity alongside our IT team', u: 'extra capacity for your IT team', s: { 'co-managed': 5 } }, NS] },
    integration: { q: 'Where does the lack of connection hurt most?', o: [
      { v: 'i-rekey', l: 'Re-keying data between systems', u: 're-keying data between systems', s: { integration: 5, automation: 2 } },
      { v: 'i-report', l: 'Building reports across systems', u: 'cross-system reporting', s: { bi: 4, integration: 2 } },
      { v: 'i-cust', l: 'Customer information in several places', u: 'customer data in several places', s: { crm: 4, integration: 2 } },
      { v: 'i-fin', l: 'Finance and operations out of sync', u: 'finance and operations out of sync', s: { erp: 4, integration: 2 } }, NS] },
    ai: { q: 'Where are you with AI today?', o: [
      { v: 'a-start', l: 'We haven’t identified where AI would help', u: 'unclear AI opportunities', s: { 'ai-strategy': 5 } },
      { v: 'a-assist', l: 'We want secure AI assistants for our people', u: 'secure AI assistants for your people', s: { 'ai-platforms': 5, 'ai-governance': 1 } },
      { v: 'a-build', l: 'We have use cases to build or automate', u: 'specific use cases to build', s: { automation: 5, 'ai-integration': 2 } },
      { v: 'a-govern', l: 'People already use AI; we need control', u: 'AI already in use without clear controls', s: { 'ai-governance': 5 } }, NS] },
    apps: { q: 'Which area matters most?', o: [
      { v: 'p-crm', l: 'Customers, sales and service (CRM)', u: 'customers, sales and service', s: { crm: 5 } },
      { v: 'p-erp', l: 'Finance and operations (ERP)', u: 'finance and operations', s: { erp: 5 } },
      { v: 'p-bi', l: 'Reporting and analytics (BI)', u: 'reporting and analytics', s: { bi: 5 } },
      { v: 'p-int', l: 'Connecting the systems we have', u: 'connecting existing systems', s: { integration: 5 } }, NS] }
  };
  const CONTEXT = [
    { k: 'it', q: 'How is technology supported in your organisation?', o: [
      { v: 'none', l: 'No internal IT team', s: { 'managed-it': 2, 'co-managed': -3 } },
      { v: 'small', l: 'A small IT team', s: { 'co-managed': 1 } },
      { v: 'team', l: 'An established IT team', s: { 'co-managed': 1, resourcing: 1, 'managed-it': -1 } }] },
    { k: 'size', q: 'How large is your organisation?', o: [{ v: 's1', l: 'Under 50 people' }, { v: 's2', l: '50–250' }, { v: 's3', l: '250–1,000' }, { v: 's4', l: '1,000+' }] },
    { k: 'when', q: 'When are you hoping to make progress?', o: [{ v: 'now', l: 'As soon as possible' }, { v: 'q', l: 'In the next 3–6 months' }, { v: 'later', l: 'Later this year or beyond' }, { v: 'explore', l: 'Just exploring' }] }
  ];
  const PAGE_TECH = { ms: 'ms', cy: 'cy', ai: 'ai', cl: 'cl', tr: 'tr' };
  const PAGE_NAME = { ms: 'Managed Services', cy: 'Cybersecurity', ai: 'AI Services', cl: 'DIMIYA Cloud', tr: 'Technology Resourcing' };


  /* ---------- Engine: pure functions over a state object A = {intent, needs[], explore, follow, theme, ctx{}} ---------- */
  const needList = A => A.intent === 'goal' ? GOALS : A.intent === 'challenge' ? CHALLENGES : A.intent === 'tech' ? TECH : EXPLORE_PRIO;
  const picked = A => { const out = []; if (A.intent === 'explore' && A.explore) out.push(EXPLORE_STATE.find(o => o.v === A.explore)); needList(A).forEach(o => { if (A.needs.includes(o.v)) out.push(o); }); return out.filter(Boolean); };
  const themeOf = A => { const t = {}; picked(A).forEach(o => Object.entries(o.th || {}).forEach(([k, w]) => { t[k] = (t[k] || 0) + w + (A.needs[0] === o.v ? .5 : 0); })); return Object.entries(t).sort((a, b) => b[1] - a[1]).map(x => x[0]); };
  const TH = { productivity: { automation: 1, 'ai-strategy': 1 }, cost: { 'managed-it': 1, automation: 1 }, data: { bi: 2 }, cx: { crm: 2 }, security: { 'soc-mdr': 1, identity: 1 }, scale: { erp: 1, migration: 1 }, continuity: { dr: 1, backup: 1 }, modernise: { migration: 2 }, reliability: { 'managed-it': 2 }, capacity: { resourcing: 2 }, integration: { integration: 2 }, ai: { 'ai-strategy': 2 }, apps: { crm: 1, erp: 1, bi: 1 } };
  const score = A => {
    const sc = {}, why = {};
    const add = (sig, label, k) => Object.entries(sig || {}).forEach(([id, w]) => { sc[id] = (sc[id] || 0) + w * (k || 1); if (w > 0 && label) (why[id] = why[id] || []).push(label); });
    picked(A).forEach(o => add(o.s, o.u));
    themeOf(A).slice(0, 2).forEach((k, i) => add(TH[k], null, i ? .5 : 1));
    if (A.follow && A.theme && FOLLOW[A.theme]) { const f = FOLLOW[A.theme].o.find(o => o.v === A.follow); if (f) add(f.s, f.u, 1.2); }
    CONTEXT.forEach(c => { const o = c.o.find(x => x.v === (A.ctx || {})[c.k]); if (o) add(o.s, null); });
    if ((A.ctx || {}).it === 'none') sc['co-managed'] = Math.min(sc['co-managed'] || 0, 0);
    return { sc, why };
  };
  const recommend = A => {
    const { sc, why } = score(A);
    const ranked = Object.entries(sc).filter(([id, v]) => C[id] && id !== 'discovery' && v > 0).sort((a, b) => b[1] - a[1]);
    const unsure = (A.follow === 'unsure') + A.needs.includes('unsure'), top = ranked[0];
    if (!top || top[1] < 4 || (unsure && top[1] < 6)) return { primary: 'discovery', comps: ranked.slice(0, 2).filter(r => r[1] >= 2).map(r => r[0]), why, sc, ranked, thin: true };
    const comps = ranked.slice(1).filter(([id, v]) => v >= Math.max(2.5, top[1] * .45)).map(r => r[0]);
    const pref = (C[top[0]].comp || []).filter(id => sc[id] > 0 && !comps.includes(id));
    return { primary: top[0], comps: [...comps, ...pref].slice(0, 2), why, sc, ranked };
  };
  /* the question path for a state: intent → (explore) → needs → follow (if the strongest theme has one) → context → result */
  const NEEDQ = { goal: ['What would you like to achieve?', 'Pick up to three. The first one is your main priority.', 3], challenge: ['What’s getting in the way?', 'Pick everything that applies.', 8], tech: ['Which area are you interested in?', 'Pick one or more.', 6], explore: ['What would make the biggest difference in the next 12 months?', 'Pick up to three.', 3] };
  const path = A => {
    const p = [{ id: 'intent', stage: 'Start', q: 'How can we help your organisation?', help: 'Choose the option closest to where you are today.', o: INTENTS, single: true }];
    if (!A.intent) return p;
    if (A.intent === 'explore') p.push({ id: 'explore', stage: 'Today', q: 'Which best describes your technology today?', help: 'There’s no wrong answer.', o: EXPLORE_STATE, single: true });
    const nq = NEEDQ[A.intent];
    p.push({ id: 'needs', stage: 'Needs', q: nq[0], help: nq[1], o: needList(A), max: nq[2] });
    const th = themeOf(A)[0];
    if (A.needs.length && th && FOLLOW[th]) p.push({ id: 'follow', stage: 'Details', q: FOLLOW[th].q, help: 'This narrows the recommendation.', o: FOLLOW[th].o, single: true, theme: th });
    p.push({ id: 'context', stage: 'Context', q: 'A little about your organisation', help: 'Three quick choices that shape the first step.', groups: CONTEXT });
    return p;
  };
  const understanding = A => {
    const p = picked(A).map(o => o.u).filter(Boolean);
    const f = A.follow && A.theme && FOLLOW[A.theme] && (FOLLOW[A.theme].o.find(o => o.v === A.follow) || {}).u;
    const join = a => a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
    const lead = { goal: 'You’re looking to ', challenge: 'You’re dealing with ', tech: 'You’re interested in ', explore: 'You’d like to ' }[A.intent] || '';
    let t = p.length ? lead + join(A.intent === 'explore' ? p.slice(1) : p) + '.' : 'You’d like to explore what’s possible.';
    if (A.intent === 'explore' && p[0]) t = 'Your organisation has ' + p[0] + '. ' + t;
    if (f) t += ' The main obstacle you mentioned is ' + f + '.';
    return t;
  };
  window.DMY_ADV = { C, INTENTS, GOALS, CHALLENGES, TECH, EXPLORE_STATE, EXPLORE_PRIO, FOLLOW, CONTEXT, NS, picked, themeOf, score, recommend, path, understanding };
})();
