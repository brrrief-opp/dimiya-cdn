/* DIMIYA Tech — AI & Intelligent Business Solutions: page data.
   Loaded BEFORE managed-services.js / ms-hero.js / ms-integrations.js, which read these globals:
     window.DMY_MS            — CMS "AI Services" (popup content; same fields as Managed Services + flow[])
     window.DMY_INTEGRATIONS  — CMS "AI Platforms" (spec drawer)
     window.DMY_AI_TABS       — ecosystem tabs → platform slugs
     window.DMY_HERO_SLOTS    — hero metric cards */
(function () {
  'use strict';

  window.DMY_MS = [
    {
      slug: 'ai-strategy', label: 'AI Strategy & Readiness', color: '#7A4DFF',
      title: 'AI Strategy & Readiness',
      summary: 'Build a clear AI strategy aligned with your business goals, identify high-value opportunities and develop a practical adoption roadmap.',
      included: ['AI opportunity discovery workshops', 'Data and technology readiness assessment', 'Use-case prioritisation by value and effort', 'Platform and licensing recommendations', 'Risk, governance and policy review', 'Phased AI adoption roadmap'],
      flow: [
        ['Business goals & context', ['Strategy', 'Processes', 'Pain points']],
        ['AI strategy & roadmap', ['Use-case portfolio', 'Readiness score', 'Phased plan']],
        ['Confident decisions', ['Leadership', 'IT & security', 'Budget owners']]
      ],
      outcomes: [
        { t: 'Clear priorities', d: 'Know which AI use cases deliver the most value first.' },
        { t: 'Reduced risk', d: 'Understand data, security and compliance gaps before you invest.' },
        { t: 'Faster time to value', d: 'Move from ideas to funded, sequenced initiatives.' }
      ],
      ecosystem: ['Microsoft 365 Copilot', 'ChatGPT Enterprise', 'Claude', 'Google Gemini', 'Microsoft Purview', 'Azure AI Foundry']
    },
    {
      slug: 'enterprise-ai-platforms', label: 'Enterprise AI Platforms', color: '#EF0091',
      title: 'Enterprise AI Platforms',
      summary: 'Empower employees with secure enterprise AI assistants that improve productivity, collaboration and decision-making across the organisation.',
      included: ['Platform selection and licensing advice', 'Microsoft 365 Copilot deployment', 'ChatGPT Enterprise, Claude and Gemini roll-outs', 'Identity, access and data permissions', 'Pilot programmes and success measures', 'User onboarding and prompt training'],
      flow: [
        ['Your workplace data', ['Email & calendar', 'Documents', 'Chats & meetings']],
        ['Enterprise AI assistants', ['Copilot', 'ChatGPT Enterprise', 'Claude & Gemini']],
        ['Every employee', ['Drafting', 'Summarising', 'Analysis']]
      ],
      outcomes: [
        { t: 'Higher productivity', d: 'Less time on drafting, searching and summarising.' },
        { t: 'Secure by default', d: 'Assistants respect existing permissions and data policies.' },
        { t: 'Measurable adoption', d: 'Usage and value tracked from the first pilot.' }
      ],
      ecosystem: ['Microsoft 365 Copilot', 'ChatGPT Enterprise', 'Claude', 'Google Gemini', 'GitHub Copilot', 'Zoom AI Companion']
    },
    {
      slug: 'custom-ai-agentic', label: 'Custom AI Solutions & Agentic AI', color: '#0094FF',
      title: 'Custom AI Solutions & Agentic AI',
      summary: 'Design and develop secure AI applications, intelligent assistants and autonomous agents tailored to your organisation’s unique business processes, knowledge and industry requirements.',
      included: ['Enterprise AI assistants', 'Custom AI applications', 'AI knowledge platforms', 'AI customer assistants', 'AI sales assistants', 'AI operations agents', 'AI finance assistants', 'AI HR assistants', 'AI voice agents', 'Multi-agent systems'],
      flow: [
        ['Business knowledge & systems', ['Organisational knowledge', 'Business applications', 'Data']],
        ['Custom AI applications & agents', ['Assistants', 'Knowledge platforms', 'Specialist agents']],
        ['People & workflows', ['Employees', 'Customers', 'Business processes']]
      ],
      outcomes: [
        { t: 'Automate knowledge work', d: 'Agents handle repeatable, multi-step tasks end to end.' },
        { t: 'Deliver personalised experiences', d: 'Assistants that know your products, policies and customers.' },
        { t: 'Improve operational efficiency', d: 'Fewer hand-offs and faster turnaround on routine work.' },
        { t: 'Scale without increasing headcount', d: 'Absorb growth in volume without adding manual effort.' }
      ],
      ecosystem: ['Azure AI Foundry', 'OpenAI API', 'Anthropic API', 'AWS Bedrock', 'Google Vertex AI', 'LangChain', 'LangGraph', 'CrewAI', 'Microsoft Copilot Studio']
    },
    {
      slug: 'ai-integration-knowledge', label: 'AI Integration & Enterprise Knowledge', color: '#12B886',
      title: 'AI Integration & Enterprise Knowledge',
      summary: 'Connect AI securely with your applications, data and organisational knowledge to deliver accurate, context-aware experiences.',
      included: ['Knowledge base and document indexing', 'Retrieval-augmented generation (RAG)', 'CRM, ERP and ITSM integrations', 'Workflow automation with AI steps', 'Permission-aware search', 'Answer quality monitoring'],
      flow: [
        ['Systems & knowledge', ['SharePoint', 'Salesforce & Dynamics', 'ServiceNow & SAP']],
        ['Secure AI integration layer', ['Connectors & APIs', 'Retrieval & search', 'Access controls']],
        ['Context-aware answers', ['Assistants', 'Agents', 'Automated workflows']]
      ],
      outcomes: [
        { t: 'Accurate answers', d: 'Responses grounded in your own, up-to-date content.' },
        { t: 'Connected processes', d: 'AI acts inside the systems your teams already use.' },
        { t: 'Protected data', d: 'Users only see what they are already allowed to access.' }
      ],
      ecosystem: ['SharePoint', 'Salesforce', 'Microsoft Dynamics 365', 'ServiceNow', 'SAP', 'Power Automate']
    },
    {
      slug: 'ai-governance-security', label: 'AI Governance, Security & Responsible AI', color: '#3B2FB8',
      title: 'AI Governance, Security & Responsible AI',
      summary: 'Establish governance, security controls and responsible AI practices that protect your organisation while enabling innovation.',
      included: ['AI policy and acceptable-use framework', 'Data classification and DLP for AI', 'Identity and access controls', 'Shadow AI discovery', 'Model risk and bias assessments', 'Regulatory alignment (EU AI Act, ISO 42001)'],
      flow: [
        ['AI usage across the business', ['Approved assistants', 'Custom apps', 'Third-party tools']],
        ['Governance & security controls', ['Policies', 'Data protection', 'Monitoring']],
        ['Trusted, compliant AI', ['Leadership', 'Risk & compliance', 'Regulators']]
      ],
      outcomes: [
        { t: 'Lower risk', d: 'Sensitive data stays protected wherever AI is used.' },
        { t: 'Audit-ready', d: 'Clear evidence of controls, decisions and oversight.' },
        { t: 'Confident innovation', d: 'Teams experiment within safe, agreed guardrails.' }
      ],
      ecosystem: ['Microsoft Purview', 'Microsoft Entra ID', 'Defender for Cloud Apps', 'Azure AI Content Safety', 'Bedrock Guardrails', 'Microsoft Sentinel']
    },
    {
      slug: 'ai-adoption-managed', label: 'AI Adoption & Managed Services', color: '#FF9500',
      title: 'AI Adoption & Managed Services',
      summary: 'Support long-term value through employee enablement, monitoring, optimisation and ongoing management of your AI solutions.',
      included: ['Change management and champions network', 'Role-based training and prompt libraries', 'Usage and value reporting', 'Model, cost and performance monitoring', 'Continuous improvement backlog', 'AI service desk and support'],
      flow: [
        ['Live AI solutions', ['Assistants', 'Agents', 'Integrations']],
        ['DIMIYA AI operations', ['Enablement', 'Monitoring', 'Optimisation']],
        ['Lasting value', ['Adoption', 'Cost control', 'New use cases']]
      ],
      outcomes: [
        { t: 'Sustained adoption', d: 'People keep using AI well after launch day.' },
        { t: 'Controlled costs', d: 'Licences and model usage matched to real demand.' },
        { t: 'Continuous improvement', d: 'Solutions get better every month, not just at go-live.' }
      ],
      ecosystem: ['Microsoft 365 Copilot', 'ChatGPT Enterprise', 'Azure AI Foundry', 'Microsoft Copilot Studio', 'Power Automate', 'Microsoft Sentinel']
    }
  ];

  /* ---------------------------------------------------------------- platforms (drawer) */
  var P = function (slug, name, cat, mono, color, desc, fig, caption, rows, services) {
    return { slug: slug, name: name, cat: cat, mono: mono, color: color, desc: desc, fig: fig, caption: caption, rows: rows, services: services };
  };
  var EP = 'Enterprise AI Platforms', CU = 'Custom AI Solutions & Agentic AI', IN = 'AI Integration & Enterprise Knowledge', GV = 'AI Governance, Security & Responsible AI', AD = 'AI Adoption & Managed Services', ST = 'AI Strategy & Readiness';

  window.DMY_INTEGRATIONS = [
    // Enterprise AI platforms
    P('m365-copilot', 'Microsoft 365 Copilot', 'Enterprise AI platform', 'Co', '#7A4DFF',
      'AI built into Word, Excel, Outlook, Teams and PowerPoint. DIMIYA prepares your tenant, permissions and data so Copilot is secure and useful from day one.',
      [['Licensed seats', '1,240'], ['Weekly active', '84%'], ['Oversharing risks', 'Resolved']], 'Copilot roll-out dashboard',
      [['Readiness', 'Permissions clean-up, sensitivity labels and SharePoint hygiene.'], ['Deployment', 'Pilot groups, licensing waves and success measures.'], ['Adoption', 'Champions, role-based scenarios and prompt guidance.']],
      [EP, AD]),
    P('chatgpt-enterprise', 'ChatGPT Enterprise', 'Enterprise AI platform', 'GPT', '#10A37F',
      'Secure ChatGPT for your workforce with SSO, admin controls and data that is not used for training. We handle set-up, governance and enablement.',
      [['Workspace seats', '320'], ['Custom GPTs', '18'], ['SSO', 'Enforced']], 'ChatGPT Enterprise workspace',
      [['Set-up', 'SSO, domain verification and workspace policies.'], ['Custom GPTs', 'Department assistants built on approved knowledge.'], ['Governance', 'Usage analytics, retention and sharing rules.']],
      [EP]),
    P('claude', 'Claude', 'Enterprise AI platform', 'Cl', '#D97757',
      'Anthropic’s Claude for teams that work with long documents, analysis and writing. DIMIYA configures workspaces, projects and access for secure use.',
      [['Team seats', '140'], ['Projects', '26'], ['Data retention', 'Policy set']], 'Claude for Work workspace',
      [['Set-up', 'SSO, roles and workspace configuration.'], ['Projects', 'Shared knowledge and instructions per team.'], ['Enablement', 'Use-case playbooks for analysis and drafting.']],
      [EP]),
    P('google-gemini', 'Google Gemini', 'Enterprise AI platform', 'G', '#4285F4',
      'Gemini across Gmail, Docs, Sheets and Meet for Google Workspace organisations, with admin policies and data protection configured properly.',
      [['Users enabled', '860'], ['Workspace apps', '6'], ['DLP rules', 'Active']], 'Gemini for Google Workspace',
      [['Enablement', 'Licence assignment and organisational unit policies.'], ['Security', 'Data protection, access and audit settings.'], ['Adoption', 'Training and scenarios by department.']],
      [EP]),
    P('github-copilot', 'GitHub Copilot', 'Developer AI', 'GH', '#24292F',
      'AI pair-programming for engineering teams, rolled out with policies for code suggestions, public-code matching and IP protection.',
      [['Developers', '95'], ['Suggestions accepted', '31%'], ['Policies', 'Org-wide']], 'GitHub Copilot Business',
      [['Roll-out', 'Seat management and IDE onboarding.'], ['Policy', 'Public-code filters and repository exclusions.'], ['Measurement', 'Usage and productivity reporting.']],
      [EP]),
    P('perplexity-enterprise', 'Perplexity Enterprise', 'Enterprise AI platform', 'Px', '#1F6F78',
      'Research assistant with cited answers across the web and internal files, deployed with SSO and data controls.',
      [['Seats', '60'], ['Internal sources', '3'], ['SSO', 'Enforced']], 'Perplexity Enterprise Pro',
      [['Set-up', 'SSO, file connectors and admin controls.'], ['Use cases', 'Market, competitor and policy research.'], ['Governance', 'Retention and sharing settings.']],
      [EP]),
    P('agentforce', 'Salesforce Agentforce', 'CRM AI', 'Af', '#00A1E0',
      'Autonomous agents inside Salesforce for service, sales and marketing, grounded in your CRM data and the Einstein Trust Layer.',
      [['Agents live', '3'], ['Cases deflected', '27%'], ['Trust Layer', 'Enabled']], 'Agentforce service agent',
      [['Design', 'Topics, actions and guardrails for each agent.'], ['Grounding', 'Data Cloud and knowledge article set-up.'], ['Operations', 'Testing, monitoring and tuning.']],
      [EP, CU]),
    P('zoom-ai', 'Zoom AI Companion', 'Collaboration AI', 'Zm', '#0B5CFF',
      'Meeting summaries, smart recordings and follow-ups across Zoom, configured to your retention and privacy policies.',
      [['Meetings summarised', '4,180'], ['Accounts', '520'], ['Policy', 'Configured']], 'Zoom AI Companion settings',
      [['Enablement', 'Account-level and group settings.'], ['Privacy', 'Recording, transcript and sharing policies.'], ['Adoption', 'Guidance for managers and teams.']],
      [EP]),
    P('notion-ai', 'Notion AI', 'Knowledge AI', 'N', '#191919',
      'AI search, writing and Q&A across your Notion workspace and connected apps, with workspace permissions respected.',
      [['Workspace members', '210'], ['Connected apps', '4'], ['Q&A', 'Enabled']], 'Notion AI workspace',
      [['Set-up', 'Workspace structure and connectors.'], ['Knowledge', 'Templates and page hygiene for better answers.'], ['Governance', 'Permissions and audit log review.']],
      [EP]),
    // Custom AI & agent development
    P('azure-ai-foundry', 'Azure AI Foundry', 'AI development platform', 'Az', '#0078D4',
      'Microsoft’s platform for building, evaluating and running AI apps and agents on Azure, inside your own security boundary.',
      [['Deployments', '7'], ['Evaluations', 'Automated'], ['Network', 'Private']], 'Azure AI Foundry project',
      [['Build', 'Model selection, prompt flow and agent services.'], ['Evaluate', 'Quality, safety and groundedness testing.'], ['Run', 'Private networking, scaling and cost control.']],
      [CU, AD]),
    P('openai-api', 'OpenAI API', 'Foundation models', 'OAI', '#0F1135',
      'GPT models for custom applications, assistants and agents, integrated with your systems and governed by your policies.',
      [['Apps in production', '5'], ['Avg latency', '1.4s'], ['Zero retention', 'Configured']], 'OpenAI API usage',
      [['Development', 'Assistants, tools and structured outputs.'], ['Optimisation', 'Model choice, caching and cost tuning.'], ['Safety', 'Moderation and output validation.']],
      [CU]),
    P('anthropic-api', 'Anthropic API', 'Foundation models', 'An', '#D97757',
      'Claude models for reasoning-heavy assistants, document analysis and agentic workflows, deployed directly or via cloud providers.',
      [['Apps in production', '3'], ['Context window', 'Long-form'], ['Tool use', 'Enabled']], 'Anthropic API workloads',
      [['Development', 'Agents with tool use and long-document reasoning.'], ['Deployment', 'Direct API, AWS Bedrock or Vertex AI.'], ['Evaluation', 'Accuracy and safety test suites.']],
      [CU]),
    P('aws-bedrock', 'AWS Bedrock', 'AI development platform', 'aws', '#232F3E',
      'Managed access to leading foundation models on AWS, with knowledge bases, agents and guardrails in your AWS account.',
      [['Models in use', '4'], ['Knowledge bases', '6'], ['Guardrails', 'Enforced']], 'Amazon Bedrock workspace',
      [['Build', 'Agents, knowledge bases and model customisation.'], ['Secure', 'VPC endpoints, IAM and guardrails.'], ['Operate', 'Monitoring, scaling and spend reports.']],
      [CU]),
    P('vertex-ai', 'Google Vertex AI', 'AI development platform', 'Vx', '#4285F4',
      'Google Cloud’s AI platform for Gemini and partner models, search and agent building, integrated with your data on GCP.',
      [['Endpoints', '5'], ['Agents', '2'], ['VPC-SC', 'Enabled']], 'Vertex AI project',
      [['Build', 'Gemini apps, agent builder and search.'], ['Data', 'BigQuery and Cloud Storage grounding.'], ['Operate', 'Monitoring, quotas and cost control.']],
      [CU]),
    P('langchain', 'LangChain', 'Framework', 'LC', '#1C3C3C',
      'Open-source framework for composing LLM applications: retrieval, tools, memory and model-agnostic integrations.',
      [['Services built', '9'], ['Model-agnostic', 'Yes'], ['Tracing', 'Enabled']], 'LangChain application stack',
      [['Retrieval', 'Document loaders, chunking and vector search.'], ['Tools', 'Connections to internal APIs and systems.'], ['Observability', 'Tracing and evaluation of each step.']],
      [CU, IN]),
    P('langgraph', 'LangGraph', 'Agent framework', 'LG', '#2F6FEB',
      'Stateful, controllable agent workflows with human-in-the-loop checkpoints for complex business processes.',
      [['Agent graphs', '4'], ['Human approvals', 'Built in'], ['State', 'Persistent']], 'LangGraph agent workflow',
      [['Design', 'Multi-step graphs with branches and retries.'], ['Control', 'Approval steps and escalation rules.'], ['Run', 'Deployment, monitoring and replay.']],
      [CU]),
    P('crewai', 'CrewAI', 'Agent framework', 'Cr', '#EB6658',
      'Multi-agent orchestration where specialist agents collaborate on research, analysis and operations tasks.',
      [['Crews', '3'], ['Agents', '11'], ['Tasks / day', '1,900']], 'CrewAI multi-agent system',
      [['Design', 'Roles, goals and tools for each agent.'], ['Orchestration', 'Sequential and hierarchical processes.'], ['Quality', 'Output checks and human review.']],
      [CU]),
    P('copilot-studio', 'Microsoft Copilot Studio', 'Low-code agents', 'CS', '#0F6CBD',
      'Build and publish custom copilots and agents for Teams, web and Microsoft 365, connected to your data and Power Platform.',
      [['Agents published', '8'], ['Channels', 'Teams · Web'], ['DLP', 'Applied']], 'Copilot Studio agents',
      [['Build', 'Topics, actions and knowledge sources.'], ['Connect', 'Power Automate flows and connectors.'], ['Govern', 'Environment strategy and DLP policies.']],
      [CU, AD]),
    // Security & governance
    P('purview', 'Microsoft Purview', 'Data governance', 'Pv', '#0F6CBD',
      'Data classification, sensitivity labels and DLP that follow your content into Copilot and other AI tools.',
      [['Labels applied', '412k'], ['AI DLP policies', '14'], ['AI hub', 'Enabled']], 'Purview AI hub',
      [['Classify', 'Sensitivity labels and auto-labelling.'], ['Protect', 'DLP for prompts, responses and uploads.'], ['Audit', 'AI interaction logging and eDiscovery.']],
      [GV, ST]),
    P('entra-id', 'Microsoft Entra ID', 'Identity', 'En', '#3B2FB8',
      'Identity and conditional access for every AI app and agent, so only the right people and workloads reach AI services.',
      [['Identities', '1,420'], ['MFA', '100%'], ['AI apps behind SSO', '12']], 'Entra ID access overview',
      [['Access', 'Conditional access for AI apps.'], ['Workload identity', 'Managed identities for agents.'], ['Reviews', 'Periodic access and licence reviews.']],
      [GV]),
    P('defender-cloud-apps', 'Defender for Cloud Apps', 'Shadow AI control', 'Df', '#0F1135',
      'Discover and control unsanctioned AI apps, and block risky uploads before data leaves the organisation.',
      [['AI apps discovered', '64'], ['Sanctioned', '9'], ['Blocked uploads', '312']], 'Shadow AI discovery',
      [['Discover', 'Visibility of every AI app in use.'], ['Control', 'Sanction, monitor or block by risk.'], ['Protect', 'Session policies for sensitive data.']],
      [GV]),
    P('content-safety', 'Azure AI Content Safety', 'AI safety', 'CS', '#E5484D',
      'Filters for harmful content, prompt injection and jailbreak attempts across your custom AI applications.',
      [['Prompts screened', '1.2M'], ['Injections blocked', '146'], ['Thresholds', 'Tuned']], 'Content Safety monitoring',
      [['Filter', 'Harm categories and severity thresholds.'], ['Shield', 'Prompt-injection and jailbreak detection.'], ['Review', 'Incident triage and tuning.']],
      [GV]),
    P('bedrock-guardrails', 'Bedrock Guardrails', 'AI safety', 'GR', '#FF9900',
      'Configurable safeguards on AWS for denied topics, PII redaction and grounding checks across Bedrock models.',
      [['Guardrails', '5'], ['PII redacted', 'Auto'], ['Grounding check', 'On']], 'Bedrock Guardrails policies',
      [['Topics', 'Denied topics and word filters.'], ['Privacy', 'PII detection and redaction.'], ['Accuracy', 'Contextual grounding checks.']],
      [GV]),
    P('sentinel', 'Microsoft Sentinel', 'Security monitoring', 'Se', '#0078D4',
      'Security monitoring for AI workloads: suspicious usage, data exfiltration and anomalous agent behaviour correlated in one SIEM.',
      [['AI data sources', '7'], ['Analytics rules', '38'], ['MTTR', '42 min']], 'Sentinel AI workbook',
      [['Collect', 'Logs from AI apps, gateways and identity.'], ['Detect', 'Rules for misuse and exfiltration.'], ['Respond', 'Playbooks and 24/7 triage.']],
      [GV, AD]),
    // Enterprise integrations
    P('sharepoint', 'SharePoint', 'Knowledge source', 'SP', '#038387',
      'Your documents and intranet as trusted AI knowledge, indexed with permissions intact and content kept fresh.',
      [['Sites indexed', '146'], ['Documents', '182k'], ['Permissions', 'Respected']], 'SharePoint knowledge index',
      [['Index', 'Incremental sync of sites and libraries.'], ['Clean', 'Oversharing fixes and archive policies.'], ['Ground', 'Answers with citations to source files.']],
      [IN]),
    P('salesforce', 'Salesforce', 'CRM', 'SF', '#00A1E0',
      'AI that reads and updates opportunities, cases and accounts, so assistants and agents act on live customer data.',
      [['Objects connected', '12'], ['Agent actions', '24'], ['Sync', 'Real-time']], 'Salesforce AI integration',
      [['Read', 'Customer context for assistants.'], ['Act', 'Create and update records via agents.'], ['Secure', 'Field-level security honoured.']],
      [IN, CU]),
    P('dynamics-365', 'Microsoft Dynamics 365', 'CRM & ERP', 'D', '#5B3FD6',
      'Connect Copilot and custom agents to Dynamics 365 Sales, Customer Service and Finance for AI inside everyday processes.',
      [['Modules', '4'], ['Copilot features', 'Enabled'], ['Custom actions', '16']], 'Dynamics 365 AI integration',
      [['Enable', 'Built-in Copilot capabilities.'], ['Extend', 'Custom actions and Dataverse grounding.'], ['Automate', 'Finance and service workflows.']],
      [IN]),
    P('servicenow', 'ServiceNow', 'ITSM', 'SN', '#62D84E',
      'AI-assisted service management: ticket triage, knowledge answers and automated fulfilment across IT and HR.',
      [['Tickets triaged', '68%'], ['KB articles', '3,400'], ['Flows', '22']], 'ServiceNow AI triage',
      [['Triage', 'Categorise and route tickets automatically.'], ['Answer', 'Self-service from the knowledge base.'], ['Fulfil', 'Agents complete standard requests.']],
      [IN]),
    P('sap', 'SAP', 'ERP', 'SAP', '#0FAAFF',
      'Bring ERP data into AI workflows for finance, procurement and supply chain, through secure APIs and integration layers.',
      [['APIs connected', '9'], ['Processes', '5'], ['Access', 'Role-based']], 'SAP AI integration',
      [['Connect', 'OData and BTP integration.'], ['Automate', 'Invoice, PO and supplier workflows.'], ['Govern', 'Role-based access and audit.']],
      [IN]),
    P('power-automate', 'Power Automate', 'Workflow automation', 'PA', '#0066FF',
      'Workflows that combine AI steps with approvals and system updates across Microsoft 365 and hundreds of connectors.',
      [['Flows', '48'], ['AI steps', '17'], ['Hours saved / mo', '640']], 'Power Automate AI flows',
      [['Design', 'AI Builder and Copilot-assisted flows.'], ['Integrate', 'Connectors to business systems.'], ['Govern', 'Environments and DLP policies.']],
      [IN, AD]),
    P('teams', 'Microsoft Teams', 'Collaboration', 'T', '#4B53BC',
      'Put assistants and agents where people already work, with Teams apps, bots and meeting intelligence.',
      [['Agents in Teams', '6'], ['Daily chats', '2,300'], ['Channels', 'All staff']], 'Teams AI apps',
      [['Publish', 'Agents and copilots as Teams apps.'], ['Notify', 'Proactive updates and approvals.'], ['Meetings', 'Recap and action extraction.']],
      [IN, EP]),
    P('snowflake', 'Snowflake', 'Data platform', 'Sn', '#29B5E8',
      'Governed data for AI: Cortex functions, semantic models and secure sharing to power analytics assistants.',
      [['Tables', '1,200'], ['Semantic models', '4'], ['Masking', 'Applied']], 'Snowflake AI data layer',
      [['Prepare', 'Semantic models and clean data.'], ['Query', 'Natural-language analytics.'], ['Protect', 'Masking and row access policies.']],
      [IN]),
    P('databricks', 'Databricks', 'Data & AI platform', 'Db', '#FF3621',
      'Lakehouse for training, retrieval and serving AI models on your own data, with Unity Catalog governance.',
      [['Vector indexes', '6'], ['Models served', '3'], ['Unity Catalog', 'Enabled']], 'Databricks AI workspace',
      [['Retrieve', 'Vector search over governed data.'], ['Serve', 'Model serving and monitoring.'], ['Govern', 'Lineage and access via Unity Catalog.']],
      [IN, CU])
  ];

  window.DMY_AI_TABS = [
    { k: 'platforms', label: 'Enterprise AI Platforms', items: ['m365-copilot', 'chatgpt-enterprise', 'claude', 'google-gemini', 'github-copilot', 'perplexity-enterprise', 'agentforce', 'zoom-ai', 'notion-ai'] },
    { k: 'custom', label: 'Custom AI & Agent Development', items: ['azure-ai-foundry', 'openai-api', 'anthropic-api', 'aws-bedrock', 'vertex-ai', 'langchain', 'langgraph', 'crewai', 'copilot-studio'] },
    { k: 'security', label: 'AI Security & Governance', items: ['purview', 'entra-id', 'defender-cloud-apps', 'content-safety', 'bedrock-guardrails', 'sentinel'] },
    { k: 'integrations', label: 'Enterprise Integrations', items: ['sharepoint', 'salesforce', 'dynamics-365', 'servicenow', 'sap', 'power-automate', 'teams', 'snowflake', 'databricks'] }
  ];

  /* ---------------------------------------------------------------- hero metric cards */
  window.DMY_HERO_SLOTS = function (h) {
    return [
      [{ k: 'Copilot weekly active', v: '84%', c: h.line([41, 48, 55, 59, 66, 70, 76, 81, 84], '#7A4DFF', true), dot: '#7A4DFF' },
       { k: 'Prompts today', v: '18,204', c: h.bars([30, 42, 38, 55, 61, 58, 72, 80, 77, 94], '#C9BDFE', '#7A4DFF'), dot: '#7A4DFF' }],
      [{ k: 'Knowledge indexed', v: '182k docs', c: h.dotsMap(), dot: '#0094FF' },
       { k: 'Agents in production', v: '12', c: h.ticks(26, -1), dot: '#0094FF' }],
      [{ k: 'Answer accuracy', v: '96%', c: h.hbars([71, 84, 96, 60], '#EF0091'), dot: '#EF0091' },
       { k: 'Sensitive data blocked', v: '312', c: '<span class="mc-ok">All prompts screened · 0 policy breaches</span>', dot: '#EF0091' }],
      [{ k: 'Hours saved', v: '2,140 / month', c: h.bars([18, 26, 31, 40, 47, 58, 66, 74, 88, 100], '#FFC27A', '#FF9500'), dot: '#FF9500' },
       { k: 'Use cases live', v: '9 of 14', c: h.bars([20, 20, 35, 35, 50, 50, 64, 64, 78, 100], '#FFD9A8', '#FF9500'), dot: '#FF9500' }],
      [{ k: 'Cost per process', v: '−37%', c: h.line([22, 21, 19, 18, 16, 15, 14, 13, 12], '#12B886', true), dot: '#12B886' },
       { k: 'Policy coverage', v: '100%', c: h.hbars([100, 100, 100, 100], '#12B886'), dot: '#12B886' }]
    ];
  };
})();
