/**
 * PLACEHOLDER case studies. Client names, wording and every figure below are
 * stand-ins to show the layout. Replace each entry with client-approved
 * material (requirements §3, §4.06) before launch.
 */
export const caseStudiesNote =
  "Placeholder content. These entries show the final layout. Client names, text and figures will be replaced with client-approved material before launch.";

export type CaseStudy = {
  id: string;
  client: string;
  sector: string;
  title: string;
  summary: string;
  challenge: string;
  solution: string;
  results: { value: string; label: string }[];
  stack: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "order-to-cash",
    client: "Client name",
    sector: "Manufacturing & distribution",
    title: "Order-to-cash process discovery",
    summary: "Finding the step where every invoice was really waiting.",
    challenge:
      "[Placeholder] Describe the business problem in two or three plain sentences: what was slow, who felt it, and why the cause was not obvious.",
    solution:
      "[Placeholder] Describe what was built and how it was delivered: the data used, the analysis done, and the changes made first.",
    results: [
      { value: "XX%", label: "Shorter order-to-cash cycle" },
      { value: "XX days", label: "Median wait removed at one step" },
      { value: "X weeks", label: "To the first measured result" },
    ],
    stack: ["Process mining", "ERP event logs", "Dashboards"],
  },
  {
    id: "service-desk",
    client: "Client name",
    sector: "IT & shared services",
    title: "Service desk assistant with approvals",
    summary: "Routine tickets resolved end to end, with a person approving anything sensitive.",
    challenge:
      "[Placeholder] Describe the volume and type of requests the team handled by hand, and what it cost in time and response speed.",
    solution:
      "[Placeholder] Describe the assistant: which systems it works in, what it can do alone, and where a manager approves.",
    results: [
      { value: "XX%", label: "Of routine tickets resolved without an agent" },
      { value: "XX min", label: "Faster first response" },
      { value: "100%", label: "Of access changes approved by a person" },
    ],
    stack: ["AI agents", "Ticketing system", "Approval workflow"],
  },
  {
    id: "invoice-intake",
    client: "Client name",
    sector: "Finance operations",
    title: "Supplier invoice intake",
    summary: "Invoices read, matched and entered automatically; unclear ones go to a person.",
    challenge:
      "[Placeholder] Describe how invoices arrived, how they were handled before, and what kinds of errors were found late.",
    solution:
      "[Placeholder] Describe the intake flow: reading, matching to purchase orders, posting, and how exceptions are routed.",
    results: [
      { value: "XX hrs", label: "Of manual entry removed each week" },
      { value: "XX%", label: "Of invoices posted with no touch" },
      { value: "XX%", label: "Fewer entry errors found after posting" },
    ],
    stack: ["Intelligent automation", "Document reading", "ERP integration"],
  },
  {
    id: "policy-search",
    client: "Client name",
    sector: "Regulated industries",
    title: "Policy and procedure search",
    summary: "Exact answers from the current policy, with the section they came from.",
    challenge:
      "[Placeholder] Describe who needed answers, how many documents there were, and the compliance risk of a wrong answer.",
    solution:
      "[Placeholder] Describe the search: how permissions are respected, how the current version is chosen, and how answers cite their source.",
    results: [
      { value: "XX sec", label: "Typical time to a sourced answer" },
      { value: "XXX", label: "Documents searchable in one place" },
      { value: "100%", label: "Of answers show the section they came from" },
    ],
    stack: ["AI engineering", "Enterprise search", "Access control"],
  },
];
