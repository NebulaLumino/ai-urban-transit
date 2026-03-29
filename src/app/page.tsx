"use client";

import { useState } from "react";
import { generateText } from "ai";
import { deepseek } from "@ai-sdk/deepseek";

function getDeepSeekClient() {
  return deepseek("deepseek-chat");
}

const CHALLENGE_OPTIONS = ["Congestion Relief", "Equity / Access", "Climate / Sustainability", "Economic Development", "Public Safety", "Aging Infrastructure"];
const PRIORITY_OPTIONS = ["Equity / Access", "Speed / Efficiency", "Coverage / Network Breadth", "Cost Effectiveness", "Environmental Impact"];

type Section = { title: string; fields: { label: string; key: string; type: string; placeholder: string; options?: string[]; required?: boolean }[] };

const SECTIONS: Section[] = [
  {
    title: "Area Profile",
    fields: [
      { label: "City/Metro Area Name", key: "city", type: "text", placeholder: "e.g., City of Austin, Austin-Round Rock Metro", required: true },
      { label: "Service Area Population", key: "population", type: "text", placeholder: "e.g., 950,000" },
      { label: "Current Transit Mode Share (%)", key: "modeShare", type: "text", placeholder: "e.g., Transit: 5%, Bike: 2%, Walk: 8%" },
    ],
  },
  {
    title: "Infrastructure",
    fields: [
      { label: "Existing Transit Infrastructure", key: "infrastructure", type: "textarea", placeholder: "Describe existing bus routes, rail lines, BRT, ferries, etc..." },
      { label: "Major Corridors & Ridership Data", key: "corridors", type: "textarea", placeholder: "List major corridors and ridership numbers if available..." },
      { label: "Key Destinations", key: "destinations", type: "textarea", placeholder: "Employment centers, hospitals, universities, transit hubs..." },
    ],
  },
  {
    title: "Goals & Constraints",
    fields: [
      { label: "Primary Challenges", key: "challenges", type: "textarea", placeholder: "Select or describe primary challenges...\n" + CHALLENGE_OPTIONS.join(", ") },
      { label: "Community Priorities", key: "priorities", type: "textarea", placeholder: "What does the community prioritize most?\n" + PRIORITY_OPTIONS.join(", ") },
      { label: "Funding Availability Range", key: "funding", type: "text", placeholder: "e.g., $50M–$200M capital, $10M/yr operating" },
    ],
  },
  {
    title: "Stakeholder Input",
    fields: [
      { label: "Public Engagement Summary", key: "engagement", type: "textarea", placeholder: "What has public engagement revealed about community transit needs?" },
      { label: "Equity Considerations", key: "equity", type: "textarea", placeholder: "Describe disadvantaged communities, transit-dependent populations, environmental justice areas..." },
    ],
  },
];

