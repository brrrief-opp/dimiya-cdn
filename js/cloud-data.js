/* DIMIYA Tech — DIMIYA Cloud page: page data.
   Loaded BEFORE managed-services.js / ms-hero.js / ms-integrations.js, which read these globals:
     window.DMY_MS            — CMS "Cloud Solutions" (popup content; same fields as Managed Services)
     window.DMY_INTEGRATIONS  — CMS "Cloud Platforms" (spec drawer)
     window.DMY_HERO_SLOTS    — hero metric cards */
(function () {
  'use strict';

  window.DMY_MS = [
    {
      slug: 'private-cloud-hosting', label: 'Private Cloud Hosting', color: '#0094FF',
      title: 'Private Cloud Hosting',
      summary: 'Dedicated, secure cloud environments tailored to your organisation’s requirements.',
      included: ['Dedicated infrastructure', 'Secure hosting', 'Enterprise applications hosting', 'Managed hosting services', 'High availability environments'],
      outcomes: [
        { t: 'Greater control', d: 'A cloud environment tailored to your critical systems, applications and data.' },
        { t: 'Reliable performance', d: 'Infrastructure designed to support business-critical workloads.' },
        { t: 'Room to grow', d: 'A hosting environment that can evolve with your organisation’s requirements.' }
      ],
      ecosystem: ['VMware', 'Veeam', 'Microsoft Azure', 'Microsoft 365']
    },
    {
      slug: 'hybrid-cloud', label: 'Hybrid Cloud Solutions', color: '#7A4DFF',
      title: 'Hybrid Cloud Solutions',
      summary: 'Connect on-premise and cloud environments through secure hybrid architectures.',
      included: ['Hybrid architecture design', 'Secure site-to-cloud connectivity', 'Workload placement strategy', 'Unified identity and access', 'Centralised monitoring and management'],
      outcomes: [
        { t: 'Flexibility', d: 'Run each workload where it performs best, on-premise or in the cloud.' },
        { t: 'Protected investment', d: 'Keep the value of existing infrastructure while you modernise.' },
        { t: 'One operating model', d: 'Consistent security, management and support across every environment.' }
      ],
      ecosystem: ['Microsoft Azure', 'AWS', 'VMware', 'Microsoft 365']
    },
    {
      slug: 'disaster-recovery', label: 'Disaster Recovery & Business Continuity', color: '#EF0091',
      title: 'Disaster Recovery & Business Continuity',
      summary: 'Protect critical systems and minimise disruption through resilient recovery solutions.',
      included: ['Business impact and risk assessment', 'Recovery objectives (RPO / RTO) design', 'Replication to a secondary site or cloud', 'Documented recovery runbooks', 'Scheduled failover testing'],
      outcomes: [
        { t: 'Less disruption', d: 'Critical services come back quickly when something goes wrong.' },
        { t: 'Tested confidence', d: 'Regular failover tests prove the plan works before you need it.' },
        { t: 'Compliance support', d: 'Evidence of continuity planning for auditors, insurers and regulators.' }
      ],
      ecosystem: ['Veeam', 'VMware', 'Microsoft Azure', 'AWS']
    },
    {
      slug: 'backup-recovery', label: 'Backup & Recovery', color: '#FF9500',
      title: 'Backup & Recovery',
      summary: 'Protect business-critical data through enterprise-grade backup solutions.',
      included: ['Server, database and VM backup', 'Microsoft 365 backup', 'Immutable and off-site copies', 'Backup monitoring and reporting', 'Regular restore testing'],
      outcomes: [
        { t: 'Data protected', d: 'Business-critical data is copied securely and kept off-site.' },
        { t: 'Ransomware resilience', d: 'Immutable copies that attackers cannot change or delete.' },
        { t: 'Fast restores', d: 'Files, mailboxes and full systems recovered when you need them.' }
      ],
      ecosystem: ['Veeam', 'Microsoft 365', 'Microsoft Azure', 'AWS']
    },
    {
      slug: 'cloud-migration', label: 'Cloud Migration Services', color: '#12B886',
      title: 'Cloud Migration Services',
      summary: 'Move applications, workloads and infrastructure to the cloud with confidence.',
      included: ['Cloud readiness assessment', 'Migration strategy and wave planning', 'Application and workload migration', 'Testing, cut-over and hypercare', 'Post-migration optimisation'],
      outcomes: [
        { t: 'Lower risk', d: 'Planned migration waves with testing and rollback at every stage.' },
        { t: 'Minimal downtime', d: 'Cut-overs scheduled around your business, not the other way round.' },
        { t: 'Optimised from day one', d: 'Right-sized workloads and costs reviewed after go-live.' }
      ],
      ecosystem: ['Microsoft Azure', 'AWS', 'VMware', 'Microsoft 365']
    }
  ];

  /* ---------------------------------------------------------------- platforms (drawer) */
  var PH = 'Private Cloud Hosting', HY = 'Hybrid Cloud Solutions', DR = 'Disaster Recovery & Business Continuity', BK = 'Backup & Recovery', MG = 'Cloud Migration Services';
  window.DMY_INTEGRATIONS = [
    { slug: 'microsoft-azure', name: 'Microsoft Azure', cat: 'Public cloud', mono: 'Az', color: '#0078D4',
      desc: 'DIMIYA designs, migrates and manages Azure environments, from landing zones and networking to backup, disaster recovery and cost optimisation.',
      fig: [['Subscriptions', '6'], ['Monthly spend', '−22%'], ['Secure Score', '81%']], caption: 'Azure environment in the DIMIYA cloud console',
      rows: [['Landing zone', 'Subscriptions, networking, identity and policy set up to best practice.'], ['Migration', 'Servers, databases and applications moved in planned waves.'], ['Hybrid', 'Site-to-site VPN, ExpressRoute and Azure Arc for on-premise servers.'], ['Optimisation', 'Right-sizing, reservations and monthly cost reviews.']],
      services: [HY, MG, DR] },
    { slug: 'aws', name: 'AWS', cat: 'Public cloud', mono: 'aws', color: '#232F3E',
      desc: 'Secure, well-architected AWS environments for organisations that run on Amazon Web Services or use it alongside private and hybrid cloud.',
      fig: [['Accounts', '4'], ['Regions', '2'], ['Uptime', '99.98%']], caption: 'AWS organisation overview',
      rows: [['Architecture', 'Multi-account structure, VPC design and guardrails.'], ['Migration', 'Re-host and re-platform moves with minimal downtime.'], ['Resilience', 'Cross-region backup and recovery for critical workloads.'], ['Cost', 'Usage reporting, savings plans and right-sizing.']],
      services: [HY, MG, DR] },
    { slug: 'vmware', name: 'VMware', cat: 'Virtualisation', mono: 'vm', color: '#607078',
      desc: 'The virtualisation layer behind DIMIYA private cloud hosting. We build, patch and manage vSphere clusters, and help you plan your VMware future.',
      fig: [['Hosts', '12'], ['VMs', '214'], ['Cluster HA', 'Enabled']], caption: 'vSphere cluster in DIMIYA private cloud',
      rows: [['Private cloud', 'Dedicated vSphere clusters with high availability.'], ['Operations', 'Patching, capacity planning and performance tuning.'], ['Hybrid', 'Workload mobility between on-premise and cloud.'], ['Licensing', 'Advice on licensing changes and platform options.']],
      services: [PH, HY, DR] },
    { slug: 'veeam', name: 'Veeam', cat: 'Backup & recovery', mono: 'V', color: '#00B336',
      desc: 'Enterprise backup and replication for servers, VMs, cloud workloads and Microsoft 365, with immutable copies and regular restore testing.',
      fig: [['Protected workloads', '386'], ['Job success', '99.6%'], ['Immutable copies', 'On']], caption: 'Veeam backup jobs in the DIMIYA console',
      rows: [['Backup', 'Scheduled jobs for VMs, servers, databases and Microsoft 365.'], ['Replication', 'Continuous replication to a secondary site or cloud.'], ['Protection', 'Immutable, encrypted and off-site copies.'], ['Testing', 'Automated restore verification and reports.']],
      services: [BK, DR, PH] },
    { slug: 'microsoft-365', name: 'Microsoft 365', cat: 'Productivity cloud', mono: 'M', color: '#D83B01',
      desc: 'Microsoft 365 tenants migrated, secured and backed up as part of your wider cloud environment, so mail, files and Teams stay protected.',
      fig: [['Mailboxes', '1,302'], ['OneDrive & SharePoint', '14 TB'], ['Backup', 'Daily']], caption: 'Microsoft 365 tenant protection',
      rows: [['Migration', 'Mailbox, file server and tenant-to-tenant migrations.'], ['Backup', 'Independent backup of Exchange, OneDrive, SharePoint and Teams.'], ['Security', 'Conditional access, MFA and data protection policies.'], ['Integration', 'Identity connected to your hybrid and cloud environments.']],
      services: [BK, MG, HY] }
  ];

  /* ---------------------------------------------------------------- hero metric cards */
  window.DMY_HERO_SLOTS = function (h) {
    return [
      [{ k: 'Platform uptime', v: '99.99%', c: h.line([96, 97, 99, 98, 99, 100, 99, 100, 100], '#0094FF', true), dot: '#0094FF' },
       { k: 'Workloads hosted', v: '214 VMs', c: h.bars([40, 46, 52, 58, 63, 70, 74, 82, 88, 96], '#9ED4FF', '#0094FF'), dot: '#0094FF' }],
      [{ k: 'Regions & sites', v: '6', c: h.dotsMap(), dot: '#7A4DFF' },
       { k: 'Hybrid link latency', v: '12 ms', c: h.ticks(26, -1), dot: '#7A4DFF' }],
      [{ k: 'Recovery point', v: '15 min', c: h.hbars([100, 100, 92, 100], '#EF0091'), dot: '#EF0091' },
       { k: 'Last DR test', v: 'Passed', c: '<span class="mc-ok">Failover in 42 min · target 1 hour</span>', dot: '#EF0091' }],
      [{ k: 'Backup jobs today', v: '386 / 386', c: h.bars([70, 82, 76, 90, 88, 94, 92, 98, 96, 100], '#FFD9A8', '#FF9500'), dot: '#FF9500' },
       { k: 'Immutable copies', v: '30 days', c: h.bars([20, 28, 36, 44, 52, 60, 68, 76, 88, 100], '#FFC27A', '#FF9500'), dot: '#FF9500' }],
      [{ k: 'Monthly cloud spend', v: '−31%', c: h.line([30, 29, 27, 25, 22, 20, 19, 18, 17], '#12B886', true), dot: '#12B886' },
       { k: 'Migration waves', v: '3 of 4', c: h.hbars([100, 100, 100, 46], '#12B886'), dot: '#12B886' }]
    ];
  };
})();
