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
