import type { CategoryId, Task } from "./types";

export const company = {
  name: "QUIKLEE",
  role: "Product Support Intern",
  duration: "August 2026 – Present",
  intro:
    "Behind every working platform is a series of problems solved, workflows optimized and systems understood. Here's what I've worked on.",
};

export const categories: { id: CategoryId; letter: string; label: string }[] = [
  { id: "easyecom", letter: "A", label: "EasyEcom Platform Operations" },
  { id: "fynd", letter: "B", label: "FYND & EasyEcom Integration" },
  { id: "api", letter: "C", label: "API Testing & Technical Analysis" },
  { id: "automation", letter: "D", label: "Automation" },
  { id: "dashboards", letter: "E", label: "Dashboards & Reporting" },
  { id: "support", letter: "F", label: "Technical Support & Operations" },
  { id: "training", letter: "G", label: "Training & Knowledge Acquired" },
];

export const filters: { id: "all" | CategoryId; label: string }[] = [
  { id: "all", label: "All Work" },
  { id: "easyecom", label: "EasyEcom" },
  { id: "fynd", label: "FYND Integration" },
  { id: "api", label: "API & Testing" },
  { id: "automation", label: "Automation" },
  { id: "dashboards", label: "Dashboards" },
  { id: "support", label: "Technical Support" },
  { id: "training", label: "Training" },
];

export const platforms = ["EasyEcom", "FYND", "Postman", "Google Apps Script", "Python"];

type Draft = Omit<Task, "n" | "kind" | "tags"> & { tags?: CategoryId[]; kind?: Task["kind"] };

