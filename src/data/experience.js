// Fill in `title`, `company`, `period` and `location` for each role.
// Empty fields are simply hidden on the page; `headline` is shown when `title` is empty.
export const experience = [
  {
    title: "", // e.g. "Senior Software Engineer"
    company: "", // e.g. "Company Sdn Bhd"
    period: "", // e.g. "2023 — Present"
    location: "",
    headline: "Enterprise Systems & ERP",
    summary:
      "Delivering ERP, HR and business systems for FMCG operations, working across business teams and international offices.",
    groups: [
      {
        title: "Enterprise systems",
        points: [
          "Designed and developed ERP modules covering Product Master, Material Management, Bill of Materials (BOM), inventory, and production workflows.",
          "Led the development of key business systems, including Finance System, GTDOS, Trade Funding, GWP & POSM, Merchandise Management, Affiliate Management, Training & Examination System, and Matrix Portal.",
          "Led end-to-end development of a Japan HR Attendance Management System, covering attendance tracking, working-hour calculations, overtime (OT), leave, and shift management.",
          "Supported HRMS migration, system enhancements, employee data management, and approval workflow implementation.",
        ],
      },
      {
        title: "Integration & engineering",
        points: [
          "Worked closely with the SAP team on API integration, data source analysis, and cross-system data synchronization.",
          "Designed and maintained CI/CD pipelines using Docker, Gitea Act Runner, and Alibaba Cloud to automate build, testing, and deployment processes.",
          "Established software architecture, coding standards, Git workflows, code reviews, and SDLC practices to improve development quality and consistency.",
        ],
      },
      {
        title: "Collaboration & leadership",
        points: [
          "Collaborated with Sales, Supply Chain, and Operations teams to analyze business requirements and deliver digital solutions for FMCG operations.",
          "Collaborated with international teams across Japan, Indonesia, China, and Malaysia on project planning, requirements analysis, and system integration.",
          "Conducted technical interviews, evaluated candidates, and collaborated with the Talent Acquisition (TA) team to support technical recruitment.",
        ],
      },
    ],
    tags: ["ERP", "SAP integration", "HRMS", "Docker", "CI/CD", "Alibaba Cloud", "Gitea Act Runner"],
  },
  {
    title: "",
    company: "",
    period: "",
    location: "",
    headline: "Full-Stack Development",
    summary:
      "Building scalable web applications with Laravel and Vue.js, from system architecture through to deployment.",
    groups: [
      {
        title: "Architecture",
        points: [
          "Proposed and designed overall system architecture, ensuring consistency, scalability, and adherence to best practices.",
          "Designed and implemented server-side architecture optimized for performance, scalability, and security.",
          "Developed scalable front-end architecture using Vue.js integrated with Bootstrap, ensuring a clean, maintainable, and sustainable codebase.",
          "Built and maintained a robust back-end system using Laravel, focusing on reusability, modularity, and maintainability.",
        ],
      },
      {
        title: "Performance & quality",
        points: [
          "Performed code optimization and database indexing to improve query performance and reduce system latency.",
          "Conducted comprehensive testing to ensure responsiveness, efficiency, and reliability across environments.",
          "Performed debugging, troubleshooting, and system upgrades to maintain long-term stability and performance.",
        ],
      },
      {
        title: "Delivery",
        points: [
          "Set up CI/CD pipelines to enable fast, automated, and reliable development and deployment workflows.",
          "Collaborated closely with development teams and leads to ideate and deliver innovative software solutions aligned with business requirements.",
        ],
      },
    ],
    tags: ["Laravel", "Vue.js", "Bootstrap", "MySQL", "CI/CD"],
  },
  {
    title: "",
    company: "",
    period: "",
    location: "",
    headline: "SaaS & POS Development",
    summary:
      "Building a SaaS point-of-sale system and company web projects, from database design and UI to deployment and hosting.",
    groups: [
      {
        title: "Product development",
        points: [
          "Contributed to the development of a SaaS POS system, covering database structure design, user interface, and business workflows.",
          "Developed front-end applications using Vue.js and Ant Design Vue.",
          "Contributed to company projects built with Vue.js, Laravel, and ThinkPHP, using Git for version control.",
          "Produced API documentation using Postman.",
        ],
      },
      {
        title: "Infrastructure & deployment",
        points: [
          "Set up CI/CD pipelines to support fast, reliable development cycles.",
          "Deployed Node.js APIs on Google App Engine.",
          "Managed DNS configuration and web hosting on Exabytes and Plesk.",
        ],
      },
      {
        title: "Planning & teamwork",
        points: [
          "Planned projects and tracked delivery using Trello and Jira.",
          "Assigned tasks to team members and discussed workflows with the team to align on implementation.",
        ],
      },
    ],
    tags: ["Vue.js", "Ant Design Vue", "Laravel", "ThinkPHP", "Node.js", "Google App Engine", "Jira"],
  },
  {
    title: "",
    company: "",
    period: "",
    location: "",
    headline: "Web Development & API Integration",
    summary: "Developing Laravel web applications and integrating third-party services.",
    groups: [
      {
        title: "Development & integration",
        points: [
          "Developed web applications using the Laravel framework, jQuery, and CSS.",
          "Integrated third-party APIs, including Zoom and the Paydibs and Revenue Monster payment gateways.",
          "Integrated analytics APIs to support tracking and reporting.",
          "Managed source code using Git and command-line Git workflows.",
        ],
      },
    ],
    tags: ["Laravel", "jQuery", "Zoom API", "Paydibs", "Revenue Monster", "Git"],
  },
];
