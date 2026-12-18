/* DIMIYA Tech — Cybersecurity page data (Webflow CMS stand-ins).
     window.DMY_MS            — CMS "Cybersecurity Services" (service popup, read by js/managed-services.js)
     window.DMY_MS_EXTRA      — per-service popup footer copy
     window.DMY_INTEGRATIONS  — CMS "Security Platforms" (spec drawer, read by js/ms-integrations.js)
     window.DMY_HERO_SLOTS    — hero metric cards (read by js/ms-hero.js) */
(function () {
  'use strict';

  window.DMY_MS = [
    {
      slug: 'soc-mdr', label: 'Security Operations Centre (SOC) & MDR', color: '#EF0091',
      title: 'Security Operations Centre (SOC) & MDR',
      summary: 'Security monitoring, managed detection and response, threat intelligence and threat hunting to help your organisation identify and respond to cyber threats.',
      included: ['24/7 Security Monitoring', 'Managed Detection & Response', 'SIEM Monitoring & Management', 'Threat Intelligence', 'Threat Hunting', 'Incident Response'],
      outcomes: [
        { t: 'Better Visibility', d: 'Understand security activity across your technology environment.' },
        { t: 'Earlier Threat Detection', d: 'Identify suspicious activity through monitoring and threat intelligence.' },
        { t: 'Coordinated Response', d: 'Support investigation and response to security incidents.' }
      ],
      ecosystem: ['Microsoft Sentinel', 'Microsoft Defender', 'CrowdStrike', 'Microsoft Entra ID', 'Palo Alto Networks', 'Fortinet'],
      foot: ['Let’s discuss your security monitoring needs.', 'Speak with our team about monitoring, detection and response for your environment.']
    },
    {
      slug: 'vapt', label: 'Vulnerability Assessment & Penetration Testing (VAPT)', color: '#FF9500',
      title: 'Vulnerability Assessment & Penetration Testing (VAPT)',
      summary: 'Identify vulnerabilities through security assessments, penetration testing and adversarial exercises, with clear guidance on what to fix first.',
      included: ['Vulnerability Assessments', 'External & Internal Penetration Testing', 'Web Application Testing', 'Cloud Configuration Reviews', 'Red & Blue Team Exercises', 'Remediation Retesting'],
      outcomes: [
        { t: 'Known Weaknesses', d: 'A clear view of the vulnerabilities that matter most in your environment.' },
        { t: 'Prioritised Remediation', d: 'Findings ranked by risk, with practical guidance for your team.' },
        { t: 'Verified Fixes', d: 'Retesting confirms that remediated issues are closed.' }
      ],
      ecosystem: ['Microsoft Defender', 'AWS', 'Azure', 'Cisco', 'Fortinet', 'Palo Alto Networks'],
      foot: ['Let’s discuss your testing requirements.', 'Speak with our team about scope, timing and the systems you want assessed.']
    },
    {
      slug: 'ai-security', label: 'AI Security & Governance', color: '#7A4DFF',
      title: 'AI Security & Governance',
      summary: 'Assess AI risks, establish governance and support secure AI adoption across your organisation.',
      included: ['AI Risk Assessments', 'AI Usage Policies', 'Data Protection for AI Tools', 'Access & Identity Controls', 'Monitoring of AI Usage', 'Responsible AI Guidance'],
      outcomes: [
        { t: 'Safer Adoption', d: 'Use AI tools with the right guardrails for your data and people.' },
        { t: 'Clear Governance', d: 'Policies and ownership that define how AI is used.' },
        { t: 'Reduced Data Risk', d: 'Controls that help keep sensitive information out of the wrong tools.' }
      ],
      ecosystem: ['Microsoft Security', 'Microsoft Entra ID', 'Microsoft Defender', 'Azure'],
      foot: ['Let’s discuss your AI security needs.', 'Speak with our team about the AI tools your organisation uses or plans to adopt.']
    },
    {
      slug: 'grc', label: 'Governance, Risk & Compliance', color: '#3B2FB8',
      title: 'Governance, Risk & Compliance',
      summary: 'Align security policies, risk management and governance with recognised frameworks.',
      included: ['Security Policies & Standards', 'Risk Assessments & Registers', 'Compliance Gap Analysis', 'ISO 27001 Alignment', 'Essential Eight Maturity Assessments', 'Board & Executive Reporting'],
      outcomes: [
        { t: 'Clear Accountability', d: 'Defined ownership of security risks and decisions.' },
        { t: 'Framework Alignment', d: 'Controls mapped to the standards that matter to your organisation.' },
        { t: 'Informed Leadership', d: 'Reporting that helps executives understand and prioritise risk.' }
      ],
      ecosystem: ['Microsoft Security', 'Microsoft Entra ID', 'AWS', 'Azure'],
      foot: ['Let’s discuss your compliance requirements.', 'Speak with our team about the frameworks and obligations relevant to your organisation.']
    },
    {
      slug: 'identity-cloud-security', label: 'Identity, Infrastructure & Cloud Security', color: '#0094FF',
      title: 'Identity, Infrastructure & Cloud Security',
      summary: 'Strengthen access controls and protection across identities, endpoints, networks and cloud environments.',
      included: ['Identity & Access Management', 'Multi-Factor Authentication', 'Conditional Access', 'Endpoint Protection', 'Network & Firewall Security', 'Cloud Security Posture Management'],
      outcomes: [
        { t: 'Stronger Access Control', d: 'The right people have the right access, and nothing more.' },
        { t: 'Protected Endpoints', d: 'Devices secured and monitored wherever people work.' },
        { t: 'Secure Cloud', d: 'Cloud environments configured against recognised baselines.' }
      ],
      ecosystem: ['Microsoft Entra ID', 'Microsoft Defender', 'CrowdStrike', 'AWS', 'Azure', 'Fortinet'],
      foot: ['Let’s discuss your identity and cloud security.', 'Speak with our team about access, endpoints and cloud protection across your environment.']
    },
    {
      slug: 'security-architecture', label: 'Security Architecture & Engineering', color: '#12B886',
      title: 'Security Architecture & Engineering',
      summary: 'Review and design security architecture, controls and secure cloud environments.',
      included: ['Security Architecture Reviews', 'Zero Trust Design', 'Secure Cloud Landing Zones', 'Network Segmentation', 'Security Tooling Implementation', 'Control Validation'],
      outcomes: [
        { t: 'Security by Design', d: 'Controls built into your architecture from the start.' },
        { t: 'Consistent Controls', d: 'A coherent set of protections across environments.' },
        { t: 'Room to Grow', d: 'An architecture that can adapt as your organisation changes.' }
      ],
      ecosystem: ['Azure', 'AWS', 'Palo Alto Networks', 'Cisco', 'Fortinet', 'Microsoft Security'],
      foot: ['Let’s discuss your security architecture.', 'Speak with our team about reviewing or designing controls for your environment.']
    },
    {
      slug: 'incident-response', label: 'Incident Response & Recovery', color: '#EF0091',
      title: 'Incident Response & Recovery',
      summary: 'Investigate breaches, support recovery and strengthen business continuity.',
      included: ['Incident Investigation', 'Containment & Eradication', 'Forensic Analysis', 'Recovery Support', 'Incident Response Planning', 'Post-Incident Reviews'],
      outcomes: [
        { t: 'Faster Containment', d: 'A coordinated response that limits the spread of an incident.' },
        { t: 'Reduced Disruption', d: 'Support to restore critical operations as quickly as possible.' },
        { t: 'Stronger Resilience', d: 'Lessons learned turned into improvements for the future.' }
      ],
      ecosystem: ['Microsoft Sentinel', 'Microsoft Defender', 'CrowdStrike', 'N-able'],
      foot: ['Need help with an incident?', 'Speak with our team about response support, recovery and incident readiness.']
    },
    {
      slug: 'security-awareness', label: 'Security Awareness & Human Risk', color: '#FF9500',
      title: 'Security Awareness & Human Risk',
      summary: 'Build security awareness through training, phishing simulations and human risk assessments.',
      included: ['Security Awareness Training', 'Phishing Simulations', 'Human Risk Assessments', 'Role-Based Training', 'Policy Acknowledgement', 'Awareness Reporting'],
      outcomes: [
        { t: 'Aware People', d: 'Employees who recognise and report suspicious activity.' },
        { t: 'Measurable Progress', d: 'Reporting that shows how behaviour changes over time.' },
        { t: 'Security Culture', d: 'Security becomes part of everyday ways of working.' }
      ],
      ecosystem: ['Microsoft Security', 'Microsoft Defender', 'Microsoft Entra ID'],
      foot: ['Let’s discuss your security awareness programme.', 'Speak with our team about training, simulations and human risk across your organisation.']
    }
  ];

  window.DMY_MS_EXTRA = function (s, modal) {
    var h = modal.querySelector('.msm-foot h4'), p = modal.querySelector('.msm-foot p');
    if (s.foot && h && p) { h.textContent = s.foot[0]; p.textContent = s.foot[1]; }
  };

  var SOC = 'Security Operations Centre (SOC) & MDR', VA = 'Vulnerability Assessment & Penetration Testing (VAPT)', AI = 'AI Security & Governance',
      GRC = 'Governance, Risk & Compliance', IDC = 'Identity, Infrastructure & Cloud Security', ARC = 'Security Architecture & Engineering',
      IR = 'Incident Response & Recovery', AW = 'Security Awareness & Human Risk';
  window.DMY_INTEGRATIONS = [
    { slug: 'microsoft-security', name: 'Microsoft Security', cat: 'Security suite', mono: 'MS', color: '#0078D4',
      desc: 'The Microsoft security stack configured, monitored and improved as one platform, from identity and endpoints to email, data and cloud.',
      fig: [['Secure Score', '82%'], ['Policies managed', '64'], ['Reviews', 'Monthly']], caption: 'Microsoft security posture overview',
      rows: [['Assessment', 'Review of licences, configuration and Secure Score.'], ['Hardening', 'Baseline policies across identity, devices and data.'], ['Monitoring', 'Alerts correlated across the Microsoft stack.'], ['Improvement', 'Prioritised roadmap of security improvements.']],
      services: [IDC, GRC, AW] },
    { slug: 'microsoft-sentinel', name: 'Microsoft Sentinel', cat: 'SIEM & SOAR', mono: 'Se', color: '#0062AD',
      desc: 'Cloud-native SIEM deployed, tuned and monitored by the DIMIYA SOC, with data connectors, analytics rules and automated playbooks.',
      fig: [['Data sources', '38'], ['Analytics rules', '210'], ['Monitoring', '24/7']], caption: 'Sentinel workspace in the DIMIYA SOC',
      rows: [['Deployment', 'Workspace design, data connectors and retention.'], ['Detection', 'Analytics rules tuned to your environment.'], ['Automation', 'Playbooks for triage and containment.'], ['Operations', '24/7 monitoring and threat hunting.']],
      services: [SOC, IR] },
    { slug: 'microsoft-defender', name: 'Microsoft Defender', cat: 'XDR', mono: 'De', color: '#5B3FD6',
      desc: 'Defender for Endpoint, Office 365, Identity and Cloud configured and monitored to detect and stop threats across your estate.',
      fig: [['Devices onboarded', '1,302'], ['Mailboxes', '1,140'], ['Auto-remediation', 'On']], caption: 'Defender XDR incidents view',
      rows: [['Endpoint', 'EDR onboarding, attack surface reduction and isolation.'], ['Email', 'Anti-phishing, safe links and attachments.'], ['Identity', 'Detection of identity-based attacks.'], ['Response', 'Investigation and remediation by our SOC.']],
      services: [SOC, IDC, IR] },
    { slug: 'microsoft-entra-id', name: 'Microsoft Entra ID', cat: 'Identity', mono: 'ID', color: '#0094FF',
      desc: 'Identity as your first line of defence: MFA, conditional access, privileged access and lifecycle management configured to a Zero Trust baseline.',
      fig: [['MFA coverage', '100%'], ['CA policies', '18'], ['Privileged roles', 'Just-in-time']], caption: 'Conditional access policies',
      rows: [['Access', 'MFA, conditional access and passwordless sign-in.'], ['Privilege', 'Privileged Identity Management and access reviews.'], ['Lifecycle', 'Joiner, mover and leaver automation.'], ['Monitoring', 'Risky sign-in and identity threat detection.']],
      services: [IDC, AI, GRC] },
    { slug: 'aws', name: 'AWS', cat: 'Public cloud', mono: 'aws', color: '#232F3E',
      desc: 'AWS environments secured with guardrails, posture management and monitoring, so workloads stay aligned with your security baseline.',
      fig: [['Accounts', '4'], ['Guardrails', '120'], ['Findings open', '2']], caption: 'AWS security posture',
      rows: [['Guardrails', 'Organisation policies and account baselines.'], ['Posture', 'Security Hub and configuration checks.'], ['Detection', 'GuardDuty findings sent to the SOC.'], ['Testing', 'Cloud configuration reviews and penetration tests.']],
      services: [IDC, ARC, VA] },
    { slug: 'azure', name: 'Azure', cat: 'Public cloud', mono: 'Az', color: '#0078D4',
      desc: 'Secure Azure landing zones and continuous posture management with Defender for Cloud, Azure Policy and network controls.',
      fig: [['Subscriptions', '3'], ['Policy compliance', '92%'], ['Defender plans', 'On']], caption: 'Defender for Cloud recommendations',
      rows: [['Landing zones', 'Secure foundations for new workloads.'], ['Posture', 'Recommendations tracked and remediated.'], ['Network', 'Segmentation, firewalls and private endpoints.'], ['Monitoring', 'Cloud alerts sent to the SOC.']],
      services: [IDC, ARC, AI] },
    { slug: 'crowdstrike', name: 'CrowdStrike', cat: 'Endpoint protection', mono: 'CS', color: '#E01F3D',
      desc: 'CrowdStrike Falcon deployed and monitored for endpoint detection and response, with threat intelligence and fast containment.',
      fig: [['Sensors', '1,302'], ['Prevention policy', 'Aggressive'], ['Containment', 'One click']], caption: 'Falcon detections dashboard',
      rows: [['Deployment', 'Sensor rollout and policy configuration.'], ['Detection', 'Behavioural detections triaged by our SOC.'], ['Response', 'Host containment and remote remediation.'], ['Intelligence', 'Threat intelligence applied to investigations.']],
      services: [SOC, IDC, IR] },
    { slug: 'cisco', name: 'Cisco', cat: 'Network security', mono: 'Ci', color: '#049FD9',
      desc: 'Secure network infrastructure, from switching and wireless to firewalls and secure access, designed and maintained by our engineers.',
      fig: [['Sites', '12'], ['Firewalls', '8'], ['Config backups', 'Daily']], caption: 'Network security overview',
      rows: [['Design', 'Segmented, resilient network architecture.'], ['Firewalls', 'Rule reviews and policy hardening.'], ['Access', 'Secure remote access and NAC.'], ['Operations', 'Patching, backups and monitoring.']],
      services: [ARC, IDC, VA] },
    { slug: 'fortinet', name: 'Fortinet', cat: 'Firewall & SASE', mono: 'Ft', color: '#DA291C',
      desc: 'FortiGate firewalls and Fortinet security fabric configured for protection, visibility and secure connectivity across sites.',
      fig: [['FortiGates', '10'], ['IPS', 'Enabled'], ['Rule reviews', 'Quarterly']], caption: 'Fortinet security fabric',
      rows: [['Firewalls', 'Deployment, hardening and rule reviews.'], ['SD-WAN', 'Secure, resilient connectivity between sites.'], ['Threat protection', 'IPS, web filtering and sandboxing.'], ['Logging', 'Events forwarded to the SOC.']],
      services: [IDC, ARC, SOC] },
    { slug: 'palo-alto-networks', name: 'Palo Alto Networks', cat: 'Next-gen firewall', mono: 'PA', color: '#FA582D',
      desc: 'Palo Alto next-generation firewalls and Prisma solutions designed and managed to protect networks, users and cloud workloads.',
      fig: [['Firewalls', '6'], ['Policies', '340'], ['Threat prevention', 'On']], caption: 'Firewall policy optimisation',
      rows: [['Design', 'Zone-based architecture and policy design.'], ['Optimisation', 'Rule clean-up and least-privilege policies.'], ['Prevention', 'Threat prevention and URL filtering.'], ['Cloud', 'Protection for cloud and remote users.']],
      services: [ARC, IDC, SOC] },
    { slug: 'n-able', name: 'N-able', cat: 'RMM & endpoint', mono: 'Na', color: '#2D9CDB',
      desc: 'Remote monitoring, patching and endpoint security through N-able, so devices stay updated, monitored and recoverable.',
      fig: [['Devices', '1,302'], ['Patch compliance', '97%'], ['Backup', 'Daily']], caption: 'N-able device health',
      rows: [['Monitoring', 'Device health and alerting.'], ['Patching', 'Automated OS and third-party patching.'], ['Security', 'Endpoint protection and response.'], ['Recovery', 'Backup and restore for critical devices.']],
      services: [IDC, IR] }
  ];

  window.DMY_HERO_SLOTS = function (h) {
    return [
      [{ k: 'Threats blocked today', v: '1,284', c: h.bars([40, 52, 46, 60, 58, 72, 66, 80, 88, 96], '#FFB3DD', '#EF0091'), dot: '#EF0091' },
       { k: 'Mean time to respond', v: '14 min', c: h.line([38, 34, 30, 31, 26, 22, 20, 18, 16], '#EF0091', true), dot: '#EF0091' }],
      [{ k: 'Endpoints protected', v: '1,302', c: h.dotsMap(), dot: '#7A4DFF' },
       { k: 'Secure Score', v: '82%', c: h.hbars([82, 70, 91, 64], '#7A4DFF'), dot: '#7A4DFF' }],
      [{ k: 'Critical vulnerabilities', v: '0 open', c: '<span class="mc-ok">All criticals patched within SLA</span>', dot: '#12B886' },
       { k: 'MFA coverage', v: '100%', c: h.hbars([100, 100, 100, 100], '#12B886'), dot: '#12B886' }],
      [{ k: 'Phishing click rate', v: '4%', c: h.line([18, 15, 13, 11, 9, 8, 6, 5, 4], '#FF9500', true), dot: '#FF9500' },
       { k: 'Training completed', v: '96%', c: h.bars([50, 58, 64, 70, 76, 82, 86, 90, 94, 96], '#FFD9A8', '#FF9500'), dot: '#FF9500' }],
      [{ k: 'SOC monitoring', v: '24/7', c: h.ticks(26, 17), dot: '#0094FF' },
       { k: 'Essential Eight', v: 'ML2', c: h.hbars([100, 100, 88, 76], '#0094FF'), dot: '#0094FF' }]
    ];
  };
})();
