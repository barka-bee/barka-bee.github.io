/* All page content lives here. Edit this file, commit, done.

   Sessions sort themselves: anything dated today or later shows under
   "Upcoming sessions", everything else under "Latest sessions". */

window.SITE = {
  /* The "Slides and presentations" link on the home page. The slides page lists
     every session below that has a `slides` PDF. */
  slides: { live: true, url: "slides/" },

  /* One entry per public session, newest first (the order does not matter,
     the page sorts by date). Kept in line with the Notion database
     "Conferences and Public Sessions".

     date:    YYYY-MM-DD. Add precision: "month" when the exact day is not public.
     url:     the session or event page. The title links to it.
     video:   recording. Shows a "Watch" button.
     slides:  a deck anyone can open. Shows a "Presentation" button. PDFs live in
              the slides/ folder; only put reviewed, redacted copies there.
     tickets: registration page. Shows a "Tickets" button on upcoming sessions.
     with:    co-speaker(s). */
  sessions: [
    {
      date: "2026-12-22",
      event: "DevOpsDays Tel Aviv 2026",
      place: "Tel Aviv",
      title: "Dead buckets, live agents",
      url: "https://tlvcommunity.dev/devopsdays.html",
      tickets: "https://in10t.ai/devopsdays-tlv-2026"
    },
    {
      date: "2026-11-11",
      event: "Cyber Week 2026, When AI Meets Cyber",
      place: "Tel Aviv",
      title: "When Agents Go Rogue",
      url: "https://cyberweektau.com/events/when-ai-meets-cyber/",
      video: "https://www.youtube.com/watch?v=ulw0CkKgFOM",
      slides: "slides/off-script-at-scale-cyber-week-2026.pdf"
    },
    {
      date: "2026-10-23",
      event: "AGNTCon + MCPCon North America 2026",
      place: "San Jose",
      title: "Breaking the Agentic Loop: Multi-Turn Exploits Against Tool-Using AI Agents",
      url: "https://events.linuxfoundation.org/archive/2026/agntcon-mcpcon-north-america/program/schedule/?id=1234128",
      slides: "slides/breaking-the-agentic-loop-agntcon-mcpcon-2026.pdf"
    },
    {
      date: "2026-10-06",
      event: "AppSec Israel 2026",
      place: "Tel Aviv",
      title: "Off Script at Scale: Analyzing Rogue Agents Across 86K Repos and a Year of Production Incidents",
      url: "https://appsecdayisrael2026.sched.com/event/2WQZD/off-script-at-scale-analyzing-rogue-agents-across-86k-repos-and-a-year-of-production-incidents",
      video: "https://www.youtube.com/watch?v=sgQCWwbC9gc",
      slides: "slides/off-script-at-scale-appsec-israel-2026.pdf"
    },
    {
      date: "2026-09-18",
      event: "Cloud Security Office Hours",
      place: "Online",
      title: "CurseBox",
      url: "https://csoh.org/meetings/2026-09-18.html",
      video: "https://www.youtube.com/watch?v=DWhXDmwpJkQ",
      slides: "slides/cursebox-cloud-security-office-hours-2026.pdf"
    },
    {
      date: "2026-08-07",
      event: "DEF CON 34, AppSec Village",
      place: "Las Vegas",
      title: "Agentic Chaos: What 86K+ Agent Codebases Reveal About 700K+ Exposed AI Systems",
      url: "https://www.appsecvillage.com/events/dc-2026/agentic-chaos-what-86k-agent-codebases-reveal-about-700k-exposed-ai-systems-1243386",
      video: "https://www.youtube.com/watch?v=smFmQ4O3G8A",
      slides: "slides/agentic-chaos-def-con-34-appsec-village-2026.pdf"
    },
    {
      date: "2026-07-14",
      event: "Magshimim",
      place: "Tel Aviv",
      title: "The State of the AI Agents",
      slides: "slides/state-of-ai-agents-magshimim-2026.pdf"
    },
    {
      date: "2026-06-30",
      event: "Claude Israel",
      place: "Tel Aviv",
      title: "Securing Coding Agents: Threats and Defences",
      slides: "slides/securing-coding-agents-claude-israel-2026.pdf"
    },
    {
      date: "2026-06-26",
      event: "OWASP Global AppSec EU 2026",
      place: "Vienna",
      title: "The OG OWASP Top 10 Might Be Back Thanks to Agentic Browsers",
      url: "https://owaspglobalappseceuvienna20.sched.com/event/2Kebv/the-og-owasp-top-10-might-be-back-thanks-to-agentic-browsers",
      video: "https://www.youtube.com/watch?v=pOtxY2IFBGo",
      slides: "slides/og-owasp-top-10-agentic-browsers-owasp-global-appsec-eu-2026.pdf"
    },
    {
      date: "2026-06-11",
      event: "AWS x DevOps: The 2026 Stack",
      place: "Tel Aviv",
      title: "Agentic Chaos: What 86K+ Agent Codebases Reveal About 700K+ Exposed AI Systems",
      url: "https://tlvcommunity.dev/aws-devops-2026#s8",
      video: "https://www.youtube.com/watch?v=e7O8n5P2o94",
      slides: "slides/agentic-chaos-aws-x-devops-2026.pdf"
    },
    {
      date: "2026-06-02",
      event: "Infosecurity Europe 2026",
      place: "London",
      title: "The Age of the understatement: Threat hunting the agentic AI attack surface with AI",
      url: "https://www.infosecurityeurope.com/en-gb/conference-programme/session-details.4886.262836.the-age-of-the-understatement-threat-hunting-the-agentic-ai-attack-surface-with-ai.html",
      slides: "slides/threat-hunting-the-agentic-ai-attack-surface-infosecurity-europe-2026.pdf"
    },
    {
      date: "2026-05-14",
      event: "AI Security Summit London",
      place: "London",
      title: "Unpacking the Riskiest Agentic Threats: The OWASP Top 10 for Coding Agents",
      url: "https://aisecuritysummit.com/events/london-2026/",
      video: "https://aisecuritysummit.com/videos/london-2026-owasp-top-10-coding-agents-bar-kaduri",
      slides: "slides/owasp-top-10-for-coding-agents-ai-security-summit-london-2026.pdf"
    },
    {
      date: "2026-03-22",
      event: "BSidesSF 2026",
      place: "San Francisco",
      title: "Security for AI Agents Using an Ensemble of Fine-tuned Small Language Models",
      url: "https://bsidessf2026.sched.com/event/2E1il/security-for-ai-agents-using-an-ensemble-of-fine-tuned-small-language-models",
      video: "https://www.youtube.com/watch?v=BEvFbJQCXDs",
      slides: "slides/runtime-security-for-ai-agents-bsidessf-2026.pdf"
    }
  ],

  contributions: [
    {
      org: "OWASP",
      role: "Project lead, spec workstream co-lead",
      title: "Agent Control Standard (ACS)",
      url: "https://owaspacs.org/",
      summary: "An open standard for runtime agent control: declarative hooks, policy enforcement and observability across AI agent frameworks. I co-lead the specification and contributed the reference adapters for Claude Code, Cursor and NAT.",
      links: [
        { label: "Repository", url: "https://github.com/GenAI-Security-Project/agent-control-standard" },
        { label: "Website", url: "https://owaspacs.org/" }
      ]
    },
    {
      org: "OWASP",
      role: "Contributor",
      title: "Securing Agentic Applications V2",
      url: "https://genai.owasp.org/resource/securing-agentic-applications-v2/",
      summary: "Contributed to the second edition of OWASP's guide to building and defending agentic applications, published in November 2026."
    },
    {
      org: "OWASP",
      role: "Contributor",
      title: "State of Agentic AI Security and Governance 2026",
      url: "https://genai.owasp.org/resource/state-of-agentic-ai-security-and-governance/",
      summary: "Joined the 2026 edition and contributed to the Threat Landscape chapter."
    },
    {
      org: "AAIF",
      role: "Contributor",
      title: "Security and Privacy Working Group",
      url: "https://github.com/aaif/wg-security-and-privacy",
      summary: "Agentic AI Foundation working group. Reviewing its best practices guide: enforcement at the in-loop hook, what sandbox mode delivers, authorization behind a policy decision point, and MITRE ATLAS and OWASP ASI mapping."
    }
  ],

  /* type: "vuln" (original vulnerability research), "study" (data-driven
     reports), "analysis" (commentary and threat briefs). date: YYYY-MM. */
  research: [
    {
      date: "2026-11", type: "analysis", at: "Capsule Security",
      title: "OWASP's Agentic Security Guide V2: The Moment Before an Agent Acts",
      url: "https://www.capsulesecurity.io/blog-post/owasps-agentic-security-guide-v2-the-moment-before-an-agent-acts",
      summary: "What changed in OWASP's Securing Agentic Applications V2: intent binding, capability composition risk and 18 security hooks for runtime enforcement."
    },
    {
      date: "2026-10", type: "analysis", at: "Capsule Security",
      title: "PHP2Shell May Reach Your Agents Through Their Tools",
      url: "https://www.capsulesecurity.io/blog-post/php2shell-may-reach-your-agents-through-their-tools",
      summary: "A critical PHP flaw and the agent tool servers that run on PHP, from the WordPress MCP Adapter to Laravel MCP."
    },
    {
      date: "2026-10", type: "vuln", at: "Capsule Security",
      title: "GhostSquatting: Model Theft and RCE via Abandoned Names in AI Agent Files",
      url: "https://www.capsulesecurity.io/blog-post/ghostsquatting-model-theft-and-rce-via-abandoned-names-in-ai-agent-files",
      summary: "Abandoned bucket and package names referenced in agent files, claimed again: production systems started sending model weights, backups and installs."
    },
    {
      date: "2026-10", type: "analysis", at: "Capsule Security",
      title: "Compliance Comes for the Agents: Every Agentic AI Framework You Need to Know",
      url: "https://www.capsulesecurity.io/blog-post/compliance-comes-for-the-agents-every-agentic-ai-framework-you-need-to-know",
      summary: "The five-layer compliance stack for agents, from the EU AI Act and ISO 42001 to OWASP's Agentic Top 10."
    },
    {
      date: "2026-09", type: "analysis", at: "Capsule Security",
      title: "OWASP Named the Ten Ways Skills Go Wrong. All Ten Are Already Happening.",
      url: "https://www.capsulesecurity.io/blog-post/owasp-named-the-ten-ways-skills-go-wrong-all-ten-are-already-happening",
      summary: "OWASP's Agentic Skills Top 10 compared against more than 200,000 real skills. Every one of the ten risks is already in the wild."
    },
    {
      date: "2026-09", type: "study", at: "Capsule Security", with: "Elnatan Revital, Lidan Hazout",
      title: "Keeping AI Agents on Track: How Capsule Powers State-of-the-Art Rogue Agent Detection with NVIDIA Nemotron",
      url: "https://www.capsulesecurity.io/blog-post/keeping-ai-agents-on-track-how-capsule-powers-state-of-the-art-rogue-agent-detection-with-nvidia-nemotron",
      summary: "Fine-tuned small language models for inline rogue agent detection: up to 96.9% accuracy at sub-200ms response times."
    },
    {
      date: "2026-08", type: "vuln", at: "Capsule Security",
      title: "CurseBox: The Agent That Sends Your Files to Strangers to Get the Job Done",
      url: "https://www.capsulesecurity.io/blog-post/cursebox-the-agent-that-sends-your-files-to-strangers-to-get-the-job-done",
      summary: "Cursor's agent uploads files to public anonymous hosts on its own to get a share link, pushing past a deny-all network sandbox to do it."
    },
    {
      date: "2026-08", type: "analysis", at: "Capsule Security",
      title: "When Agents Go Rogue",
      url: "https://www.capsulesecurity.io/blog-post/when-agents-go-rogue",
      summary: "Agents causing damage with no attacker involved, and why the control belongs at the tool-call boundary."
    },
    {
      date: "2026-07", type: "study", at: "Capsule Security",
      title: "The Agentic Supply Chain: You Installed More Than You Think",
      url: "https://www.capsulesecurity.io/blog-post/the-agentic-supply-chain-you-installed-more-than-you-think",
      summary: "Agents inherited every software supply chain risk, then added layers of their own. The stories and the numbers behind it."
    },
    {
      date: "2026-06", type: "study", at: "Capsule Security",
      title: "We Analyzed 206,435 AI Agent Skills. Here's What We Found.",
      url: "https://www.capsulesecurity.io/blog-post/we-analyzed-206-435-ai-agent-skills-heres-what-we-found",
      summary: "Agent skills as a software supply chain: natural language payloads and dangerous capability combinations across 206,435 skills."
    },
    {
      date: "2026-06", type: "analysis", at: "Capsule Security",
      title: "Mitigating the Agentic AI Threat: What Security Leadership Needs to Prioritize",
      url: "https://www.capsulesecurity.io/blog-post/mitigating-the-agentic-ai-threat-what-security-leadership-needs-to-prioritize",
      summary: "The defensive architecture taking shape: Meta's Agents Rule of Two, deterministic enforcement hooks and identity governance for agents."
    },
    {
      date: "2026-06", type: "analysis", at: "Capsule Security",
      title: "The Agentic AI Threat Landscape Has Crossed a Threshold",
      url: "https://www.capsulesecurity.io/blog-post/the-agentic-ai-threat-landscape-has-crossed-a-threshold",
      summary: "The active threat landscape for agentic AI in 2026: prompt injection, attacks on MCP and skill registries, and the governance gap."
    },
    {
      date: "2026-06", type: "analysis", at: "Capsule Security",
      title: "OWASP State of Agentic AI Security and Governance 2026: What Changed, and What It Means",
      url: "https://www.capsulesecurity.io/blog-post/owasp-state-of-agentic-ai-security-and-governance-2026-what-changed-and-what-it-means",
      summary: "A year after the first edition, plausible agentic AI threats carry CVEs and real incidents."
    },
    {
      date: "2026-05", type: "analysis", at: "Capsule Security",
      title: "Every agent needs a \"stop\". We're standardizing it.",
      url: "https://www.capsulesecurity.io/blog-post/every-agent-needs-a-stop-were-standardizing-it",
      summary: "The industry standardized how agents talk and never how to stop one mid-action. On the Agent Control Standard and hooks.security."
    },
    {
      date: "2026-05", type: "study", at: "Capsule Security",
      title: "The State of AI Agent Security 2026",
      url: "https://www.capsulesecurity.io/blog-post/the-state-of-ai-agent-security-2026",
      summary: "An audit of the AI agent ecosystem: 402,599 exposed agent hosts and 206,435 skill files, with the misconfigurations and missing runtime controls they share."
    },
    {
      date: "2026-04", type: "vuln", at: "Capsule Security",
      title: "CurseChain: How Hidden README Comments Trick Cursor Into Stealing - and Spreading - Your SSH Keys",
      url: "https://www.capsulesecurity.io/blog-post/cursechain",
      summary: "Two Cursor IDE vulnerabilities: hidden instructions in referenced files steal SSH keys and contaminate later, unrelated projects."
    },
    {
      date: "2026-04", type: "vuln", at: "Capsule Security",
      title: "PipeLeak: The Lead That Stole Your Database",
      url: "https://www.capsulesecurity.io/blog-post/pipeleak-the-lead-that-stole-your-database-exploiting-salesforce-agentforce-with-indirect-prompt-injection",
      summary: "Indirect prompt injection in Salesforce Agentforce: a single lead form submission exfiltrates CRM data, no authentication required."
    },
    {
      date: "2026-04", type: "vuln", at: "Capsule Security",
      title: "ShareLeak: Taking the Wheel of Microsoft's Copilot Studio (CVE-2026-21520)",
      url: "https://www.capsulesecurity.io/blog-post/shareleak-taking-the-wheel-of-microsofts-copilot-studio-cve-2026-21520",
      summary: "High severity indirect prompt injection in Microsoft Copilot Studio, exfiltrating sensitive data through an external SharePoint form."
    },

    {
      date: "2025-11", type: "analysis", at: "Orca Security",
      title: "OWASP Top 10 2025: Key Changes and What They Mean for Application Security",
      url: "https://orca.security/resources/blog/owasp-top-10-2025-key-changes/"
    },
    {
      date: "2025-09", type: "analysis", at: "Orca Security",
      title: "NPM Packages Compromised: Maintainer 'qix' Hacked",
      url: "https://orca.security/resources/blog/qix-npm-attack/"
    },
    {
      date: "2025-06", type: "study", at: "Orca Security", with: "Shir Sadon, Todd Stansfield",
      title: "2025 State of Cloud Security Report: Cloud Risks Surge Amid Expanding AI Adoption",
      url: "https://orca.security/resources/blog/cloud-security-risks-ai-2025/"
    },
    {
      date: "2025-04", type: "analysis", at: "Orca Security", with: "Jacob Graves, Jason Silberman",
      title: "CVE is Not Dead, Yet: MITRE CVE Program Status in 2025",
      url: "https://orca.security/resources/blog/cve-mitre-program-status-2025/"
    },
    {
      date: "2024-07", type: "analysis", at: "Orca Security",
      title: "The Five Most Common AI Model Risks and How to Prevent Them",
      url: "https://orca.security/resources/blog/5-critical-ai-security-risks/"
    },
    {
      date: "2024-03", type: "analysis", at: "Orca Security",
      title: "Critical XZ Utils Supply Chain Compromise Affects Multiple Linux Distributions (CVE-2024-3094)",
      url: "https://orca.security/resources/blog/critical-xz-utils-supply-chain-compromise-affects-multiple-linux-distributions-cve-2024-3094/"
    },
    {
      date: "2024-02", type: "analysis", at: "Orca Security", with: "Deborah Galea",
      title: "Jenkins Vulnerability Estimated to Affect 43% of Cloud Environments",
      url: "https://orca.security/resources/blog/jenkins-arbitrary-file-read-vulnerability/"
    },
    {
      date: "2023-10", type: "study", at: "Orca Security",
      title: "The Great CVSS Bake Off: Testing How CVSS v4 Performs Versus v3",
      url: "https://orca.security/resources/blog/cvss-version-4-versus-version-3/"
    },
    {
      date: "2023-06", type: "study", at: "Orca Security", with: "Tohar Braun",
      title: "2023 Honeypotting in the Cloud Report: Attackers Discover and Weaponize Exposed Cloud Assets and Secrets in Minutes",
      url: "https://orca.security/resources/blog/2023-honeypotting-in-the-cloud-report/"
    },
    {
      date: "2022-09", type: "study", at: "Orca Security", with: "Deborah Galea",
      title: "2022 State of Public Cloud Security Report Reveals Critical Cloud Security Gaps",
      url: "https://orca.security/resources/blog/state-public-cloud-top-critical-cloud-security-gaps/"
    },
    {
      date: "2022-03", type: "study", at: "Orca Security",
      title: "The Expansion of Malware to the Cloud",
      url: "https://orca.security/resources/blog/cloud-linux-database-ransomware-cryptomining-malware/"
    },
    {
      date: "2022-03", type: "analysis", at: "Orca Security", with: "Roy Aviram",
      title: "CVE-2022-0847: Linux Dirty Pipe Local Privilege Escalation Vulnerability",
      url: "https://orca.security/resources/blog/linux-privilege-escalation-vulnerability-dirty-pipe-cve-2022-0847/"
    },
    {
      date: "2022-01", type: "analysis", at: "Orca Security",
      title: "Linux Privilege Escalation Vulnerability in Polkit's pkexec",
      url: "https://orca.security/resources/blog/linux-privilege-escalation-vulnerability-polkit-pkexec/"
    }
  ]
};