const drafts: Draft[] = [
  // A — EasyEcom Platform Operations
  {
    id: "awb-already-created", category: "easyecom", featured: true,
    title: "AWB Already Created Issue Resolution",
    summary: "Investigated and resolved issues involving AWB numbers that had already been generated, helping maintain accurate shipment workflows.",
    tools: ["EasyEcom"],
  },
  {
    id: "user-creation", category: "easyecom",
    title: "User Creation and Management",
    summary: "Created user accounts in EasyEcom and handled platform user configurations.",
    tools: ["EasyEcom"],
  },
  {
    id: "purchase-orders", category: "easyecom",
    title: "Purchase Order Management",
    summary: "Created purchase orders and worked with purchase-order workflows in EasyEcom.",
    tools: ["EasyEcom"],
  },
  {
    id: "inventory", category: "easyecom",
    title: "Inventory Management",
    summary: "Worked on inventory operations and inventory-related platform management.",
    tools: ["EasyEcom"],
  },
  {
    id: "order-creation", category: "easyecom",
    title: "Order Creation and Processing",
    summary: "Created orders and handled order-processing workflows.",
    tools: ["EasyEcom"],
  },
  {
    id: "outbound-errors", category: "easyecom",
    title: "Outbound Error Resolution",
    summary: "Investigated and handled outbound errors affecting shipment operations.",
    tools: ["EasyEcom"],
  },
  {
    id: "already-scanned", category: "easyecom",
    title: "Already Scanned Order Issues",
    summary: "Worked on resolving issues involving orders that had already been scanned.",
    tools: ["EasyEcom"],
  },
  {
    id: "brand-moved", category: "easyecom",
    title: "Brand-Moved Order Issues",
    summary: "Investigated order-related issues when brands or order locations had changed.",
    tools: ["EasyEcom"],
  },
  {
    id: "hub-lane", category: "easyecom",
    title: "Hub & Lane Setup",
    summary: "Handled hub and lane setup as part of product workflows across FYND and EasyEcom.",
    tools: ["FYND", "EasyEcom"],
  },
  // B — FYND & EasyEcom Integration
  {
    id: "data-mismatch", category: "fynd", featured: true,
    title: "Data Mismatch Investigation",
    summary: "Investigated data discrepancies between FYND and EasyEcom and analysed inconsistencies across the platforms.",
    tools: ["FYND", "EasyEcom"],
  },
  {
    id: "status-mismatch", category: "fynd",
    title: "Order Status Mismatch Analysis",
    summary: "Worked on identifying and understanding order-status differences between integrated platforms.",
    tools: ["FYND", "EasyEcom"],
  },
  {
    id: "brand-config", category: "fynd",
    title: "Brand Configuration and Details",
    summary: "Worked with brand information and configurations in the new live dashboard.",
    tools: ["FYND", "EasyEcom"],
  },
  {
    id: "brand-location-keys", category: "fynd",
    title: "Brand Location Keys",
    summary: "Handled brand location key-related configurations and operational data.",
    tools: ["FYND", "EasyEcom"],
  },
  {
    id: "status-updates", category: "fynd",
    title: "Order Status Updates",
    summary: "Worked on updating order statuses to delivered and validating status consistency.",
    tools: ["FYND", "EasyEcom"],
  },
  // C — API Testing & Technical Analysis
  {
    id: "postman-testing", category: "api", featured: true,
    title: "API Testing Using Postman",
    summary: "Performed API testing to validate order-status information and understand API responses.",
    tools: ["Postman"],
  },
  {
    id: "status-validation", category: "api",
    title: "Order Status Validation",
    summary: "Analysed API responses and compared order information across platforms.",
    tools: ["Postman", "FYND", "EasyEcom"],
  },
  {
    id: "python-postman", category: "api", featured: true, tags: ["automation"],
    title: "Python-Based Postman Automation",
    summary: "Developed Python code to automate Postman-related testing and repetitive API workflows.",
    tools: ["Python", "Postman"],
  },
  // D — Automation (from resume)
  {
    id: "awb-tracking-sheet", category: "automation", featured: true,
    title: "AWB-Based Shipment Tracking Sheet",
    summary: "Developed an automated Google Sheets solution using Google Apps Script, integrating FYND and EasyEcom APIs for AWB-based shipment tracking, with automated data retrieval and a 30-minute refresh.",
    tools: ["Google Apps Script", "Google Sheets", "FYND API", "EasyEcom API"],
  },
  {
    id: "sales-reporting", category: "automation",
    title: "Date-Range Sales Reporting Automation",
    summary: "Developed an automated Google Sheets solution using Google Apps Script and the FYND and EasyEcom APIs for date-range-based sales reporting, with automated data retrieval, formula application and data processing to reduce repetitive manual reporting.",
    tools: ["Google Apps Script", "Google Sheets", "FYND API", "EasyEcom API"],
  },
  // E — Dashboards & Reporting
  {
    id: "finance-dashboard", category: "dashboards", featured: true,
    title: "Finance Dashboard Development",
    summary: "Worked on building a dashboard for the finance team to support reporting and operational visibility.",
    tools: ["Dashboard"],
  },
  {
    id: "live-dashboard", category: "dashboards",
    title: "New Live Dashboard Updates",
    summary: "Worked with brand details and data-related updates in the new live dashboard.",
    tools: ["Dashboard"],
  },
  {
    id: "documentation", category: "dashboards",
    title: "Fynd–EasyEcom Documentation",
    summary: "Prepared documentation related to the integration and platform workflows.",
    tools: ["FYND", "EasyEcom"],
  },
  {
    id: "meeting-reports", category: "dashboards",
    title: "Meeting and Follow-up Reporting",
    summary: "Participated in Fynd-related discussions and prepared follow-up reports.",
    tools: ["FYND"],
  },
  // F — Technical Support & Operations
  {
    id: "printer-followup", category: "support",
    title: "Printer Issue Follow-up",
    summary: "Followed up on printer-related operational issues.",
    tools: [],
  },
  {
    id: "account-emails", category: "support",
    title: "Account Creation Communication",
    summary: "Handled account-creation email communication.",
    tools: ["Email"],
  },
  {
    id: "platform-issues", category: "support",
    title: "Platform Issue Investigation",
    summary: "Investigated operational and technical issues affecting platform workflows.",
    tools: [],
  },
  // G — Training & Knowledge Acquired (learning, not delivered work)
  {
    id: "train-fynd", category: "training", kind: "training",
    title: "Fynd Dashboard Training",
    summary: "Training on the Fynd dashboard.",
    tools: ["FYND"],
  },
  {
    id: "train-easyecom", category: "training", kind: "training",
    title: "EasyEcom Platform Training",
    summary: "Training on the EasyEcom platform.",
    tools: ["EasyEcom"],
  },
  {
    id: "train-mismatch", category: "training", kind: "training",
    title: "Order-Status Mismatch Data Training",
    summary: "Training on order-status mismatch data.",
    tools: ["FYND", "EasyEcom"],
  },
  {
    id: "train-trips", category: "training", kind: "training",
    title: "Scheduled Trip Workflow Training",
    summary: "Training on the scheduled trip workflow.",
    tools: [],
  },
  {
    id: "train-ops", category: "training", kind: "training",
    title: "Operational Workflow Understanding",
    summary: "Building an understanding of operational workflows.",
    tools: [],
  },
  {
    id: "train-integration", category: "training", kind: "training",
    title: "Integration and Order-Processing Knowledge",
    summary: "Building knowledge of integration and order-processing flows.",
    tools: [],
  },
];

export const tasks: Task[] = drafts.map((d, i) => ({
  ...d,
  n: i + 1,
  kind: d.kind ?? "work",
  tags: d.tags ?? [],
}));
