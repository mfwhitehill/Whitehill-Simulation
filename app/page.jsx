'use client';

import { useState, useEffect } from "react";

const PHASES = [
  { id: "predict", label: "Predict", descriptor: "Identify vulnerabilities before they become crises", icon: "◎", color: "#C9A84C" },
  { id: "prepare", label: "Prepare", descriptor: "Build capability, plans and muscle memory to respond", icon: "◈", color: "#A0A0A0" },
  { id: "respond", label: "Respond", descriptor: "Navigate the acute phase with clarity and control", icon: "◆", color: "#C0392B" },
  { id: "recover", label: "Recover", descriptor: "Restore reputation, trust and operational confidence", icon: "◉", color: "#4A7C59" },
];

const SCENARIOS = [
  {
    id: "data-breach",
    category: "Cybersecurity",
    title: "Critical Data Breach",
    severity: "CRITICAL",
    phase: "respond",
    jurisdiction: "UK (ICO) / EU (GDPR) / US (FTC) — Multi-jurisdiction",
    sector: "Financial Services",
    description: "Customer PII and financial records exposed. 2.3M records compromised. A journalist from a major outlet has already contacted your press office.",
    context: "A zero-day exploit in your payment processing vendor has exposed customer data including names, SSNs, and credit card details. Regulatory notification windows are active in multiple jurisdictions simultaneously.",
    stakeholders: ["Board of Directors", "Regulators (FTC / ICO)", "Affected Customers", "Media", "Employees", "Investors", "Legal Counsel"],
    predictSignals: ["Vendor security audit gaps", "Unpatched third-party systems", "No breach response rehearsal in 18+ months"],
    prepareActions: ["Activate breach response protocol", "Pre-position legal and forensic teams", "Draft tiered holding statements by stakeholder"],
    respondActions: ["Notify regulators within jurisdictional windows", "Direct customer communication within 24hrs", "Controlled media disclosure — no speculation"],
    recoverActions: ["Independent security audit published", "Customer remediation programme launched", "Board-level governance review completed"],
    timeframe: "0–72 hours critical window",
  },
  {
    id: "executive-misconduct",
    category: "Governance",
    title: "Executive Misconduct Allegation",
    severity: "HIGH",
    phase: "respond",
    jurisdiction: "UK (FCA) / US (SEC oversight)",
    sector: "Corporate / Listed Entity",
    description: "CEO facing credible allegations of financial impropriety. Whistleblower has contacted a national press outlet. Board is fragmented.",
    context: "Anonymous whistleblower claims the CEO approved off-book payments to a supplier owned by a family member. Internal audit is underway but incomplete. Institutional investors are seeking answers.",
    stakeholders: ["Board of Directors", "Shareholders", "Employees", "Media", "Regulators (SEC)", "Legal Counsel", "Institutional Investors"],
    predictSignals: ["Weak related-party transaction controls", "No whistleblower channel audit", "Board lacking independent oversight culture"],
    prepareActions: ["Independent board sub-committee formed", "External counsel instructed", "Disclosure counsel on standby"],
    respondActions: ["Board statement — process, not prejudgement", "CEO communications suspended pending review", "Proactive SEC counsel engagement"],
    recoverActions: ["Governance reform programme announced", "Independent review findings published", "Investor relations roadshow post-resolution"],
    timeframe: "48–72 hours to first disclosure",
  },
  {
    id: "product-recall",
    category: "Product Safety",
    title: "Mass Product Safety Recall",
    severity: "CRITICAL",
    phase: "respond",
    jurisdiction: "UK (OPSS) / US (CPSC) — Product markets affected",
    sector: "Consumer Goods / Manufacturing",
    description: "Manufacturing defect linked to three injuries. Regulatory recall notice imminent. Social media amplifying injury reports.",
    context: "Product liability claims are emerging across three markets. Regulators have issued a preliminary notice. Retailer partners are distancing publicly. Supply chain is under scrutiny.",
    stakeholders: ["Consumers", "Retailers", "Regulators (CPSC / FDA)", "Media", "Employees", "Supply Chain Partners", "Legal Counsel"],
    predictSignals: ["QA audit flagged component supplier risk", "No recall simulation in 24 months", "Retailer communication protocols untested"],
    prepareActions: ["Recall logistics pre-planned by SKU and region", "Regulator relationships established in advance", "Consumer hotline infrastructure ready"],
    respondActions: ["Voluntary recall announced before regulatory compulsion", "Consumer safety first — unambiguous messaging", "Retailer joint communications coordinated"],
    recoverActions: ["Independent product safety review published", "Supply chain accountability measures announced", "Consumer trust campaign launched"],
    timeframe: "Immediate — 0 to 12 hours",
  },
  {
    id: "environmental",
    category: "Environmental",
    title: "Environmental Contamination Event",
    severity: "HIGH",
    phase: "respond",
    jurisdiction: "UK (Environment Agency / HSE)",
    sector: "Energy / Industrials",
    description: "Chemical spill from facility affecting local waterway. Community health concerns escalating. Environmental NGOs mobilising.",
    context: "A pipeline failure has released chemicals into a local river. Local authorities are involved. Community leaders are demanding answers. National media have arrived on site.",
    stakeholders: ["Local Community", "Environmental Regulators (EPA)", "Media", "Local Government", "NGOs", "Employees", "Legal Counsel"],
    predictSignals: ["Pipeline inspection overdue", "Community relations programme inactive", "No environmental incident simulation conducted"],
    prepareActions: ["Environmental emergency response plan rehearsed", "Community liaison officer designated", "Regulator notification protocols pre-agreed"],
    respondActions: ["Immediate community health priority — visible, senior leadership on site", "EPA cooperation — no legal obstruction posture", "Facts only — no premature causation statements"],
    recoverActions: ["Independent environmental remediation plan", "Community health monitoring programme funded", "Long-term community trust investment"],
    timeframe: "Ongoing — Day 1 to 30+",
  },
  {
    id: "geopolitical",
    category: "Geopolitical",
    title: "Operations in Sanctioned Territory",
    severity: "HIGH",
    phase: "predict",
    jurisdiction: "International (UK OFSI / US OFAC)",
    sector: "Multinational / Professional Services",
    description: "Subsidiary operating in region under new international sanctions. NGO report implicates the firm. Institutional investors threatening divestment.",
    context: "A newly enacted sanctions regime covers territory where a subsidiary operates. An NGO has published a report naming the firm. Government bodies in two jurisdictions are seeking clarification on compliance posture.",
    stakeholders: ["Institutional Investors", "Governments", "NGOs / Human Rights Groups", "Media", "Employees in Region", "Legal Counsel", "UN Observers"],
    predictSignals: ["Geopolitical risk monitoring not integrated into operations", "No sanctions compliance refresh in 12 months", "ESG investor concerns logged but unaddressed"],
    prepareActions: ["Sanctions compliance review commissioned", "Investor communications strategy pre-planned", "Government affairs engagement initiated quietly"],
    respondActions: ["Proactive investor briefing before media breaks", "Clear compliance posture — no ambiguity", "Employee welfare in region addressed separately and sensitively"],
    recoverActions: ["Independent compliance audit published", "Responsible exit or restructuring plan announced", "ESG framework strengthened and communicated"],
    timeframe: "72 hours to 2 weeks",
  },
  {
    id: "workplace-fatality",
    category: "Workplace Safety",
    title: "Fatal Workplace Incident",
    severity: "CRITICAL",
    phase: "respond",
    jurisdiction: "UK (HSE)",
    sector: "Construction / Manufacturing",
    description: "Worker fatality at facility. Regulator investigation launched. Union calling for work stoppage. Local media present at site.",
    context: "A worker died following a safety failure at a manufacturing plant. The regulator has launched a formal investigation. The union is publicly calling for a work stoppage pending safety review.",
    stakeholders: ["Family of Deceased", "Employees & Union", "Regulator (HSE / OSHA)", "Media", "Local Community", "Board of Directors", "Legal Counsel"],
    predictSignals: ["Safety audit findings not acted upon", "Near-miss reporting culture weak", "Union relations deteriorating prior to incident"],
    prepareActions: ["Family liaison protocol established", "Regulator engagement posture agreed in advance", "Union communication channel maintained"],
    respondActions: ["Family first — private, senior, immediate", "No operational or legal language in first 24 hours", "Full cooperation with regulator — stated publicly"],
    recoverActions: ["Independent safety review — findings published", "Memorial and family support programme", "Safety culture transformation announced with measurable commitments"],
    timeframe: "Immediate + sustained",
  },
];