export default function UrbanTransitPage() {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [output, setOutput] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [activeSection, setActiveSection] = useState(0);

  const handleChange = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleGenerate = async () => {
    setLoading(true);
    setOutput("");
    try {
      const { text } = await generateText({
        model: getDeepSeekClient(),
        prompt: `You are an expert urban transportation planner. Generate a comprehensive transit and mobility improvement plan for the following city/metro area.

AREA INFORMATION:
${Object.entries(formData).map(([k, v]) => `${k}: ${v}`).join("\n")}

Generate a comprehensive urban transit and mobility plan containing ALL of the following sections:

# URBAN TRANSIT & MOBILITY PLAN

## 1. CURRENT STATE ASSESSMENT
Write a professional assessment of the current transit system:
- Existing services, coverage, and capacity
- Current mode share and trends
- Infrastructure condition and gaps
- Funding and governance structure
- Peer city comparisons where relevant

## 2. RIDERSHIP PROJECTION FRAMEWORK
Develop a ridership projection methodology including:
- Baseline ridership estimation approach
- Growth factors (population, employment, fuel prices, development)
- Scenario modeling framework (low/medium/high growth)
- Mode shift projections by corridor
- Key assumptions and data requirements

## 3. GAP ANALYSIS AND COVERAGE RECOMMENDATIONS
Conduct a systematic gap analysis:
- Geographic coverage gaps (underserved neighborhoods)
- Temporal gaps (evening, weekend, early morning service)
- Demographic gaps (who is being left out?)
- Connectivity gaps (first/last mile problems)
- Specific coverage recommendations with rationale

## 4. MODE SHIFT TARGETS AND RATIONALE
Set specific, data-driven mode shift targets:
- Target mode shares for transit, walking, biking, carpool, solo driving
- Rationale based on peer cities, climate goals, equity goals
- Annual reduction targets for vehicle miles traveled (VMT)
- Equity analysis of mode shift distribution

## 5. PRIORITY CORRIDORS IDENTIFIED
Identify and rank priority corridors for investment:
- Methodology for corridor prioritization
- Top 5–10 priority corridors with investment rationale
- Corridor typology (BRT-eligible, rail-worthy, express bus, etc.)
- Implementation sequencing recommendation

## 6. MULTI-MODAL INTEGRATION RECOMMENDATIONS
Develop a comprehensive multi-modal integration plan:
- Bus-rail integration and transfer optimization
- Bike-share and micro-mobility integration
- Pedestrian infrastructure priorities
- First/last mile solutions (shared ride, micro-transit)
- Fare integration and payment coordination
- Station and stop design standards

## 7. CAPITAL INVESTMENT ROADMAP
Create a phased capital investment plan:
- Short-term (0–3 years): Quick-win improvements
- Medium-term (3–7 years): Major corridor investments
- Long-term (7–15 years): Network expansion
- Cost estimates by phase
- Funding source identification (federal grants, bonds, fares, private)

## 8. FUNDING STRATEGY
Develop a diversified funding strategy:
- Federal grant programs (RAISE, INFRA, FTA programs, RAISE, etc.)
- State transportation funding
- Local ballot measures and bonds
- Value capture and developer contributions
- Farebox revenue projections
- Operating cost sustainability plan

## 9. PUBLIC ENGAGEMENT PLAN
Create a community engagement strategy:
- Stakeholder identification matrix
- Public meeting and workshop plan
- Online engagement tools
- Equity outreach to underserved communities
- Feedback integration methodology
- Transparency and reporting commitments

Format all sections with professional planning document conventions, data frameworks, and actionable recommendations.`,
      });
      setOutput(text);
    } catch (err) {
      setOutput(`Error: ${err instanceof Error ? err.message : String(err)}`);
    }
    setLoading(false);
  };

  const currentFields = SECTIONS[activeSection]?.fields || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] to-[#1a1a2e] text-white">
      <div className="max-w-6xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-purple-400 mb-1">Urban Transit & Mobility Plan Generator</h1>
          <p className="text-gray-400 text-sm">Develop data-informed, community-responsive transit improvement plans</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-[#12122a] border border-purple-900/40 rounded-xl p-6">
            <div className="flex flex-wrap gap-2 mb-6">
              {SECTIONS.map((s, i) => (
                <button
                  key={i}
                  onClick={() => setActiveSection(i)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    activeSection === i ? "bg-purple-600 text-white" : "bg-[#1a1a2e] text-gray-400 hover:text-white border border-gray-700"
                  }`}
                >
                  {s.title}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {currentFields.map((field) => (
                <div key={field.key}>
                  <label className="block text-xs text-gray-400 mb-1">
                    {field.label} {field.required && <span className="text-purple-400">*</span>}
                  </label>
                  {field.type === "textarea" ? (
                    <textarea
                      className="w-full bg-[#1a1a2e] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:border-purple-500 focus:outline-none resize-y"
                      rows={4}
                      placeholder={field.placeholder}
                      value={formData[field.key] || ""}
                      onChange={(e) => handleChange(field.key, e.target.value)}
                    />
                  ) : field.type === "select" ? (
                    <select
                      className="w-full bg-[#1a1a2e] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:border-purple-500 focus:outline-none"
                      value={formData[field.key] || ""}
                      onChange={(e) => handleChange(field.key, e.target.value)}
                    >
                      <option value="">{field.placeholder}</option>
                      {field.options?.map((o) => <option key={o} value={o}>{o}</option>)}
                    </select>
                  ) : (
                    <input
                      type="text"
                      className="w-full bg-[#1a1a2e] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:border-purple-500 focus:outline-none"
                      placeholder={field.placeholder}
                      value={formData[field.key] || ""}
                      onChange={(e) => handleChange(field.key, e.target.value)}
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="flex justify-between mt-6">
              <button
                onClick={() => setActiveSection((s) => Math.max(0, s - 1))}
                disabled={activeSection === 0}
                className="px-4 py-2 rounded-lg text-sm bg-gray-700 hover:bg-gray-600 disabled:opacity-30 transition-all"
              >
                ← Back
              </button>
              {activeSection < SECTIONS.length - 1 ? (
                <button
                  onClick={() => setActiveSection((s) => s + 1)}
                  className="px-4 py-2 rounded-lg text-sm bg-purple-600 hover:bg-purple-500 transition-all"
                >
                  Next →
                </button>
              ) : (
                <button
                  onClick={handleGenerate}
                  disabled={loading}
                  className="px-6 py-2 rounded-lg text-sm bg-purple-600 hover:bg-purple-500 disabled:opacity-50 transition-all font-medium"
                >
                  {loading ? "Generating..." : "Generate Plan"}
                </button>
              )}
            </div>
          </div>

          <div className="bg-[#12122a] border border-purple-900/40 rounded-xl p-6">
            <h2 className="text-sm font-semibold text-purple-300 mb-4">Generated Transit & Mobility Plan</h2>
            {output ? (
              <div className="prose prose-invert prose-sm max-w-none whitespace-pre-wrap text-gray-200 overflow-y-auto max-h-[600px]">
                {output}
              </div>
            ) : (
              <div className="text-gray-500 text-sm italic mt-8 text-center">
                Complete the form and click &quot;Generate Plan&quot; to produce a complete transit and mobility plan.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
