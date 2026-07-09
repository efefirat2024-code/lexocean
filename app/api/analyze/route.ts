import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import type { ContractAnalysis } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 60;

const client = new Anthropic();

const CONTRACT_ANALYSIS_TOOL: Anthropic.Tool = {
  name: "submit_contract_analysis",
  description: "Submit the structured risk analysis for a maritime contract.",
  input_schema: {
    type: "object",
    properties: {
      contractType: {
        type: "string",
        description:
          "The type of maritime contract, e.g. 'Voyage Charterparty (BIMCO GENCON-based)'.",
      },
      riskScore: {
        type: "integer",
        description: "Overall risk score from 0-100, higher = riskier.",
      },
      riskLabel: {
        type: "string",
        enum: ["Low Risk", "Medium Risk", "High Risk"],
      },
      executiveSummary: {
        type: "string",
        description:
          "A 3-5 sentence executive summary of the contract's overall risk profile.",
      },
      topRisks: {
        type: "array",
        description: "The 3-5 most material risks in the contract.",
        items: {
          type: "object",
          properties: {
            title: { type: "string" },
            severity: { type: "string", enum: ["high", "medium", "low"] },
            clause: {
              type: "string",
              description:
                "Clause reference, e.g. 'Clause 7 — Laytime & Demurrage'.",
            },
            description: { type: "string" },
            recommendation: { type: "string" },
          },
          required: [
            "title",
            "severity",
            "clause",
            "description",
            "recommendation",
          ],
        },
      },
      keyClauses: {
        type: "array",
        description: "3-5 key clauses worth summarizing for the reader.",
        items: {
          type: "object",
          properties: {
            name: { type: "string" },
            summary: { type: "string" },
          },
          required: ["name", "summary"],
        },
      },
    },
    required: [
      "contractType",
      "riskScore",
      "riskLabel",
      "executiveSummary",
      "topRisks",
      "keyClauses",
    ],
  },
};

interface ToolResult {
  contractType: string;
  riskScore: number;
  riskLabel: ContractAnalysis["riskLabel"];
  executiveSummary: string;
  topRisks: Array<Omit<ContractAnalysis["topRisks"][number], "id">>;
  keyClauses: Array<Omit<ContractAnalysis["keyClauses"][number], "id">>;
}

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const file = formData.get("file");

  if (!(file instanceof File) || file.type !== "application/pdf") {
    return NextResponse.json(
      { error: "Upload a PDF file." },
      { status: 400 }
    );
  }

  const base64 = Buffer.from(await file.arrayBuffer()).toString("base64");

  let message: Anthropic.Message;
  try {
    message = await client.messages.create({
      model: "claude-opus-4-8",
      max_tokens: 4096,
      output_config: { effort: "high" },
      tools: [CONTRACT_ANALYSIS_TOOL],
      tool_choice: { type: "tool", name: "submit_contract_analysis" },
      messages: [
        {
          role: "user",
          content: [
            {
              type: "document",
              source: {
                type: "base64",
                media_type: "application/pdf",
                data: base64,
              },
            },
            {
              type: "text",
              text: "You are a maritime contract risk analyst. Analyze this contract and call submit_contract_analysis with your findings: identify the contract type, an overall risk score (0-100, higher = riskier) and label, a concise executive summary, the most material risks with clause references and recommendations, and key clauses summarized.",
            },
          ],
        },
      ],
    });
  } catch (error) {
    if (error instanceof Anthropic.AuthenticationError) {
      return NextResponse.json(
        { error: "Invalid or missing ANTHROPIC_API_KEY." },
        { status: 500 }
      );
    }
    if (error instanceof Anthropic.APIError) {
      return NextResponse.json({ error: error.message }, { status: 502 });
    }
    throw error;
  }

  const toolUse = message.content.find(
    (block): block is Anthropic.ToolUseBlock => block.type === "tool_use"
  );

  if (!toolUse) {
    return NextResponse.json(
      { error: "The model did not return a structured analysis." },
      { status: 502 }
    );
  }

  const result = toolUse.input as ToolResult;

  const analysis: ContractAnalysis = {
    contractName: file.name,
    analyzedAt: new Date().toISOString(),
    contractType: result.contractType,
    riskScore: result.riskScore,
    riskLabel: result.riskLabel,
    executiveSummary: result.executiveSummary,
    topRisks: result.topRisks.map((risk, i) => ({ id: `risk-${i}`, ...risk })),
    keyClauses: result.keyClauses.map((clause, i) => ({
      id: `clause-${i}`,
      ...clause,
    })),
  };

  return NextResponse.json(analysis);
}