const STAKEHOLDER_DATA = {
  "Board of Directors": { priority: "CRITICAL", channel: "Direct briefing", concern: "Liability, governance, fiduciary duty", tone: "Formal, precise, legally informed" },
  "Regulators (FTC / ICO)": { priority: "CRITICAL", channel: "Official filing + direct counsel contact", concern: "Compliance, enforcement, notification windows", tone: "Legal, cooperative, no speculation" },
  "Affected Customers": { priority: "CRITICAL", channel: "Direct email + hotline + social media", concern: "Safety, remedy, trust", tone: "Empathetic, clear, actionable" },
  "Media": { priority: "HIGH", channel: "Press statement + controlled press conference", concern: "Public interest, accuracy, exclusives", tone: "Transparent, controlled, no speculation" },
  "Employees": { priority: "HIGH", channel: "All-hands + internal communication cascade", concern: "Job security, leadership confidence, values", tone: "Human, honest, timely" },
  "Investors": { priority: "HIGH", channel: "Regulatory filing + investor relations call", concern: "Financial exposure, disclosure obligations", tone: "Measured, factual, forward-looking" },
  "Legal Counsel": { priority: "CRITICAL", channel: "Attorney-client privileged briefing", concern: "Liability, privilege, litigation posture", tone: "Detailed, privileged, no external language" },
  "Shareholders": { priority: "HIGH", channel: "SEC/regulatory filing + investor relations", concern: "Stock value, governance, transparency", tone: "Formal, factual, disclosure-compliant" },
  "Regulators (SEC)": { priority: "CRITICAL", channel: "Official disclosure + external counsel", concern: "Material disclosure, enforcement risk", tone: "Legal, precise, cooperative" },
  "Institutional Investors": { priority: "HIGH", channel: "Private briefing + public statement", concern: "ESG exposure, divestment threshold", tone: "Strategic, evidence-based" },
  "Consumers": { priority: "CRITICAL", channel: "Recall notice + media + direct digital", concern: "Safety, remedy, accountability", tone: "Clear, empathetic, no corporate language" },
  "Retailers": { priority: "HIGH", channel: "Direct outreach + coordinated joint statement", concern: "Shared liability, inventory, brand proximity", tone: "Operational, collaborative" },
  "Regulators (CPSC / FDA)": { priority: "CRITICAL", channel: "Formal recall coordination", concern: "Public safety enforcement", tone: "Cooperative, compliance-focused" },
  "Supply Chain Partners": { priority: "MEDIUM", channel: "Direct letter + relationship call", concern: "Shared liability, operational continuity", tone: "Practical, factual" },
  "Local Community": { priority: "CRITICAL", channel: "Town hall + local media + community liaison", concern: "Health, safety, accountability", tone: "Humble, empathetic, present" },
  "Environmental Regulators (EPA)": { priority: "CRITICAL", channel: "Formal regulatory reporting", concern: "Compliance, remediation plan", tone: "Cooperative, no obstruction" },
  "NGOs / Human Rights Groups": { priority: "MEDIUM", channel: "Direct stakeholder engagement", concern: "Accountability, remedy, systemic change", tone: "Transparent, non-defensive" },
  "Local Government": { priority: "HIGH", channel: "Government liaison + joint briefing", concern: "Public safety, political exposure", tone: "Collaborative, informative" },
  "Governments": { priority: "HIGH", channel: "Government affairs + legal counsel", concern: "Sanctions compliance, diplomatic risk", tone: "Diplomatic, legally grounded" },
  "NGOs": { priority: "MEDIUM", channel: "Stakeholder dialogue", concern: "Impact, accountability, systemic reform", tone: "Constructive, evidence-based" },
  "Employees in Region": { priority: "HIGH", channel: "Secure direct communication", concern: "Safety, continuity, company support", tone: "Protective, human, clear" },
  "UN Observers": { priority: "LOW", channel: "Formal correspondence", concern: "International standards compliance", tone: "Formal, measured" },
  "Family of Deceased": { priority: "CRITICAL", channel: "Private, senior, in-person", concern: "Dignity, support, accountability", tone: "Human only — no legal or operational language" },
  "Employees & Union": { priority: "CRITICAL", channel: "Direct union leadership meeting + all-staff", concern: "Safety, accountability, job security", tone: "Honest, respectful of grief, action-oriented" },
  "Regulator (HSE / OSHA)": { priority: "CRITICAL", channel: "Formal investigation cooperation", concern: "Enforcement, systemic failure", tone: "Cooperative, transparent, no obstruction" },
};

