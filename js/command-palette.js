/* Portfolio search index and accessible command dialog. */
(() => {
  "use strict";
  const root = new URL("../", document.currentScript.src);
  const commands = [
  {
    "title": "Homepage",
    "path": "index.html",
    "group": "Page",
    "keywords": "Professional portfolio, career accomplishments and contact information."
  },
  {
    "title": "Professional Resume",
    "path": "html/my_resume.html",
    "group": "Page",
    "keywords": "Professional experience, technical skills, education and recognition."
  },
  {
    "title": "Enterprise IT Projects",
    "path": "html/projects.html",
    "group": "Page",
    "keywords": "Explore eleven professional initiatives across infrastructure, strategy, security and operations."
  },
  {
    "title": "Technology & Expertise",
    "path": "html/technology.html",
    "group": "Page",
    "keywords": "Explore enterprise technology platforms, systems and practical skills."
  },
  {
    "title": "IT Operating Model Simulator",
    "path": "html/tools.html",
    "group": "Page",
    "keywords": "Compare outsourced, co-managed and in-house IT operating costs."
  },
  {
    "title": "Professional Impact",
    "path": "index.html#professional-impact",
    "group": "Section",
    "keywords": "Homepage Professional portfolio, career accomplishments and contact information."
  },
  {
    "title": "Professional Recognition",
    "path": "index.html#recognition",
    "group": "Section",
    "keywords": "Homepage Professional portfolio, career accomplishments and contact information."
  },
  {
    "title": "Professional Journey",
    "path": "index.html#journey",
    "group": "Section",
    "keywords": "Homepage Professional portfolio, career accomplishments and contact information."
  },
  {
    "title": "Areas of Expertise",
    "path": "index.html#areas-of-expertise",
    "group": "Section",
    "keywords": "Homepage Professional portfolio, career accomplishments and contact information."
  },
  {
    "title": "Education",
    "path": "index.html#education",
    "group": "Section",
    "keywords": "Homepage Professional portfolio, career accomplishments and contact information."
  },
  {
    "title": "Connect With Me",
    "path": "index.html#connect",
    "group": "Section",
    "keywords": "Homepage Professional portfolio, career accomplishments and contact information."
  },
  {
    "title": "Professional Summary",
    "path": "html/my_resume.html#professional-summary",
    "group": "Section",
    "keywords": "Professional Resume Professional experience, technical skills, education and recognition."
  },
  {
    "title": "Core Competencies",
    "path": "html/my_resume.html#core-competencies",
    "group": "Section",
    "keywords": "Professional Resume Professional experience, technical skills, education and recognition."
  },
  {
    "title": "Technical Skills",
    "path": "html/my_resume.html#technical-skills",
    "group": "Section",
    "keywords": "Professional Resume Professional experience, technical skills, education and recognition."
  },
  {
    "title": "Experience",
    "path": "html/my_resume.html#experience",
    "group": "Section",
    "keywords": "Professional Resume Professional experience, technical skills, education and recognition."
  },
  {
    "title": "Selected Projects",
    "path": "html/my_resume.html#selected-projects",
    "group": "Section",
    "keywords": "Professional Resume Professional experience, technical skills, education and recognition."
  },
  {
    "title": "Education",
    "path": "html/my_resume.html#education",
    "group": "Section",
    "keywords": "Professional Resume Professional experience, technical skills, education and recognition."
  },
  {
    "title": "Awards & Activities",
    "path": "html/my_resume.html#awards-activities",
    "group": "Section",
    "keywords": "Professional Resume Professional experience, technical skills, education and recognition."
  },
  {
    "title": "Focus Areas",
    "path": "html/my_resume.html#resume-focus-areas",
    "group": "Resume",
    "keywords": "Focus Areas Troubleshooting workflows, consistent imaging, and friction-free\n            onboarding of users and devices."
  },
  {
    "title": "IT Operations & Infrastructure Administrator",
    "path": "html/my_resume.html#resume-it-operations-infrastructure-administrator",
    "group": "Resume",
    "keywords": "IT Operations & Infrastructure Administrator United Mortgage Lending — Troy, MI Feb 2026 – Present"
  },
  {
    "title": "Information Support Specialist (Internship)",
    "path": "html/my_resume.html#resume-information-support-specialist-internship",
    "group": "Resume",
    "keywords": "Information Support Specialist (Internship) Oakland University — Auburn Hills, MI Aug 2023 – Dec 2025"
  },
  {
    "title": "IT Operations Engineer (Contract through Randstad)",
    "path": "html/my_resume.html#resume-it-operations-engineer-contract-through-randstad",
    "group": "Resume",
    "keywords": "IT Operations Engineer (Contract through Randstad) Plastic Omnium — Troy, MI Sept 2021 – May 2023"
  },
  {
    "title": "Customer Operations (Click-List Associate → Courtesy Clerk)",
    "path": "html/my_resume.html#resume-customer-operations-click-list-associate-courtesy-clerk",
    "group": "Resume",
    "keywords": "Customer Operations (Click-List Associate → Courtesy Clerk) Kroger — Shelby Township, MI May 2017 – Sept 2022"
  },
  {
    "title": "DeepScan — Resume Builder & Job Matching",
    "path": "html/my_resume.html#resume-deepscan-resume-builder-job-matching",
    "group": "Resume",
    "keywords": "DeepScan — Resume Builder & Job Matching Node/Express • HTML/CSS/JS • GitHub Pages"
  },
  {
    "title": "GriZilly",
    "path": "html/my_resume.html#resume-grizilly",
    "group": "Resume",
    "keywords": "GriZilly JavaScript • Frontend UI/UX"
  },
  {
    "title": "Library Management System (C++)",
    "path": "html/my_resume.html#resume-library-management-system-c",
    "group": "Resume",
    "keywords": "Library Management System (C++) C++ • Data Structures"
  },
  {
    "title": "B.S., Information Technology",
    "path": "html/my_resume.html#resume-b-s-information-technology",
    "group": "Resume",
    "keywords": "B.S., Information Technology Oakland University — Rochester, MI 2021 – 2025 (December)"
  },
  {
    "title": "Hardest Worker of 2026",
    "path": "html/my_resume.html#resume-hardest-worker-of-2026",
    "group": "Resume",
    "keywords": "December 2026 · United Mortgage Lending Hardest Worker of 2026 Received company-wide recognition at United Mortgage Lending's\n              annual company celebration on December 11, 2026."
  },
  {
    "title": "Professional Project Dashboard",
    "path": "html/projects.html#dashboard",
    "group": "Section",
    "keywords": "Enterprise IT Projects Explore eleven professional initiatives across infrastructure, strategy, security and operations."
  },
  {
    "title": "Selected projects",
    "path": "html/projects.html#selected-projects",
    "group": "Section",
    "keywords": "Enterprise IT Projects Explore eleven professional initiatives across infrastructure, strategy, security and operations."
  },
  {
    "title": "Enterprise Infrastructure Expansion",
    "path": "html/projects.html#infrastructure",
    "group": "Project",
    "keywords": "01 / INFRASTRUCTURE Delivered / ongoing coordination Enterprise Infrastructure Expansion 210 workstations Multi-floor infrastructure delivery and operational readiness. Explore project ↗ Business challenge Growing office capacity required coordinated technology,\n                    furniture, power and connectivity readiness. My approach Led concurrent expansion workstreams, tracked schedules and\n                    dependencies in Asana, coordinated competitive contractor\n                    bids, structured cabling, electrical infrastructure, switch\n                    expansion, municipal permitting and occupancy approvals.\n                    Coordinated fire-code remediation planning without treating\n                    pending approvals as completed. Outcome & status Delivered 210 desk and associated power infrastructure\n                    installations across three floors. Delivery framework Requirements Scope & bids Approvals Infrastructure Deployment Validation"
  },
  {
    "title": "Strategic Contract Negotiations",
    "path": "html/projects.html#contracts",
    "group": "Project",
    "keywords": "02 / STRATEGY Negotiated / projected savings Strategic Contract Negotiations $40K+ Competitive sourcing and projected contractual savings. Explore project ↗ Business challenge Recurring service costs and hardware acquisition costs\n                    created opportunities for procurement optimization. My approach Compared service requirements, competitive proposals,\n                    contract terms, recurring charges and acquisition costs.\n                    Negotiated telecom and printer agreements and standardized\n                    hardware purchasing. Outcome & status 24% telecom and 26% printer rate reductions, representing\n                    $40,000+ projected contractual savings. Hardware acquisition\n                    reductions: desktops 31%, laptops 25%, docks 60%. Delivery framework Requirements Compare proposals Negotiate Evaluate terms Track benefits Negotiated rate / acquisition cost reductions Docking stations 60% Desktops 31% Printer agreements 26% Laptops 25% Telecommunications 24%"
  },
  {
    "title": "Enterprise IT Operating Models",
    "path": "html/projects.html#msp-strategy",
    "group": "Project",
    "keywords": "03 / STRATEGY Modeled potential / proposals Enterprise IT Operating Models Up to $300K Alternative service structures and scalable staffing strategy. Explore project ↗ Business challenge A growing organization needed to evaluate how internal\n                    capabilities and external specialist support could scale\n                    together. My approach Evaluated multiple MSP proposals, service scope, licensing,\n                    staffing capacity, internal capabilities and service\n                    quality. Compared outsourced, co-managed and internal-first\n                    approaches, considering escalation ownership, overlapping\n                    responsibilities and recurring versus one-time costs.\n                    Modeled growth scenarios of 500–1,000 employees. Outcome & status Co-managed proposals identified approximately $50,000\n                    potential annual savings; alternative operating models\n                    identified up to $300,000 potential annual savings under\n                    modeled assumptions. These are not realized or additive\n                    savings. Delivery framework Assess coverage Compare models Forecast staffing Model costs Recommend Outsourced Provider-led operations Co-managed Shared operational ownership Internal-first Internal delivery with specialist partners"
  },
  {
    "title": "Facility Compliance & Fire Safety Remediation",
    "path": "html/projects.html#compliance",
    "group": "Project",
    "keywords": "04 / INFRASTRUCTURE In progress / regulatory coordination Facility Compliance & Fire Safety Remediation 3 office floors Regulatory compliance, electrical infrastructure remediation and\n                occupancy planning. Explore project ↗ Business challenge Organizational growth required aligning workstation\n                    infrastructure and seating capacity with municipal fire\n                    safety and occupancy requirements while maintaining\n                    operational continuity. My approach Coordinated directly with municipal fire officials, property\n                    management, contractors and executive leadership to\n                    establish remediation priorities. Developed a corrective\n                    action plan for electrical infrastructure, coordinated\n                    procurement and installation requirements, and established\n                    centralized tracking across three office floors. Initiated\n                    discussions regarding potential occupancy reassessment and\n                    revised seating approvals. Outcome & status Established a structured remediation and compliance tracking\n                    approach to support workplace safety, regulatory risk\n                    mitigation and long-term capacity planning. Corrective work\n                    and regulatory coordination remain ongoing; final compliance\n                    and revised occupancy approval are not claimed. Delivery framework Assess requirements Prioritize remediation Coordinate scope Track corrective work Validate compliance Review occupancy"
  },
  {
    "title": "Identity & Access Governance",
    "path": "html/projects.html#identity",
    "group": "Project",
    "keywords": "05 / SECURITY Ongoing improvements Identity & Access Governance Enterprise IAM Identity lifecycle and privileged access modernization. Explore project ↗ Business challenge Identity and endpoint governance must evolve as\n                    organizations grow and access requirements change. My approach Coordinated MFA enforcement, privileged access management,\n                    legacy account remediation, shared mailbox conversions and\n                    security group administration. Administered Microsoft 365,\n                    Entra ID, Exchange Online and Intune with external technical\n                    partners. Outcome & status Strengthened identity governance and reduced organizational\n                    risk through access lifecycle improvements. No internal\n                    policy details are published. Delivery framework Inventory access Review privileges Coordinate controls Validate"
  },
  {
    "title": "Enterprise AI Readiness",
    "path": "html/projects.html#ai-readiness",
    "group": "Project",
    "keywords": "06 / SECURITY Planning / stakeholder alignment Enterprise AI Readiness AI & AVD Secure AI adoption and virtual desktop strategy. Explore project ↗ Business challenge Enterprise AI adoption requires balancing productivity,\n                    information protection and existing user workflows. My approach Defined business requirements, scope, security controls,\n                    stakeholder dependencies, rollout sequencing and training\n                    for Microsoft Copilot and Azure Virtual Desktop initiatives.\n                    Considered unmanaged device access and information\n                    protection while coordinating stakeholder alignment. Outcome & status Developed planning and rollout requirements; implementation\n                    outcomes are not claimed. Delivery framework Requirements Risk review Scope Training Rollout planning"
  },
  {
    "title": "ITSM & Operational Analytics",
    "path": "html/projects.html#itsm",
    "group": "Project",
    "keywords": "07 / OPERATIONS Workflows built ITSM & Operational Analytics 978 cases Service management workflows and performance analytics. Explore project ↗ Business challenge Service delivery needed consistent visibility into workload,\n                    backlog and resolution performance. My approach Built Salesforce ITSM workflows, dashboards and KPIs for\n                    backlog, reopened cases, resolution times and technician\n                    productivity. Used reporting to support departmental reviews\n                    and workload prioritization. Outcome & status Managed 978 cases (62.5% of department volume), with 99.6%\n                    closure and a 30-minute median assignment-to-closure time in\n                    the reported period. Delivery framework Define KPIs Build workflows Report Review Improve"
  },
  {
    "title": "Enterprise E-Waste Initiative",
    "path": "html/projects.html#ewaste",
    "group": "Project",
    "keywords": "08 / OPERATIONS Completed initiative Enterprise E-Waste Initiative Multi-ton Responsible electronics retirement and disposal. Explore project ↗ Business challenge Retired electronics needed coordinated removal as part of\n                    equipment lifecycle management. My approach Led a multi-ton electronic waste initiative in automotive\n                    manufacturing, coordinating equipment retirement and\n                    disposal. The broader lifecycle approach emphasizes\n                    inventory reconciliation and responsible handling; no\n                    specific destruction certification is claimed. Outcome & status Coordinated multi-ton equipment retirement and disposal\n                    supporting responsible asset management. Delivery framework Identify equipment Coordinate retirement Arrange disposal"
  },
  {
    "title": "SFTP & Vendor Integration Management",
    "path": "html/projects.html#sftp",
    "group": "Project",
    "keywords": "09 / INFRASTRUCTURE Operational responsibility SFTP & Vendor Integration Management 300 + accounts Secure file exchange and manufacturing integrations. Explore project ↗ Business challenge Automotive suppliers needed reliable exchange of part\n                    information through secure file transfer. My approach Administered SFTP infrastructure supporting vendor\n                    connections, SSH keys, authentication and directory\n                    permissions. Monitored inbound and outbound transfers,\n                    validated automotive part data, troubleshot failed\n                    deliveries, worked with vendors and documented integration\n                    procedures. Outcome & status Supported 300+ accounts as a core operational\n                    responsibility. Delivery framework Vendor onboarding Authentication Transfer Validation Troubleshooting"
  },
  {
    "title": "Equipment Inventory & Lifecycle Management",
    "path": "html/projects.html#asset-lifecycle",
    "group": "Project",
    "keywords": "10 / OPERATIONS Delivered / ongoing Equipment Inventory & Lifecycle Management 250 + workstations Extending equipment lifecycles and reducing replacement\n                spending. Explore project ↗ Business challenge Expansion and hiring increased equipment demand and created\n                    opportunities to reuse existing assets. My approach Oversaw procurement, inventory, hardware forecasting,\n                    reimaging and redeployment. Aligned equipment readiness with\n                    onboarding and merger-related transitions. Managed recurring\n                    tri-monthly device imaging rotations. Outcome & status Reimaged and redeployed 250+ workstations, extending\n                    equipment lifecycles and reducing replacement spending. Delivery framework Inventory Assess Reimage Redeploy Track"
  },
  {
    "title": "Post-Merger Technology Integration",
    "path": "html/projects.html#post-merger",
    "group": "Project",
    "keywords": "11 / OPERATIONS Integration initiative Post-Merger Technology Integration Endpoint integration Bring acquired company devices into the corporate management and\n                security environment. Explore project ↗ Business challenge Integrate acquired devices into established IT operations. My approach Deploy NinjaOne, ImmyBot and corporate security software to\n                    merged company devices. Objective Consistent endpoint management, software deployment and\n                    security coverage."
  },
  {
    "title": "Enterprise technology ecosystem",
    "path": "html/technology.html#enterprise-technology-ecosystem",
    "group": "Section",
    "keywords": "Technology & Expertise Explore enterprise technology platforms, systems and practical skills."
  },
  {
    "title": "Technology stack",
    "path": "html/technology.html#technology-stack",
    "group": "Section",
    "keywords": "Technology & Expertise Explore enterprise technology platforms, systems and practical skills."
  },
  {
    "title": "ID Entra ID Identity +",
    "path": "html/technology.html#technology-1",
    "group": "Technology",
    "keywords": "ID Entra ID Identity + Identity lifecycle, MFA, PIM, licensing and access governance."
  },
  {
    "title": "ID Active Directory Identity +",
    "path": "html/technology.html#technology-2",
    "group": "Technology",
    "keywords": "ID Active Directory Identity + User and group administration across manufacturing and higher\n              education."
  },
  {
    "title": "ID MFA Identity +",
    "path": "html/technology.html#technology-3",
    "group": "Technology",
    "keywords": "ID MFA Identity + Identity lifecycle, privileged access, authentication and access\n              governance."
  },
  {
    "title": "ID PIM Identity +",
    "path": "html/technology.html#technology-4",
    "group": "Technology",
    "keywords": "ID PIM Identity + Identity lifecycle, privileged access, authentication and access\n              governance."
  },
  {
    "title": "ID RBAC Identity +",
    "path": "html/technology.html#technology-5",
    "group": "Technology",
    "keywords": "ID RBAC Identity + Identity lifecycle, privileged access, authentication and access\n              governance."
  },
  {
    "title": "ID Conditional Access Identity +",
    "path": "html/technology.html#technology-6",
    "group": "Technology",
    "keywords": "ID Conditional Access Identity + Identity lifecycle, privileged access, authentication and access\n              governance."
  },
  {
    "title": "CL Microsoft 365 Cloud & Collaboration +",
    "path": "html/technology.html#technology-7",
    "group": "Technology",
    "keywords": "CL Microsoft 365 Cloud & Collaboration + Tenant administration and collaboration support."
  },
  {
    "title": "CL Exchange Online Cloud & Collaboration +",
    "path": "html/technology.html#technology-8",
    "group": "Technology",
    "keywords": "CL Exchange Online Cloud & Collaboration + Tenant administration, collaboration and licensing; Azure\n              fundamentals and Copilot/AVD planning."
  },
  {
    "title": "CL Teams Cloud & Collaboration +",
    "path": "html/technology.html#technology-9",
    "group": "Technology",
    "keywords": "CL Teams Cloud & Collaboration + Tenant administration, collaboration and licensing; Azure\n              fundamentals and Copilot/AVD planning."
  },
  {
    "title": "CL SharePoint Cloud & Collaboration +",
    "path": "html/technology.html#technology-10",
    "group": "Technology",
    "keywords": "CL SharePoint Cloud & Collaboration + Tenant administration, collaboration and licensing; Azure\n              fundamentals and Copilot/AVD planning."
  },
  {
    "title": "CL OneDrive Cloud & Collaboration +",
    "path": "html/technology.html#technology-11",
    "group": "Technology",
    "keywords": "CL OneDrive Cloud & Collaboration + Tenant administration, collaboration and licensing; Azure\n              fundamentals and Copilot/AVD planning."
  },
  {
    "title": "CL Azure Cloud & Collaboration +",
    "path": "html/technology.html#technology-12",
    "group": "Technology",
    "keywords": "CL Azure Cloud & Collaboration + Cloud fundamentals; not a claim of advanced Azure engineering."
  },
  {
    "title": "CL Copilot Cloud & Collaboration +",
    "path": "html/technology.html#technology-13",
    "group": "Technology",
    "keywords": "CL Copilot Cloud & Collaboration + Enterprise AI readiness and governance planning."
  },
  {
    "title": "CL Azure Virtual Desktop Cloud & Collaboration +",
    "path": "html/technology.html#technology-14",
    "group": "Technology",
    "keywords": "CL Azure Virtual Desktop Cloud & Collaboration + Scope, security requirements, sequencing and training planning."
  },
  {
    "title": "EP Intune Endpoints +",
    "path": "html/technology.html#technology-15",
    "group": "Technology",
    "keywords": "EP Intune Endpoints + Endpoint enrollment, compliance and application deployment."
  },
  {
    "title": "EP SCCM Endpoints +",
    "path": "html/technology.html#technology-16",
    "group": "Technology",
    "keywords": "EP SCCM Endpoints + Operating system imaging and software deployment."
  },
  {
    "title": "EP Autopilot Endpoints +",
    "path": "html/technology.html#technology-17",
    "group": "Technology",
    "keywords": "EP Autopilot Endpoints + Endpoint administration, deployment, compliance and remote\n              support."
  },
  {
    "title": "EP NinjaOne Endpoints +",
    "path": "html/technology.html#technology-18",
    "group": "Technology",
    "keywords": "EP NinjaOne Endpoints + Endpoint administration, deployment, compliance and remote\n              support."
  },
  {
    "title": "EP ImmyBot Endpoints +",
    "path": "html/technology.html#technology-19",
    "group": "Technology",
    "keywords": "EP ImmyBot Endpoints + Endpoint administration, deployment, compliance and remote\n              support."
  },
  {
    "title": "EP Windows 10/11 Endpoints +",
    "path": "html/technology.html#technology-20",
    "group": "Technology",
    "keywords": "EP Windows 10/11 Endpoints + Endpoint administration, deployment, compliance and remote\n              support."
  },
  {
    "title": "EP macOS Endpoints +",
    "path": "html/technology.html#technology-21",
    "group": "Technology",
    "keywords": "EP macOS Endpoints + Intermediate proficiency."
  },
  {
    "title": "SE Microsoft Defender Security +",
    "path": "html/technology.html#technology-22",
    "group": "Technology",
    "keywords": "SE Microsoft Defender Security + Endpoint protection, local administrator access, encryption and\n              policy support."
  },
  {
    "title": "SE Windows LAPS Security +",
    "path": "html/technology.html#technology-23",
    "group": "Technology",
    "keywords": "SE Windows LAPS Security + Endpoint protection, local administrator access, encryption and\n              policy support."
  },
  {
    "title": "SE BitLocker Security +",
    "path": "html/technology.html#technology-24",
    "group": "Technology",
    "keywords": "SE BitLocker Security + Endpoint protection, local administrator access, encryption and\n              policy support."
  },
  {
    "title": "SE Group Policy Security +",
    "path": "html/technology.html#technology-25",
    "group": "Technology",
    "keywords": "SE Group Policy Security + Endpoint protection, local administrator access, encryption and\n              policy support."
  },
  {
    "title": "IN UniFi Infrastructure +",
    "path": "html/technology.html#technology-26",
    "group": "Technology",
    "keywords": "IN UniFi Infrastructure + Network support, secure vendor integration, telecommunications and\n              server services."
  },
  {
    "title": "IN SFTP / SSH Infrastructure +",
    "path": "html/technology.html#technology-27",
    "group": "Technology",
    "keywords": "IN SFTP / SSH Infrastructure + Vendor accounts, SSH authentication, permissions, transfer\n              monitoring and troubleshooting."
  },
  {
    "title": "IN DNS / SSL Infrastructure +",
    "path": "html/technology.html#technology-28",
    "group": "Technology",
    "keywords": "IN DNS / SSL Infrastructure + Network support, secure vendor integration, telecommunications and\n              server services."
  },
  {
    "title": "IN VPN / RDP Infrastructure +",
    "path": "html/technology.html#technology-29",
    "group": "Technology",
    "keywords": "IN VPN / RDP Infrastructure + Network support, secure vendor integration, telecommunications and\n              server services."
  },
  {
    "title": "IN Print servers Infrastructure +",
    "path": "html/technology.html#technology-30",
    "group": "Technology",
    "keywords": "IN Print servers Infrastructure + Network support, secure vendor integration, telecommunications and\n              server services."
  },
  {
    "title": "IN Software licensing servers Infrastructure +",
    "path": "html/technology.html#technology-31",
    "group": "Technology",
    "keywords": "IN Software licensing servers Infrastructure + Network support, secure vendor integration, telecommunications and\n              server services."
  },
  {
    "title": "IN Verizon Business Infrastructure +",
    "path": "html/technology.html#technology-32",
    "group": "Technology",
    "keywords": "IN Verizon Business Infrastructure + Enterprise mobile service and device provisioning administration."
  },
  {
    "title": "IN Wireshark Infrastructure +",
    "path": "html/technology.html#technology-33",
    "group": "Technology",
    "keywords": "IN Wireshark Infrastructure + Network support, secure vendor integration, telecommunications and\n              server services."
  },
  {
    "title": "BS Salesforce Business Systems +",
    "path": "html/technology.html#technology-34",
    "group": "Technology",
    "keywords": "BS Salesforce Business Systems + ITSM workflows, KPI dashboards and CRM support."
  },
  {
    "title": "BS Five9 Business Systems +",
    "path": "html/technology.html#technology-35",
    "group": "Technology",
    "keywords": "BS Five9 Business Systems + Service management, dialer support, project coordination and\n              engineering application support."
  },
  {
    "title": "BS Bonzo Business Systems +",
    "path": "html/technology.html#technology-36",
    "group": "Technology",
    "keywords": "BS Bonzo Business Systems + Service management, dialer support, project coordination and\n              engineering application support."
  },
  {
    "title": "BS Asana Business Systems +",
    "path": "html/technology.html#technology-37",
    "group": "Technology",
    "keywords": "BS Asana Business Systems + Project schedules, dependencies and deliverable tracking."
  },
  {
    "title": "BS BricsCAD Business Systems +",
    "path": "html/technology.html#technology-38",
    "group": "Technology",
    "keywords": "BS BricsCAD Business Systems + Engineering application support."
  },
  {
    "title": "BS Siemens Teamcenter Business Systems +",
    "path": "html/technology.html#technology-39",
    "group": "Technology",
    "keywords": "BS Siemens Teamcenter Business Systems + Product lifecycle management application support."
  },
  {
    "title": "BS Ansys SpaceClaim Business Systems +",
    "path": "html/technology.html#technology-40",
    "group": "Technology",
    "keywords": "BS Ansys SpaceClaim Business Systems + Engineering application support."
  },
  {
    "title": "DEV PowerShell Development +",
    "path": "html/technology.html#technology-41",
    "group": "Technology",
    "keywords": "DEV PowerShell Development + Systems administration and scripting."
  },
  {
    "title": "DEV Python Development +",
    "path": "html/technology.html#technology-42",
    "group": "Technology",
    "keywords": "DEV Python Development + Programming and scripting experience."
  },
  {
    "title": "DEV SQL Development +",
    "path": "html/technology.html#technology-43",
    "group": "Technology",
    "keywords": "DEV SQL Development + Fundamentals and academic development."
  },
  {
    "title": "DEV Git / GitHub Development +",
    "path": "html/technology.html#technology-44",
    "group": "Technology",
    "keywords": "DEV Git / GitHub Development + Scripting, development and academic software projects."
  },
  {
    "title": "DEV HTML / CSS / JavaScript Development +",
    "path": "html/technology.html#technology-45",
    "group": "Technology",
    "keywords": "DEV HTML / CSS / JavaScript Development + Scripting, development and academic software projects."
  },
  {
    "title": "DEV Node.js / Express Development +",
    "path": "html/technology.html#technology-46",
    "group": "Technology",
    "keywords": "DEV Node.js / Express Development + Scripting, development and academic software projects."
  },
  {
    "title": "My Perspective on IT Operating Models",
    "path": "html/tools.html#my-perspective-on-it-operating-models",
    "group": "Section",
    "keywords": "IT Operating Model Simulator Compare outsourced, co-managed and in-house IT operating costs."
  },
  {
    "title": "Model assumptions",
    "path": "html/tools.html#model-assumptions",
    "group": "Section",
    "keywords": "IT Operating Model Simulator Compare outsourced, co-managed and in-house IT operating costs."
  },
  {
    "title": "Operating cost comparison",
    "path": "html/tools.html#operating-cost-comparison",
    "group": "Section",
    "keywords": "IT Operating Model Simulator Compare outsourced, co-managed and in-house IT operating costs."
  },
  {
    "title": "Download Resume",
    "path": "assets/Bryce Lucas Resume.pdf",
    "group": "Download",
    "keywords": "download",
    "download": true
  },
  {
    "title": "Download Business Card",
    "path": "assets/img/business-card.png",
    "group": "Download",
    "keywords": "download",
    "download": true
  },
  {
    "title": "Save Contact",
    "path": "assets/bryce-lucas.vcf",
    "group": "Download",
    "keywords": "pdf contact vcard",
    "download": true
  },
  {
    "title": "LinkedIn",
    "path": "https://www.linkedin.com/in/bryce-lucas-551767218/",
    "group": "External",
    "keywords": "connect professional"
  }
];
  const trigger = document.querySelector('[data-portfolio-search]');
  if (!trigger || !window.HTMLDialogElement) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'portfolio-search-dialog';
  dialog.setAttribute('aria-labelledby', 'portfolio-search-title');
  dialog.innerHTML = `
    <div class="portfolio-search-header">
      <h2 id="portfolio-search-title">Search portfolio</h2>
      <button type="button" data-search-close aria-label="Close search">×</button>
    </div>
    <input type="search" aria-label="Search pages, projects and skills" placeholder="Try Intune, SFTP, awards, calculator…" autocomplete="off" role="combobox" aria-autocomplete="list" aria-controls="portfolio-search-results" aria-expanded="true">
    <p class="portfolio-search-status" role="status"></p>
    <div id="portfolio-search-results" role="listbox" aria-label="Search suggestions"></div>
    <div class="portfolio-search-footer">↑ ↓ Navigate · Enter Open · Esc Close</div>`;
  document.body.append(dialog);
  const input = dialog.querySelector('input');
  const results = dialog.querySelector('[role=listbox]');
  const status = dialog.querySelector('[role=status]');
  let matches = [], active = 0, previousFocus;
  const normalize = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function select(index) {
    active = index;
    [...results.children].forEach((item, i) => item.setAttribute('aria-selected', String(i === active)));
    const item = results.children[active];
    if (item) {
      input.setAttribute('aria-activedescendant', item.id);
      item.scrollIntoView({block:'nearest'});
    } else input.removeAttribute('aria-activedescendant');
  }
  function render() {
    const terms = normalize(input.value.trim()).split(/\s+/).filter(Boolean);
    matches = commands.map((command, index) => {
      const title = normalize(command.title), group = normalize(command.group), keywords = normalize(command.keywords);
      const score = terms.reduce((sum, term) => sum + (title.includes(term) ? 10 : group.includes(term) ? 4 : keywords.includes(term) ? 1 : -1000), 0);
      return {command, score, index};
    }).filter(item => item.score >= 0).sort((a,b) => b.score-a.score || a.index-b.index).map(item => item.command);
    results.replaceChildren();
    status.textContent = terms.length ? `${matches.length} matching results` : 'Suggested destinations';
    matches.forEach((command, index) => {
      const item = document.createElement('div');
      item.id = `portfolio-search-option-${index}`;
      item.setAttribute('role','option');
      const title = document.createElement('span'); title.textContent = command.title;
      const group = document.createElement('small'); group.textContent = command.group;
      item.append(title, group);
      item.addEventListener('mousedown', event => event.preventDefault());
      item.addEventListener('click', () => execute(command));
      results.append(item);
    });
    select(0);
  }
  function revealTarget() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target) return;
    if (target.matches('.tech-card')) {
      document.querySelector('[data-tech-filter="All"]')?.click();
      target.open = true;
      target.scrollIntoView({block:'start'});
    }
    if (target.matches('.project-card')) {
      document.querySelector('[data-filter="All Projects"]')?.click();
      target.querySelector('details').open = true;
      target.scrollIntoView({block:'start'});
    }
  }
  function execute(command) {
    if (!command) return;
    const url = new URL(command.path, root);
    dialog.close();
    if (command.download) {
      const link = document.createElement('a'); link.href = url.href; link.download = ''; document.body.append(link); link.click(); link.remove();
    } else if (url.href === location.href && url.hash) revealTarget();
    else location.href = url.href;
  }
  function open() {
    if (dialog.open) return;
    previousFocus = document.activeElement;
    input.value = ''; dialog.showModal(); render(); input.focus();
  }
  trigger.addEventListener('click', open);
  dialog.querySelector('[data-search-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => previousFocus?.focus({preventScroll:true}));
  input.addEventListener('input', render);
  input.addEventListener('keydown', event => {
    if (!matches.length) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault(); select((active + (event.key === 'ArrowDown' ? 1 : -1) + matches.length) % matches.length);
    } else if (event.key === 'Enter') { event.preventDefault(); execute(matches[active]); }
  });
  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault(); if (dialog.open) dialog.close(); else open();
    }
  });
  window.addEventListener('hashchange', revealTarget);
  revealTarget();

})();
