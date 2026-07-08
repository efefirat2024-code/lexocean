export type RiskSeverity = "high" | "medium" | "low";

export interface ContractRisk {
  id: string;
  title: string;
  severity: RiskSeverity;
  clause: string;
  description: string;
  recommendation: string;
}

export interface KeyClause {
  id: string;
  name: string;
  summary: string;
}

export interface ContractAnalysis {
  contractName: string;
  analyzedAt: string;
  contractType: string;
  riskScore: number; // 0-100, higher = riskier
  riskLabel: "Low Risk" | "Medium Risk" | "High Risk";
  executiveSummary: string;
  topRisks: ContractRisk[];
  keyClauses: KeyClause[];
}

const RISK_POOL: ContractRisk[] = [
  {
    id: "risk-laytime",
    title: "Ambiguous laytime calculation",
    severity: "high",
    clause: "Clause 7 — Laytime & Demurrage",
    description:
      "The laytime commencement trigger is not clearly tied to Notice of Readiness (NOR) acceptance, creating room for dispute over when the laytime clock starts.",
    recommendation:
      "Tie laytime commencement explicitly to NOR tender and berth availability, with a defined turn-time.",
  },
  {
    id: "risk-indemnity",
    title: "Unbalanced indemnity clause",
    severity: "high",
    clause: "Clause 14 — Indemnity",
    description:
      "Indemnity obligations are one-sided in favor of the charterer, exposing the owner to uncapped liability for cargo claims arising from third-party stevedoring.",
    recommendation:
      "Negotiate a mutual indemnity structure with a liability cap tied to the cargo's declared value.",
  },
  {
    id: "risk-off-hire",
    title: "Broad off-hire triggers",
    severity: "medium",
    clause: "Clause 17 — Off-Hire",
    description:
      "Off-hire conditions include vaguely defined 'operational inefficiency' language that could be invoked for minor, non-material issues.",
    recommendation:
      "Narrow off-hire triggers to objectively measurable events (e.g., breakdown, deficiency of crew) with a materiality threshold.",
  },
  {
    id: "risk-jurisdiction",
    title: "Unfavorable jurisdiction and arbitration seat",
    severity: "medium",
    clause: "Clause 24 — Law & Arbitration",
    description:
      "The governing law and arbitration seat favor the counterparty's home jurisdiction, increasing cost and complexity in the event of a dispute.",
    recommendation:
      "Propose a neutral arbitration seat (e.g., London or Singapore) under LMAA or SIAC rules.",
  },
  {
    id: "risk-bunkers",
    title: "Underspecified bunker quality clause",
    severity: "medium",
    clause: "Clause 11 — Bunkers",
    description:
      "Bunker fuel quality specifications reference an outdated ISO standard and lack a clear remedy process for off-spec fuel.",
    recommendation:
      "Update to ISO 8217:2017 and add a defined claims procedure with sampling protocol (MARPOL-compliant).",
  },
  {
    id: "risk-termination",
    title: "Termination clause lacks cure period",
    severity: "low",
    clause: "Clause 28 — Termination",
    description:
      "Either party may terminate for breach without a defined cure period, increasing the risk of premature contract termination over minor breaches.",
    recommendation:
      "Add a 5-10 business day cure period for remediable breaches before termination rights are triggered.",
  },
  {
    id: "risk-force-majeure",
    title: "Narrow force majeure definition",
    severity: "low",
    clause: "Clause 31 — Force Majeure",
    description:
      "The force majeure clause excludes port congestion and piracy, both material operational risks in the vessel's trading area.",
    recommendation:
      "Expand the force majeure list to include port congestion, piracy, and sanctions-driven restrictions.",
  },
];

const KEY_CLAUSE_POOL: KeyClause[] = [
  {
    id: "clause-freight",
    name: "Freight & Payment Terms",
    summary:
      "Freight is payable within 5 banking days of signing/releasing bills of lading, less 3.75% total commission.",
  },
  {
    id: "clause-nor",
    name: "Notice of Readiness",
    summary:
      "NOR may be tendered whether in berth or not (WIBON), subject to the vessel being in all respects ready to load/discharge.",
  },
  {
    id: "clause-cargo",
    name: "Cargo & Loading",
    summary:
      "Vessel to load a full and complete cargo, with shipper/charterer responsible for stowage under owner's supervision.",
  },
  {
    id: "clause-liens",
    name: "Lien Clause",
    summary:
      "Owners have a lien on cargo and sub-freights for freight, deadfreight, demurrage, and damages for detention.",
  },
];

function pseudoRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export function generateMockAnalysis(fileName?: string): ContractAnalysis {
  const seed = fileName
    ? fileName.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0)
    : 42;

  const riskScore = 35 + Math.floor(pseudoRandom(seed) * 45); // 35-80
  const riskLabel: ContractAnalysis["riskLabel"] =
    riskScore >= 65 ? "High Risk" : riskScore >= 40 ? "Medium Risk" : "Low Risk";

  const shuffledRisks = [...RISK_POOL].sort(
    (a, b) => pseudoRandom(seed + a.id.length) - pseudoRandom(seed + b.id.length)
  );

  return {
    contractName: fileName || "Voyage_Charterparty_MV_Nordic_Star.pdf",
    analyzedAt: new Date().toISOString(),
    contractType: "Voyage Charterparty (BIMCO GENCON-based)",
    riskScore,
    riskLabel,
    executiveSummary:
      "This voyage charterparty is broadly market-standard but contains several clauses that shift risk toward the charterer's favor. The most material concerns are an ambiguous laytime commencement trigger and a one-sided indemnity clause that could expose the owner to uncapped cargo claim liability. Jurisdiction and off-hire language also warrant negotiation before execution. No sanctions-related red flags were identified in the counterparty or vessel details provided.",
    topRisks: shuffledRisks.slice(0, 4),
    keyClauses: KEY_CLAUSE_POOL,
  };
}