const RISK_QUESTIONS = [
  { id: "q1", phase: "predict", text: "Can you name the five crisis scenarios most likely to affect your organisation — and confirm they have been formally assessed and documented in the last 12 months?", weight: 15 },
  { id: "q2", phase: "predict", text: "Does your organisation systematically monitor geopolitical, regulatory, and sector-specific risk signals — and is someone accountable for escalating them to leadership?", weight: 10 },
  { id: "q3", phase: "predict", text: "Have you mapped your key stakeholders against your top crisis scenarios — identifying what each group needs, when, and through which channel?", weight: 10 },
  { id: "q4", phase: "prepare", text: "Do you have crisis communications playbooks specific to your sector and jurisdiction?", weight: 15 },
  { id: "q5", phase: "prepare", text: "Has your leadership team rehearsed a live crisis simulation in the last 18 months?", weight: 15 },
  { id: "q6", phase: "prepare", text: "Are holding statements and escalation protocols pre-drafted and approved?", weight: 10 },
  { id: "q7", phase: "respond", text: "Do you have a defined spokesperson structure with media-trained spokespeople?", weight: 10 },
  { id: "q8", phase: "respond", text: "Can your organisation activate a crisis communications response within two hours?", weight: 10 },
  { id: "q9", phase: "recover", text: "Do you have a post-crisis reputation recovery framework with defined milestones?", weight: 10 },
  { id: "q10", phase: "recover", text: "Is there a process for capturing and embedding lessons from past incidents?", weight: 5 },
];

