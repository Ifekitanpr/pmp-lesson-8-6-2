export const lesson = {
  number: "8.6.2",
  title: "Data Analytics for Project Managers",
  screens: [
    {
      id: "hook", tab: "Gauge vs. decision", type: "reveal", image: "dashboard-mechanic",
      heading: "The gauge reports. The mechanic decides.",
      open: "A car's dashboard can tell you the engine is running at 95 degrees right now. That's useful, but it's not the same as a mechanic who can tell you why the temperature has been climbing for three weeks, what it's likely to hit by next month, and what to actually do about it before the engine seizes.",
      cta: "Connect analytics to decisions",
      reveal: { title: "From a number on a screen to a genuine decision", image: "dashboard-mechanic", text: "Project analytics covers that same climb, from a number on a screen to a genuine decision. If AI from the previous lesson is the engine, data is the fuel, and analytics is the discipline of turning project data into better decisions. ECO Task 9, Evaluate Project Status, is the home of this skill — developing metrics and reconciliation, assessing current progress, measuring, analyzing, and updating metrics, and communicating status, echoing the work covered back in Lesson 6.1.1 through 6.1.3. Analytics is how a project manager answers the question every sponsor asks: are we actually okay, and how do you know?" },
    },
    {
      id: "ladder", tab: "Analytics ladder", type: "explore", image: "analytics-ladder",
      heading: "Project analytics climbs a ladder of increasing value and increasing data demand.",
      open: "Each rung answers a harder question than the one below it, and most teams live on the bottom two rungs while believing they're higher. Click each rung to climb it.",
      items: [
        { title: "Descriptive — What happened?", text: "Status reports, EVM figures like CPI and SPI covered back in Lesson 6.1.2, burndown charts, variance, defect counts. Tooling: dashboards and information radiators." },
        { title: "Diagnostic — Why did it happen?", text: "Root-cause analysis of a slip, correlating defects with a vendor, echoing the root-cause discipline covered back in Lesson 5.2.3. Tooling: drill-down, trend, and correlation analysis." },
        { title: "Predictive — What is likely to happen?", text: "EAC and VAC forecasts covered back in Lesson 6.1.2, Monte Carlo simulation on the schedule, AI risk early-warning from the previous lesson. Tooling: forecasting models and AI pattern recognition." },
        { title: "Prescriptive — What should we do about it?", text: "Recommended re-sequencing, optimal resource reallocation. Tooling: optimization and scenario simulation." },
      ],
      after: [
        { label: "Exam-relevant insight", text: "Dashboards alone are descriptive. They tell you what happened. The value of AI is largely in pushing teams up to the predictive and prescriptive rungs. Classic PMBOK tools like EVM and forecasting already span descriptive through predictive; AI extends their reach and speed, it doesn't replace the underlying discipline." },
        { label: "Worked example", text: "A CPI of 0.88 is descriptive. Root-causing it to a specific underskilled vendor task is diagnostic. An EAC forecast showing the project landing $40k over budget if nothing changes is predictive. A recommendation to reallocate two engineers from a lower-priority workstream to fix it is prescriptive. Same underlying data, four very different levels of usefulness." },
      ],
    },
    {
      id: "dashboards", tab: "Dashboards", type: "reveal", image: "dashboard-restraint",
      heading: "Dashboards and information radiators",
      open: "A dashboard is a descriptive instrument that makes status visible at a glance. An information radiator is the agile cousin, covered back in Lesson 6.1.3 — a highly visible, always-current display that the team and stakeholders can read without asking.",
      cta: "See what makes one useful",
      reveal: { title: "Restraint and accessibility", image: "dashboard-restraint", text: "PMBOK® 8 explicitly notes that AI can feed these tools in real time. The discipline isn't in building a pretty screen. It's in choosing the few metrics that actually drive decisions and ensuring the artifact is accessible to those who need it, echoing the restraint principle from Lesson 6.1.3's dashboard discussion. A dashboard nobody can reach, or that shows forty metrics and no signal, fails Task 9 regardless of how it looks." },
    },
    {
      id: "indicators", tab: "Leading vs. lagging", type: "flip", image: "leading-lagging",
      heading: "The most decision-useful distinction in project metrics is between two kinds of numbers.",
      open: "Flip both cards to see the difference.",
      items: [
        { title: "Lagging Indicators", text: "Report outcomes that have already occurred — actual cost, completed scope, or realized defects. A defect count is lagging; it tells you how many bugs already shipped." },
        { title: "Leading Indicators", text: "Predict outcomes before they land — velocity trend, cycle-time drift, team sentiment, or capacity headroom. A rising cycle-time trend on the cumulative flow diagram from Lesson 8.5.1 is leading; it warns of a bottleneck before it produces a single defect." },
      ],
      after: [{ label: "Backing context", text: "Predictive analytics is essentially the manufacture of better leading indicators. A project manager who manages only lagging indicators is always reacting. A project manager who watches leading indicators acts while there's still time, echoing the trend-analysis discipline covered back in Lesson 6.1.2." }],
    },
    {
      id: "reconciliation", tab: "Reconciliation", type: "reveal", image: "reconciliation",
      heading: "Reconciliation is the unglamorous half of Task 9 that the exam quietly loves: making the numbers agree across sources and against the baseline.",
      open: "",
      cta: "Reconcile the numbers",
      reveal: { title: "One defensible figure before reporting", image: "reconciliation", text: "When the finance system, the time-tracking tool, and the AI dashboard disagree on percent-complete, the project manager's job is to reconcile them to a single, defensible figure before reporting, echoing the rules-of-credit discipline covered back in Lesson 6.1.2." },
    },
    {
      id: "exam", tab: "Exam lens", type: "reveal", image: "exam-metrics",
      heading: "Task 9 rewards a specific kind of project manager.",
      open: "Let's name the pattern, then test it.",
      cta: "Reveal the Task 9 pattern",
      reveal: { title: "Status and metrics stems", image: "exam-metrics", text: "Task 9 rewards the project manager who measures against a baseline, reconciles discrepancies before reporting, chooses leading over purely lagging indicators where a decision is needed, and keeps artifacts accessible and current. Watch for traps that report a single tool's number without reconciliation, that drown signal in metric overload, or that treat a descriptive dashboard as if it were a forecast. \"What does the data say we should do next?\" beats \"the dashboard is green.\"" },
      quiz: {
        question: "Scenario: A project manager's dashboard shows CPI at 0.95, which looks healthy. Separately, an AI tool flags that the team's cycle time has been quietly lengthening over the past three sprints, a pattern that historically precedes schedule trouble in similar projects. The project manager reports \"we're on track\" based on the dashboard alone, without mentioning the cycle-time trend. What does this scenario illustrate?",
        answers: [
          "The report is accurate, since CPI is the most reliable metric available",
          "Both metrics should simply be averaged into a single combined score for reporting",
          "The project manager reported a lagging, descriptive metric while ignoring a leading indicator that predicted a likely problem, exactly the trap this lesson warns against",
          "The cycle-time trend should be dismissed, since AI tools are less reliable than established EVM metrics",
        ],
        correct: 2,
        correctFeedback: "Correct! CPI tells you what happened. The lengthening cycle-time trend is a leading indicator, the kind of predictive signal that can warn a project is drifting even when the dashboard still looks green. Reporting only the descriptive number while ignoring the predictive warning is precisely the \"dashboard is green\" trap this lesson calls out.",
        incorrectFeedback: "Reconsider — CPI is a lagging, descriptive indicator that says nothing about what's likely ahead; AI pattern recognition is treated as a genuine predictive tool here, not a lesser substitute for EVM; and averaging a lagging and a leading indicator produces a meaningless blended number. The two measure different things and should be reconciled and explained, not collapsed into one.",
      },
    },
    {
      id: "synthesis", tab: "Synthesis", type: "reveal", image: "analytics-synthesis",
      heading: "Strip away every rung and every trap, and one idea sits underneath this whole lesson.",
      open: "One worth carrying into the exam room.",
      cta: "Review the takeaways",
      reveal: {
        title: "Data analytics for project managers", image: "analytics-synthesis",
        text: "Analytics climbs four rungs: descriptive tells you what happened, diagnostic tells you why, predictive tells you what's likely, and prescriptive tells you what to do about it. Classic PMBOK tools already span the first three; AI extends their reach without replacing the discipline underneath them. Dashboards and information radiators earn their place through restraint and accessibility, not through showing everything at once. Leading indicators let a project manager act while there's still time, where lagging indicators only confirm what's already happened. And reconciliation, unglamorous as it is, is what turns three disagreeing numbers into one defensible figure worth reporting. \"What does the data say we should do next?\" beats \"the dashboard is green,\" every time.",
        bullets: [
          "Four rungs: descriptive (what happened), diagnostic (why), predictive (what's likely), prescriptive (what to do)",
          "AI extends the reach and speed of classic EVM/forecasting tools — it doesn't replace the underlying discipline",
          "Dashboards/radiators earn their place through restraint (few decision-driving metrics) and accessibility, not volume",
          "Leading indicators (velocity trend, cycle-time drift, sentiment, capacity) let you act before trouble lands; lagging indicators (actual cost, completed scope, defects) only confirm what already happened",
          "Reconciliation: make disagreeing sources agree to one defensible figure before reporting",
          "Exam traps: single-tool numbers reported without reconciliation, metric overload burying signal, treating a descriptive dashboard as a forecast",
        ],
      },
    },
  ],
};