export default function WhitehillAdvisory() {
  const [activeView, setActiveView] = useState("home");
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [activePhase, setActivePhase] = useState("predict");
  const [selectedStakeholders, setSelectedStakeholders] = useState([]);
  const [riskAnswers, setRiskAnswers] = useState({});
  const [riskScore, setRiskScore] = useState(null);
  const [mounted, setMounted] = useState(false);
  const [filterSector, setFilterSector] = useState("All");
  const [filterSeverity, setFilterSeverity] = useState("All");

  useEffect(() => {
    setTimeout(() => setMounted(true), 100);
  }, []);

  const calculateRisk = () => {
    let score = 0;
    RISK_QUESTIONS.forEach(q => {
      if (riskAnswers[q.id] === "yes") score += q.weight;
    });
    setRiskScore(score);
    setActiveView("risk-result");
  };

  const getRiskBand = (score) => {
    if (score >= 80) return { label: "RESILIENT", color: "#4A7C59", description: "Strong foundational capability across the Whitehill Cycle. Focus on stress-testing and continuous improvement." };
    if (score >= 55) return { label: "DEVELOPING", color: "#C9A84C", description: "Meaningful gaps exist in one or more phases. Targeted investment will materially reduce exposure." };
    if (score >= 30) return { label: "EXPOSED", color: "#E07B39", description: "Significant vulnerabilities across multiple phases. Crisis readiness requires urgent structured attention." };
    return { label: "CRITICAL EXPOSURE", color: "#C0392B", description: "Foundational crisis capability is absent. Immediate programme engagement is strongly recommended." };
  };

  const sectors = ["All", ...new Set(SCENARIOS.map(s => s.sector))];
  const severities = ["All", "CRITICAL", "HIGH"];
  const filteredScenarios = SCENARIOS.filter(s =>
    (filterSector === "All" || s.sector === filterSector) &&
    (filterSeverity === "All" || s.severity === filterSeverity)
  );

  const phaseColors = { predict: "#C9A84C", prepare: "#A0A0A0", respond: "#C0392B", recover: "#4A7C59" };

  return (
    <div style={{
      fontFamily: "'Cormorant Garamond', 'Palatino Linotype', Georgia, serif",
      background: "#0A0A0B",
      color: "#E8E4DC",
      minHeight: "100vh",
      position: "relative",
      overflow: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Cormorant+SC:wght@300;400;500&family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0A0A0B; }
        ::-webkit-scrollbar-thumb { background: #2A2A2A; }

        .fade-in { animation: fadeIn 0.8s ease forwards; }
        .slide-up { animation: slideUp 0.6s ease forwards; }

        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }

        .nav-item {
          cursor: pointer;
          font-family: 'Cormorant SC', serif;
          font-size: 11px;
          letter-spacing: 0.2em;
          color: #6A6A6A;
          transition: color 0.3s ease;
          text-transform: uppercase;
          padding: 6px 0;
          border-bottom: 1px solid transparent;
        }
        .nav-item:hover { color: #E8E4DC; }
        .nav-item.active { color: #C9A84C; border-bottom-color: #C9A84C; }

        .scenario-card {
          background: #111113;
          border: 1px solid #1E1E20;
          padding: 28px;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        .scenario-card::before {
          content: '';
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 2px;
          background: transparent;
          transition: background 0.3s ease;
        }
        .scenario-card:hover { border-color: #2E2E32; background: #141416; }
        .scenario-card:hover::before { background: #C9A84C; }

        .phase-tab {
          cursor: pointer;
          padding: 12px 20px;
          border: 1px solid #1E1E20;
          background: transparent;
          color: #6A6A6A;
          font-family: 'Cormorant SC', serif;
          font-size: 11px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          transition: all 0.3s ease;
        }
        .phase-tab:hover { color: #E8E4DC; border-color: #2E2E32; }
        .phase-tab.active { color: #0A0A0B; }

        .stakeholder-chip {
          border: 1px solid #2A2A2A;
          padding: 6px 14px;
          font-size: 12px;
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: 'EB Garamond', serif;
          letter-spacing: 0.05em;
          color: #8A8A8A;
        }
        .stakeholder-chip:hover { border-color: #C9A84C; color: #E8E4DC; }
        .stakeholder-chip.selected { background: #C9A84C20; border-color: #C9A84C; color: #C9A84C; }

        .risk-option {
          border: 1px solid #1E1E20;
          padding: 10px 20px;
          cursor: pointer;
          font-family: 'Cormorant SC', serif;
          font-size: 11px;
          letter-spacing: 0.12em;
          transition: all 0.2s ease;
          color: #6A6A6A;
        }
        .risk-option:hover { border-color: #2E2E32; color: #E8E4DC; }
        .risk-option.yes { background: #4A7C5920; border-color: #4A7C59; color: #4A7C59; }
        .risk-option.no { background: #C0392B20; border-color: #C0392B; color: #C0392B; }

        .btn-primary {
          background: #C9A84C;
          color: #0A0A0B;
          border: none;
          padding: 14px 36px;
          font-family: 'Cormorant SC', serif;
          font-size: 12px;
          letter-spacing: 0.2em;
          cursor: pointer;
          transition: all 0.3s ease;
          text-transform: uppercase;
        }
        .btn-primary:hover { background: #D4B866; }

        .btn-ghost {
          background: transparent;
          color: #6A6A6A;
          border: 1px solid #2A2A2A;
          padding: 12px 28px;
          font-family: 'Cormorant SC', serif;
          font-size: 11px;
          letter-spacing: 0.15em;
          cursor: pointer;
          transition: all 0.3s ease;
          text-transform: uppercase;
        }
        .btn-ghost:hover { color: #E8E4DC; border-color: #4A4A4A; }

        .divider { border: none; border-top: 1px solid #1A1A1C; margin: 32px 0; }

        .section-label {
          font-family: 'Cormorant SC', serif;
          font-size: 10px;
          letter-spacing: 0.3em;
          color: #4A4A4A;
          text-transform: uppercase;
          margin-bottom: 16px;
        }

        .grain-overlay {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 100;
          opacity: 0.025;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
          background-size: 128px 128px;
        }

        select {
          background: #111113;
          border: 1px solid #1E1E20;
          color: #8A8A8A;
          padding: 8px 14px;
          font-family: 'EB Garamond', serif;
          font-size: 13px;
          cursor: pointer;
          outline: none;
        }
        select:hover { border-color: #2E2E32; }

        @media (max-width: 768px) {
          .scenario-card { padding: 20px; }
          .phase-tab { padding: 10px 12px; font-size: 9px; }
        }
      `}</style>

      <div className="grain-overlay" />

      {/* Header */}
      <header style={{
        borderBottom: "1px solid #1A1A1C",
        padding: "0 48px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: "64px",
        position: "sticky",
        top: 0,
        background: "#0A0A0B",
        zIndex: 50,
      }}>
        <div
          onClick={() => setActiveView("home")}
          style={{ cursor: "pointer", display: "flex", alignItems: "baseline", gap: "12px" }}
        >
          <span style={{
            fontFamily: "'Cormorant SC', serif",
            fontSize: "16px",
            letterSpacing: "0.25em",
            color: "#E8E4DC",
            fontWeight: 500,
          }}>WHITEHILL</span>
          <span style={{
            fontFamily: "'Cormorant SC', serif",
            fontSize: "10px",
            letterSpacing: "0.2em",
            color: "#4A4A4A",
          }}>ADVISORS</span>
        </div>

        <nav style={{ display: "flex", gap: "32px", alignItems: "center" }}>
          {[
            { label: "Simulation", view: "scenarios" },
            { label: "Risk Audit", view: "risk" },
            { label: "The Whitehill Cycle", view: "cycle" },
          ].map(item => (
            <span
              key={item.view}
              className={`nav-item ${activeView === item.view ? "active" : ""}`}
              onClick={() => { setActiveView(item.view); setSelectedScenario(null); }}
            >{item.label}</span>
          ))}
        </nav>

        <div style={{
          fontFamily: "'Cormorant SC', serif",
          fontSize: "9px",
          letterSpacing: "0.2em",
          color: "#2E2E2E",
          textTransform: "uppercase",
        }}>Crisis & Reputation Advisory</div>
      </header>

      <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 48px" }}>

        {/* HOME */}
        {activeView === "home" && (
          <div className={mounted ? "fade-in" : ""} style={{ paddingTop: "120px", paddingBottom: "80px" }}>
            <div style={{ maxWidth: "680px" }}>
              <div style={{
                fontFamily: "'Cormorant SC', serif",
                fontSize: "10px",
                letterSpacing: "0.35em",
                color: "#C9A84C",
                marginBottom: "32px",
                textTransform: "uppercase",
              }}>The Whitehill Cycle — Crisis Simulation Platform</div>

              <h1 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(42px, 5vw, 64px)",
                fontWeight: 300,
                lineHeight: 1.1,
                color: "#E8E4DC",
                marginBottom: "32px",
                letterSpacing: "-0.01em",
              }}>
                When the crisis comes,<br />
                <em style={{ color: "#C9A84C" }}>will you be ready?</em>
              </h1>

              <p style={{
                fontFamily: "'EB Garamond', serif",
                fontSize: "18px",
                lineHeight: 1.75,
                color: "#8A8A8A",
                marginBottom: "48px",
                fontWeight: 400,
              }}>
                Whitehill Advisors' simulation platform stress-tests your organisation's crisis communications capability across the full Predict–Prepare–Respond–Recover lifecycle. Built for boards, communications leaders, and general counsel operating in complex, multi-jurisdictional environments.
              </p>

              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <button className="btn-primary" onClick={() => setActiveView("scenarios")}>
                  Enter Simulation
                </button>
                <button className="btn-ghost" onClick={() => setActiveView("risk")}>
                  Risk Audit
                </button>
              </div>
            </div>

            <hr className="divider" style={{ marginTop: "80px" }} />

            {/* Cycle Overview */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1px", background: "#1A1A1C", marginTop: "0" }}>
              {PHASES.map((phase, i) => (
                <div key={phase.id} style={{
                  background: "#0A0A0B",
                  padding: "36px 28px",
                  cursor: "pointer",
                  transition: "background 0.3s ease",
                }}
                  onMouseEnter={e => e.currentTarget.style.background = "#111113"}
                  onMouseLeave={e => e.currentTarget.style.background = "#0A0A0B"}
                  onClick={() => setActiveView("cycle")}
                >
                  <div style={{ fontSize: "20px", color: phase.color, marginBottom: "16px" }}>{phase.icon}</div>
                  <div style={{
                    fontFamily: "'Cormorant SC', serif",
                    fontSize: "13px",
                    letterSpacing: "0.2em",
                    color: phase.color,
                    marginBottom: "12px",
                    textTransform: "uppercase",
                  }}>{String(i + 1).padStart(2, "0")} — {phase.label}</div>
                  <p style={{
                    fontFamily: "'EB Garamond', serif",
                    fontSize: "14px",
                    color: "#5A5A5A",
                    lineHeight: 1.6,
                  }}>{phase.descriptor}</p>
                </div>
              ))}
            </div>

            <div style={{ marginTop: "80px", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "32px" }}>
              {[
                { stat: "6", label: "Scenario categories", sub: "Cybersecurity to geopolitical" },
                { stat: "24+", label: "Stakeholder profiles", sub: "With channel and tone guidance" },
                { stat: "4", label: "Lifecycle phases", sub: "The Whitehill Cycle" },
              ].map(item => (
                <div key={item.stat} style={{ borderTop: "1px solid #1E1E20", paddingTop: "24px" }}>
                  <div style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "48px",
                    fontWeight: 300,
                    color: "#C9A84C",
                    lineHeight: 1,
                    marginBottom: "8px",
                  }}>{item.stat}</div>
                  <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "11px", letterSpacing: "0.15em", color: "#E8E4DC", marginBottom: "6px" }}>{item.label}</div>
                  <div style={{ fontFamily: "'EB Garamond', serif", fontSize: "13px", color: "#4A4A4A" }}>{item.sub}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SCENARIOS */}
        {activeView === "scenarios" && !selectedScenario && (
          <div className="fade-in" style={{ paddingTop: "64px", paddingBottom: "80px" }}>
            <div style={{ marginBottom: "48px" }}>
              <div className="section-label">Crisis Simulation Library</div>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "36px", fontWeight: 300, color: "#E8E4DC", marginBottom: "16px" }}>
                Select a Scenario
              </h2>
              <p style={{ fontFamily: "'EB Garamond', serif", fontSize: "16px", color: "#5A5A5A", maxWidth: "560px" }}>
                Each scenario is drawn from real crisis typologies and mapped to the Whitehill Cycle. Select to explore stakeholder dynamics, phase-by-phase response strategy, and risk signals.
              </p>
            </div>

            <div style={{ display: "flex", gap: "16px", marginBottom: "40px", flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", color: "#4A4A4A" }}>SECTOR</span>
                <select value={filterSector} onChange={e => setFilterSector(e.target.value)}>
                  {sectors.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.2em", color: "#4A4A4A" }}>SEVERITY</span>
                <select value={filterSeverity} onChange={e => setFilterSeverity(e.target.value)}>
                  {severities.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1px", background: "#1A1A1C" }}>
              {filteredScenarios.map((scenario) => (
                <div
                  key={scenario.id}
                  className="scenario-card"
                  onClick={() => { setSelectedScenario(scenario); setSelectedStakeholders([]); setActivePhase("predict"); }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" }}>
                    <div>
                      <div style={{
                        fontFamily: "'Cormorant SC', serif",
                        fontSize: "9px",
                        letterSpacing: "0.25em",
                        color: "#4A4A4A",
                        marginBottom: "8px",
                        textTransform: "uppercase",
                      }}>{scenario.category} — {scenario.sector}</div>
                      <h3 style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: "22px",
                        fontWeight: 400,
                        color: "#E8E4DC",
                        lineHeight: 1.2,
                      }}>{scenario.title}</h3>
                    </div>
                    <div style={{
                      fontFamily: "'Cormorant SC', serif",
                      fontSize: "9px",
                      letterSpacing: "0.15em",
                      padding: "4px 10px",
                      border: `1px solid ${scenario.severity === "CRITICAL" ? "#C0392B" : "#C9A84C"}`,
                      color: scenario.severity === "CRITICAL" ? "#C0392B" : "#C9A84C",
                      whiteSpace: "nowrap",
                    }}>{scenario.severity}</div>
                  </div>

                  <p style={{
                    fontFamily: "'EB Garamond', serif",
                    fontSize: "15px",
                    color: "#5A5A5A",
                    lineHeight: 1.65,
                    marginBottom: "24px",
                  }}>{scenario.description}</p>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", gap: "8px" }}>
                      {PHASES.map(p => (
                        <div key={p.id} style={{
                          width: "28px",
                          height: "2px",
                          background: p.color,
                          opacity: 0.4,
                        }} />
                      ))}
                    </div>
                    <div style={{
                      fontFamily: "'Cormorant SC', serif",
                      fontSize: "9px",
                      letterSpacing: "0.15em",
                      color: "#3A3A3A",
                    }}>{scenario.timeframe}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SCENARIO DETAIL */}
        {activeView === "scenarios" && selectedScenario && (
          <div className="fade-in" style={{ paddingTop: "48px", paddingBottom: "80px" }}>
            <button className="btn-ghost" onClick={() => setSelectedScenario(null)} style={{ marginBottom: "40px" }}>
              ← Back to Library
            </button>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: "64px" }}>
              {/* Main */}
              <div>
                <div style={{ marginBottom: "8px" }}>
                  <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.25em", color: "#4A4A4A" }}>
                    {selectedScenario.category} — {selectedScenario.jurisdiction}
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "24px" }}>
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "40px", fontWeight: 300, color: "#E8E4DC", lineHeight: 1.1 }}>
                    {selectedScenario.title}
                  </h2>
                  <div style={{
                    fontFamily: "'Cormorant SC', serif",
                    fontSize: "9px",
                    letterSpacing: "0.15em",
                    padding: "6px 14px",
                    border: `1px solid ${selectedScenario.severity === "CRITICAL" ? "#C0392B" : "#C9A84C"}`,
                    color: selectedScenario.severity === "CRITICAL" ? "#C0392B" : "#C9A84C",
                    marginLeft: "24px",
                    whiteSpace: "nowrap",
                    marginTop: "6px",
                  }}>{selectedScenario.severity}</div>
                </div>

                <div style={{
                  background: "#111113",
                  border: "1px solid #1E1E20",
                  borderLeft: "3px solid #C9A84C",
                  padding: "24px",
                  marginBottom: "40px",
                }}>
                  <div className="section-label">Scenario Context</div>
                  <p style={{ fontFamily: "'EB Garamond', serif", fontSize: "17px", color: "#8A8A8A", lineHeight: 1.75 }}>
                    {selectedScenario.context}
                  </p>
                </div>

                {/* Phase Tabs */}
                <div style={{ display: "flex", gap: "1px", background: "#1A1A1C", marginBottom: "32px" }}>
                  {PHASES.map(phase => (
                    <button
                      key={phase.id}
                      className={`phase-tab ${activePhase === phase.id ? "active" : ""}`}
                      style={{
                        flex: 1,
                        background: activePhase === phase.id ? phase.color : "transparent",
                        color: activePhase === phase.id ? "#0A0A0B" : "#6A6A6A",
                        borderColor: "#1A1A1C",
                      }}
                      onClick={() => setActivePhase(phase.id)}
                    >
                      {phase.label}
                    </button>
                  ))}
                </div>

                {/* Phase Content */}
                {PHASES.map(phase => activePhase === phase.id && (
                  <div key={phase.id} className="slide-up">
                    <div style={{ display: "flex", alignItems: "baseline", gap: "12px", marginBottom: "24px" }}>
                      <span style={{ fontSize: "24px", color: phase.color }}>{phase.icon}</span>
                      <div>
                        <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "13px", letterSpacing: "0.2em", color: phase.color, marginBottom: "4px" }}>
                          {phase.label.toUpperCase()}
                        </div>
                        <div style={{ fontFamily: "'EB Garamond', serif", fontSize: "15px", color: "#5A5A5A", fontStyle: "italic" }}>
                          {phase.descriptor}
                        </div>
                      </div>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                      {(phase.id === "predict" ? selectedScenario.predictSignals :
                        phase.id === "prepare" ? selectedScenario.prepareActions :
                        phase.id === "respond" ? selectedScenario.respondActions :
                        selectedScenario.recoverActions
                      ).map((item, i) => (
                        <div key={i} style={{
                          display: "flex",
                          gap: "16px",
                          alignItems: "flex-start",
                          padding: "16px 20px",
                          background: "#111113",
                          border: "1px solid #1A1A1C",
                        }}>
                          <div style={{
                            width: "20px",
                            height: "20px",
                            border: `1px solid ${phase.color}`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: "'Cormorant SC', serif",
                            fontSize: "9px",
                            color: phase.color,
                            flexShrink: 0,
                            marginTop: "2px",
                          }}>{String(i + 1).padStart(2, "0")}</div>
                          <p style={{ fontFamily: "'EB Garamond', serif", fontSize: "16px", color: "#8A8A8A", lineHeight: 1.6 }}>{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Sidebar */}
              <div>
                <div style={{ position: "sticky", top: "96px" }}>
                  <div className="section-label">Stakeholder Map</div>
                  <p style={{ fontFamily: "'EB Garamond', serif", fontSize: "14px", color: "#4A4A4A", marginBottom: "20px", lineHeight: 1.6 }}>
                    Select stakeholders to surface communication guidance.
                  </p>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "24px" }}>
                    {selectedScenario.stakeholders.map(s => (
                      <div
                        key={s}
                        className={`stakeholder-chip ${selectedStakeholders.includes(s) ? "selected" : ""}`}
                        onClick={() => setSelectedStakeholders(prev =>
                          prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]
                        )}
                      >{s}</div>
                    ))}
                  </div>

                  {selectedStakeholders.length > 0 && (
                    <div className="slide-up" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                      {selectedStakeholders.map(s => {
                        const data = STAKEHOLDER_DATA[s];
                        if (!data) return null;
                        return (
                          <div key={s} style={{
                            background: "#111113",
                            border: "1px solid #1E1E20",
                            padding: "20px",
                          }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
                              <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "11px", letterSpacing: "0.12em", color: "#E8E4DC" }}>{s}</div>
                              <div style={{
                                fontFamily: "'Cormorant SC', serif",
                                fontSize: "8px",
                                letterSpacing: "0.1em",
                                padding: "3px 8px",
                                border: `1px solid ${data.priority === "CRITICAL" ? "#C0392B" : data.priority === "HIGH" ? "#C9A84C" : "#4A4A4A"}`,
                                color: data.priority === "CRITICAL" ? "#C0392B" : data.priority === "HIGH" ? "#C9A84C" : "#4A4A4A",
                              }}>{data.priority}</div>
                            </div>
                            {[
                              { label: "Channel", value: data.channel },
                              { label: "Primary concern", value: data.concern },
                              { label: "Tone", value: data.tone },
                            ].map(row => (
                              <div key={row.label} style={{ marginBottom: "10px" }}>
                                <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "8px", letterSpacing: "0.15em", color: "#3A3A3A", marginBottom: "4px" }}>{row.label.toUpperCase()}</div>
                                <div style={{ fontFamily: "'EB Garamond', serif", fontSize: "13px", color: "#6A6A6A", lineHeight: 1.5 }}>{row.value}</div>
                              </div>
                            ))}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <hr className="divider" />

                  <div className="section-label">Scenario Details</div>
                  {[
                    { label: "Jurisdiction", value: selectedScenario.jurisdiction },
                    { label: "Sector", value: selectedScenario.sector },
                    { label: "Critical window", value: selectedScenario.timeframe },
                  ].map(item => (
                    <div key={item.label} style={{ marginBottom: "16px" }}>
                      <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "8px", letterSpacing: "0.2em", color: "#3A3A3A", marginBottom: "4px" }}>{item.label.toUpperCase()}</div>
                      <div style={{ fontFamily: "'EB Garamond', serif", fontSize: "14px", color: "#6A6A6A" }}>{item.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* RISK AUDIT */}
        {activeView === "risk" && (
          <div className="fade-in" style={{ paddingTop: "64px", paddingBottom: "80px", maxWidth: "720px" }}>
            <div className="section-label">Crisis Readiness Audit</div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "40px", fontWeight: 300, color: "#E8E4DC", marginBottom: "20px" }}>
              Where does your organisation stand?
            </h2>
            <p style={{ fontFamily: "'EB Garamond', serif", fontSize: "17px", color: "#5A5A5A", lineHeight: 1.75, marginBottom: "48px" }}>
              The following diagnostic maps your organisation's crisis communications capability against the Whitehill Cycle. Answer honestly. The output is a readiness profile, not a grade.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
              {RISK_QUESTIONS.map((q, i) => {
                const phase = PHASES.find(p => p.id === q.phase);
                return (
                  <div key={q.id} style={{ borderTop: "1px solid #1A1A1C", paddingTop: "28px" }}>
                    <div style={{ display: "flex", gap: "12px", alignItems: "baseline", marginBottom: "16px" }}>
                      <span style={{
                        fontFamily: "'Cormorant SC', serif",
                        fontSize: "9px",
                        letterSpacing: "0.15em",
                        color: phase?.color,
                        border: `1px solid ${phase?.color}`,
                        padding: "3px 8px",
                        whiteSpace: "nowrap",
                      }}>{phase?.label.toUpperCase()}</span>
                      <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.1em", color: "#3A3A3A" }}>
                        {String(i + 1).padStart(2, "0")} / {RISK_QUESTIONS.length}
                      </span>
                    </div>
                    <p style={{ fontFamily: "'EB Garamond', serif", fontSize: "18px", color: "#C8C4BC", lineHeight: 1.6, marginBottom: "20px" }}>
                      {q.text}
                    </p>
                    <div style={{ display: "flex", gap: "12px" }}>
                      {["yes", "no"].map(answer => (
                        <div
                          key={answer}
                          className={`risk-option ${riskAnswers[q.id] === answer ? answer : ""}`}
                          onClick={() => setRiskAnswers(prev => ({ ...prev, [q.id]: answer }))}
                        >
                          {answer === "yes" ? "Yes" : "No"}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: "48px", display: "flex", gap: "16px", alignItems: "center" }}>
              <button
                className="btn-primary"
                onClick={calculateRisk}
                disabled={Object.keys(riskAnswers).length < RISK_QUESTIONS.length}
                style={{ opacity: Object.keys(riskAnswers).length < RISK_QUESTIONS.length ? 0.4 : 1 }}
              >
                Generate Readiness Profile
              </button>
              <span style={{ fontFamily: "'EB Garamond', serif", fontSize: "13px", color: "#3A3A3A", fontStyle: "italic" }}>
                {Object.keys(riskAnswers).length} of {RISK_QUESTIONS.length} answered
              </span>
            </div>
          </div>
        )}

        {/* RISK RESULT */}
        {activeView === "risk-result" && riskScore !== null && (() => {
          const band = getRiskBand(riskScore);
          const phaseScores = PHASES.map(phase => {
            const phaseQs = RISK_QUESTIONS.filter(q => q.phase === phase.id);
            const possible = phaseQs.reduce((a, q) => a + q.weight, 0);
            const achieved = phaseQs.filter(q => riskAnswers[q.id] === "yes").reduce((a, q) => a + q.weight, 0);
            return { phase, score: possible > 0 ? Math.round((achieved / possible) * 100) : 0 };
          });

          return (
            <div className="fade-in" style={{ paddingTop: "64px", paddingBottom: "80px" }}>
              <div className="section-label">Readiness Profile — Whitehill Cycle Audit</div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px", marginBottom: "64px" }}>
                <div>
                  <div style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "96px",
                    fontWeight: 300,
                    color: band.color,
                    lineHeight: 1,
                    marginBottom: "8px",
                  }}>{riskScore}<span style={{ fontSize: "36px", color: "#2A2A2A" }}>/100</span></div>
                  <div style={{
                    fontFamily: "'Cormorant SC', serif",
                    fontSize: "18px",
                    letterSpacing: "0.2em",
                    color: band.color,
                    marginBottom: "20px",
                  }}>{band.label}</div>
                  <p style={{ fontFamily: "'EB Garamond', serif", fontSize: "17px", color: "#6A6A6A", lineHeight: 1.75 }}>
                    {band.description}
                  </p>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  {phaseScores.map(({ phase, score }) => (
                    <div key={phase.id}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                        <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", letterSpacing: "0.15em", color: phase.color }}>{phase.label.toUpperCase()}</span>
                        <span style={{ fontFamily: "'Cormorant SC', serif", fontSize: "10px", color: "#4A4A4A" }}>{score}%</span>
                      </div>
                      <div style={{ height: "2px", background: "#1A1A1C", position: "relative" }}>
                        <div style={{
                          position: "absolute",
                          left: 0, top: 0, bottom: 0,
                          width: `${score}%`,
                          background: phase.color,
                          transition: "width 1s ease",
                        }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ background: "#111113", border: "1px solid #1E1E20", borderLeft: `3px solid ${band.color}`, padding: "32px", marginBottom: "48px" }}>
                <div className="section-label">Whitehill Advisors Recommendation</div>
                <p style={{ fontFamily: "'EB Garamond', serif", fontSize: "17px", color: "#8A8A8A", lineHeight: 1.75 }}>
                  {riskScore >= 80
                    ? "Your organisation demonstrates a mature crisis communications capability. We recommend an annual stress-test simulation and a rolling scenario refresh to maintain readiness as your operating environment evolves. Whitehill Advisors can design and facilitate a bespoke exercise programme tailored to your current risk profile."
                    : riskScore >= 55
                    ? "Meaningful capability exists, but gaps in one or more phases of the Whitehill Cycle represent material exposure. A targeted engagement — beginning with a facilitated simulation in your highest-risk scenario area — would provide both immediate value and a structured path to resilience."
                    : riskScore >= 30
                    ? "Your organisation is exposed across multiple phases of the crisis lifecycle. A structured engagement beginning with a Crisis Readiness Audit and followed by a phased capability-building programme is strongly recommended. Whitehill Advisors can deliver this within a defined timeline and budget."
                    : "Critical gaps exist across the full Whitehill Cycle. Immediate engagement is recommended. Whitehill Advisors offers a Crisis Readiness Accelerator — a structured programme that builds foundational capability across all four phases. It includes: an introductory diagnostic session with your leadership team, one desktop simulation scenario tailored to your highest-priority risk, a master crisis playbook developed for your organisation, and a leadership training workshop covering spokesperson readiness and crisis decision-making."}
                </p>
              </div>

              <div style={{ display: "flex", gap: "16px" }}>
                <button className="btn-primary" onClick={() => setActiveView("scenarios")}>
                  Explore Scenarios
                </button>
                <button className="btn-ghost" onClick={() => { setRiskAnswers({}); setRiskScore(null); setActiveView("risk"); }}>
                  Retake Audit
                </button>
              </div>
            </div>
          );
        })()}

        {/* THE WHITEHILL CYCLE */}
        {activeView === "cycle" && (
          <div className="fade-in" style={{ paddingTop: "64px", paddingBottom: "80px" }}>
            <div className="section-label">Proprietary Methodology</div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "40px", fontWeight: 300, color: "#E8E4DC", marginBottom: "20px" }}>
              The Whitehill Cycle
            </h2>
            <p style={{ fontFamily: "'EB Garamond', serif", fontSize: "17px", color: "#5A5A5A", lineHeight: 1.75, maxWidth: "640px", marginBottom: "64px" }}>
              Crisis does not begin when the call comes. It begins months or years earlier — in unexamined vulnerabilities, untested plans, and unexercised leadership. The Whitehill Cycle addresses the full lifecycle, from the signals that precede a crisis to the long work of recovery.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "#1A1A1C" }}>
              {PHASES.map((phase, i) => (
                <div key={phase.id} style={{
                  background: "#0A0A0B",
                  padding: "48px",
                  display: "grid",
                  gridTemplateColumns: "200px 1fr 1fr",
                  gap: "48px",
                  alignItems: "start",
                }}>
                  <div>
                    <div style={{ fontSize: "32px", color: phase.color, marginBottom: "16px" }}>{phase.icon}</div>
                    <div style={{
                      fontFamily: "'Cormorant SC', serif",
                      fontSize: "20px",
                      letterSpacing: "0.15em",
                      color: phase.color,
                      marginBottom: "8px",
                    }}>{phase.label}</div>
                    <div style={{
                      fontFamily: "'Cormorant SC', serif",
                      fontSize: "9px",
                      letterSpacing: "0.2em",
                      color: "#3A3A3A",
                    }}>Phase {String(i + 1).padStart(2, "0")}</div>
                  </div>

                  <div>
                    <div className="section-label">What this phase addresses</div>
                    <p style={{ fontFamily: "'EB Garamond', serif", fontSize: "16px", color: "#7A7A7A", lineHeight: 1.75 }}>
                      {phase.id === "predict" && "The identification and assessment of vulnerabilities — reputational, operational, geopolitical, regulatory — before they crystallise into crisis. This phase demands honest, unsentimental analysis of where your organisation is exposed and what signals you may be missing."}
                      {phase.id === "prepare" && "The structured work of building capability before it is needed. Playbooks, protocols, spokesperson training, board-level rehearsal, and the quiet discipline of maintaining readiness in the absence of urgency. Most organisations under-invest here and pay for it acutely."}
                      {phase.id === "respond" && "The acute phase — when the crisis is live, the media is calling, and the regulator is at the door. The organisations that perform best in this phase are not those that react fastest but those that act with the most clarity, because they prepared most seriously."}
                      {phase.id === "recover" && "The long work of restoring trust, reputation, and operational confidence after the acute phase has passed. Recovery is not a communications campaign. It is a sustained programme of action, accountability, and visible change — communicated consistently over time."}
                    </p>
                  </div>

                  <div>
                    <div className="section-label">Whitehill Advisors Services</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                      {(phase.id === "predict"
                        ? ["Vulnerability & Exposure Mapping", "Geopolitical & Regulatory Risk Scanning", "Stakeholder Sentiment Analysis", "Early Warning Signal Design"]
                        : phase.id === "prepare"
                        ? ["Crisis Playbook Development", "Leadership Simulation & Rehearsal", "Spokesperson & Media Training", "Board Readiness Briefings"]
                        : phase.id === "respond"
                        ? ["Real-Time Strategic Advisory", "Stakeholder Communication Architecture", "Media Strategy & Message Control", "Regulatory Engagement Counsel"]
                        : ["Post-Crisis Reputation Audit", "Recovery Communications Programme", "Institutional Trust Restoration", "Lessons & Capability Embedding"]
                      ).map(service => (
                        <div key={service} style={{
                          display: "flex",
                          gap: "12px",
                          alignItems: "center",
                          padding: "10px 14px",
                          border: "1px solid #1A1A1C",
                        }}>
                          <div style={{ width: "4px", height: "4px", background: phase.color, flexShrink: 0 }} />
                          <span style={{ fontFamily: "'EB Garamond', serif", fontSize: "14px", color: "#6A6A6A" }}>{service}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: "64px", background: "#111113", border: "1px solid #1E1E20", padding: "48px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px" }}>
              <div>
                <div className="section-label">Our Approach</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px", fontWeight: 300, color: "#E8E4DC", marginBottom: "20px", lineHeight: 1.3 }}>
                  Sector expertise. Jurisdictional fluency. Senior counsel throughout.
                </h3>
                <p style={{ fontFamily: "'EB Garamond', serif", fontSize: "16px", color: "#5A5A5A", lineHeight: 1.75 }}>
                  Whitehill Advisors works with boards, general counsel, and communications leaders in regulated industries across multiple jurisdictions. Every engagement is led by senior advisers with direct experience of the crisis environments they are retained to navigate.
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "20px", justifyContent: "center" }}>
                {[
                  { label: "Multi-jurisdictional", sub: "UK, EU, US and international regulatory environments" },
                  { label: "Sector-specific", sub: "Financial services, energy, industrials, professional services" },
                  { label: "Principal-led", sub: "Senior adviser involvement from briefing to resolution" },
                ].map(item => (
                  <div key={item.label} style={{ borderLeft: "2px solid #C9A84C", paddingLeft: "20px" }}>
                    <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "12px", letterSpacing: "0.15em", color: "#E8E4DC", marginBottom: "6px" }}>{item.label}</div>
                    <div style={{ fontFamily: "'EB Garamond', serif", fontSize: "14px", color: "#4A4A4A" }}>{item.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer style={{
        borderTop: "1px solid #1A1A1C",
        padding: "32px 48px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: "40px",
      }}>
        <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "12px", letterSpacing: "0.2em", color: "#2A2A2A" }}>
          WHITEHILL ADVISORS
        </div>
        <div style={{ fontFamily: "'EB Garamond', serif", fontSize: "13px", color: "#2A2A2A", fontStyle: "italic" }}>
          Crisis & Reputation Advisory — Predict. Prepare. Respond. Recover.
        </div>
        <div style={{ fontFamily: "'Cormorant SC', serif", fontSize: "9px", letterSpacing: "0.15em", color: "#1E1E1E" }}>
          © WHITEHILL ADVISORS
        </div>
      </footer>
    </div>
  );
}
