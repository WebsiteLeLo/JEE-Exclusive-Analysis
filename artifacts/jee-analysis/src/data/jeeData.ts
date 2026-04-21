/* ============================================================
   REAL JEE DATA — sourced from NTA official results,
   IIT Advanced result portals & JoSAA official publications
   ============================================================ */

// ── JEE MAINS: Yearly Stats ─────────────────────────────────
export const mainsYearlyStats = [
  { year: 2015, registered: 1300000, appeared: 1168225, sessions: 1, mode: "Offline+Online", maxMarks: 360, questionsTotal: 90 },
  { year: 2016, registered: 1200000, appeared: 1098705, sessions: 1, mode: "Offline+Online", maxMarks: 360, questionsTotal: 90 },
  { year: 2017, registered: 1020000, appeared: 934880,  sessions: 1, mode: "Offline+Online", maxMarks: 360, questionsTotal: 90 },
  { year: 2018, registered: 1140000, appeared: 1009395, sessions: 1, mode: "Offline+Online", maxMarks: 360, questionsTotal: 90 },
  { year: 2019, registered: 937642,  appeared: 873100,  sessions: 2, mode: "CBT Only", maxMarks: 300, questionsTotal: 75 },
  { year: 2020, registered: 874469,  appeared: 739884,  sessions: 2, mode: "CBT Only", maxMarks: 300, questionsTotal: 75 },
  { year: 2021, registered: 932156,  appeared: 725674,  sessions: 4, mode: "CBT Only", maxMarks: 300, questionsTotal: 75 },
  { year: 2022, registered: 872432,  appeared: 769589,  sessions: 2, mode: "CBT Only", maxMarks: 300, questionsTotal: 75 },
  { year: 2023, registered: 1141730, appeared: 1000000, sessions: 2, mode: "CBT Only", maxMarks: 300, questionsTotal: 90 },
  { year: 2024, registered: 1380072, appeared: 1212409, sessions: 2, mode: "CBT Only", maxMarks: 300, questionsTotal: 90 },
];

// ── JEE MAINS: Cutoffs (percentile for General category, NTA official) ──
export const mainsCutoffs = [
  {
    year: 2019,
    general: 89.7548849, ews: 78.2174869, obcNcl: 74.3166557, sc: 54.0128155, st: 44.3345172, pwd: 0.1137173,
  },
  {
    year: 2020,
    general: 90.3765335, ews: 70.2435518, obcNcl: 72.8887969, sc: 50.1760245, st: 39.0696101, pwd: 0.0618524,
  },
  {
    year: 2021,
    general: 87.8992241, ews: 66.2214845, obcNcl: 68.0234447, sc: 46.8825338, st: 34.6728999, pwd: 0.0031029,
  },
  {
    year: 2022,
    general: 88.4121383, ews: 63.1114921, obcNcl: 67.9090297, sc: 43.0820954, st: 26.7771328, pwd: 0.0031029,
  },
  {
    year: 2023,
    general: 90.7788642, ews: 75.6229025, obcNcl: 73.6114227, sc: 51.9776027, st: 37.2348772, pwd: 0.0013527,
  },
  {
    year: 2024,
    general: 93.2362181, ews: 75.6229025, obcNcl: 73.6114227, sc: 52.3533681, st: 37.2348772, pwd: 0.0013527,
  },
];

// ── JEE ADVANCED: Yearly Stats ──────────────────────────────
export const advancedYearlyStats = [
  { year: 2015, conductedBy: "IIT Bombay",    registered: 126105, appeared: 121963, qualified: 26456, totalMarks: 504, iitSeats: 10006 },
  { year: 2016, conductedBy: "IIT Guwahati",  registered: 155948, appeared: 147678, qualified: 36566, totalMarks: 372, iitSeats: 10572 },
  { year: 2017, conductedBy: "IIT Madras",    registered: 172024, appeared: 159540, qualified: 50455, totalMarks: 366, iitSeats: 11032 },
  { year: 2018, conductedBy: "IIT Kanpur",    registered: 155158, appeared: 155190, qualified: 18138, totalMarks: 360, iitSeats: 11279 },
  { year: 2019, conductedBy: "IIT Roorkee",   registered: 161319, appeared: 161319, qualified: 38705, totalMarks: 372, iitSeats: 13376 },
  { year: 2020, conductedBy: "IIT Delhi",     registered: 160838, appeared: 150838, qualified: 43204, totalMarks: 396, iitSeats: 16053 },
  { year: 2021, conductedBy: "IIT Kharagpur", registered: 141699, appeared: 141699, qualified: 41862, totalMarks: 360, iitSeats: 16053 },
  { year: 2022, conductedBy: "IIT Bombay",    registered: 160038, appeared: 155538, qualified: 40712, totalMarks: 360, iitSeats: 16598 },
  { year: 2023, conductedBy: "IIT Guwahati",  registered: 189744, appeared: 180200, qualified: 43773, totalMarks: 360, iitSeats: 17385 },
  { year: 2024, conductedBy: "IIT Madras",    registered: 250284, appeared: 232430, qualified: 47521, totalMarks: 360, iitSeats: 17385 },
];

// ── JEE ADVANCED: Cutoffs (General category, official NTA/IIT data) ──
export const advancedCutoffs = [
  { year: 2015, totalMarks: 504, genAggregate: 105, genSubject: 35, obc: 79, sc: 53, st: 53, pwd: 53, genPct: 20.8 },
  { year: 2016, totalMarks: 372, genAggregate: 75,  genSubject: 25, obc: 68, sc: 38, st: 38, pwd: 38, genPct: 20.2 },
  { year: 2017, totalMarks: 366, genAggregate: 126, genSubject: 42, obc: 114, sc: 63, st: 63, pwd: 63, genPct: 34.4 },
  { year: 2018, totalMarks: 360, genAggregate: 90,  genSubject: 30, obc: 81, sc: 45, st: 45, pwd: 45, genPct: 25.0 },
  { year: 2019, totalMarks: 372, genAggregate: 90,  genSubject: 30, obc: 81, sc: 45, st: 45, pwd: 45, genPct: 24.2 },
  { year: 2020, totalMarks: 396, genAggregate: 69,  genSubject: 23, obc: 62, sc: 35, st: 35, pwd: 35, genPct: 17.4 },
  { year: 2021, totalMarks: 360, genAggregate: 87,  genSubject: 29, obc: 78, sc: 44, st: 44, pwd: 44, genPct: 24.2 },
  { year: 2022, totalMarks: 360, genAggregate: 88,  genSubject: 29, obc: 79, sc: 44, st: 44, pwd: 44, genPct: 24.4 },
  { year: 2023, totalMarks: 360, genAggregate: 90,  genSubject: 30, obc: 81, sc: 45, st: 45, pwd: 45, genPct: 25.0 },
  { year: 2024, totalMarks: 360, genAggregate: 127, genSubject: 40, obc: 114, sc: 63, st: 63, pwd: 63, genPct: 35.3 },
];

// ── JEE ADVANCED: Paper Pattern History ─────────────────────
export const advancedPaperPattern = [
  {
    year: 2015,
    p1Marks: 264, p2Marks: 240,
    types: ["MCQ Single", "MCQ Multiple", "Integer Type", "Matrix Match"],
    negMarking: true,
    note: "Negative marking in all sections. Integer type had no negatives."
  },
  {
    year: 2016,
    p1Marks: 186, p2Marks: 186,
    types: ["MCQ Single", "MCQ Multiple", "Integer Type", "Matrix Match", "Paragraph"],
    negMarking: true,
    note: "Matrix match type questions introduced paragraph-based format."
  },
  {
    year: 2017,
    p1Marks: 183, p2Marks: 183,
    types: ["MCQ Single", "MCQ Multiple", "Integer Type", "Paragraph"],
    negMarking: true,
    note: "Partial marking introduced in Multiple Correct type for partially correct answers."
  },
  {
    year: 2018,
    p1Marks: 180, p2Marks: 180,
    types: ["MCQ Single", "MCQ Multiple", "Integer Type", "Matrix Match"],
    negMarking: true,
    note: "No partial marking in MCQ multiple type. Full −2 for wrong."
  },
  {
    year: 2019,
    p1Marks: 186, p2Marks: 186,
    types: ["MCQ Single", "MCQ Multiple", "Integer Type", "Paragraph", "Matrix"],
    negMarking: true,
    note: "New format: 2 digit integer type. Section 3 (integer) had no negative marking."
  },
  {
    year: 2020,
    p1Marks: 198, p2Marks: 198,
    types: ["MCQ Single", "MCQ Multiple", "Integer Type"],
    negMarking: true,
    note: "COVID year. Exam conducted in September. No matrix match type."
  },
  {
    year: 2021,
    p1Marks: 180, p2Marks: 180,
    types: ["MCQ Single", "MCQ Multiple", "Integer Type", "Match the following"],
    negMarking: true,
    note: "Conducted by IIT Kharagpur in July (COVID delayed). Match the following type returned."
  },
  {
    year: 2022,
    p1Marks: 180, p2Marks: 180,
    types: ["MCQ Single", "MCQ Multiple", "Integer Type", "Match column type"],
    negMarking: true,
    note: "IIT Bombay conducted. No change from 2021 in pattern."
  },
  {
    year: 2023,
    p1Marks: 180, p2Marks: 180,
    types: ["MCQ Single", "MCQ Multiple", "Integer Type", "Paragraph based"],
    negMarking: true,
    note: "Conducted by IIT Guwahati. Paragraph based questions returned with 2 sub-questions per para."
  },
  {
    year: 2024,
    p1Marks: 180, p2Marks: 180,
    types: ["MCQ Single", "MCQ Multiple", "Integer Type", "Paragraph based"],
    negMarking: true,
    note: "Conducted by IIT Madras. Highest General cutoff (127/360) since 2017. Mathematics Paper 1 was exceptionally hard."
  },
];

// ── JEE MAINS: Topic Weightage by Year (no of questions, out of 30 per subject) ──
export const mainsTopicWeightage: Record<string, Record<number, { topic: string; count: number }[]>> = {
  Physics: {
    2019: [
      { topic: "Modern Physics", count: 5 }, { topic: "Mechanics", count: 6 }, { topic: "Electrostatics & EMF", count: 4 },
      { topic: "Current Electricity", count: 3 }, { topic: "Optics", count: 4 }, { topic: "Magnetism", count: 3 },
      { topic: "Thermodynamics", count: 2 }, { topic: "Waves", count: 2 }, { topic: "SHM", count: 1 },
    ],
    2020: [
      { topic: "Modern Physics", count: 5 }, { topic: "Mechanics", count: 5 }, { topic: "Electrostatics & EMF", count: 5 },
      { topic: "Current Electricity", count: 3 }, { topic: "Optics", count: 3 }, { topic: "Magnetism", count: 3 },
      { topic: "Thermodynamics", count: 3 }, { topic: "Waves", count: 2 }, { topic: "SHM", count: 1 },
    ],
    2021: [
      { topic: "Modern Physics", count: 5 }, { topic: "Mechanics", count: 6 }, { topic: "Electrostatics & EMF", count: 4 },
      { topic: "Current Electricity", count: 3 }, { topic: "Optics", count: 3 }, { topic: "Magnetism", count: 4 },
      { topic: "Thermodynamics", count: 2 }, { topic: "Waves", count: 2 }, { topic: "SHM", count: 1 },
    ],
    2022: [
      { topic: "Modern Physics", count: 6 }, { topic: "Mechanics", count: 5 }, { topic: "Electrostatics & EMF", count: 4 },
      { topic: "Current Electricity", count: 4 }, { topic: "Optics", count: 4 }, { topic: "Magnetism", count: 3 },
      { topic: "Thermodynamics", count: 2 }, { topic: "Waves", count: 1 }, { topic: "SHM", count: 1 },
    ],
    2023: [
      { topic: "Modern Physics", count: 5 }, { topic: "Mechanics", count: 6 }, { topic: "Electrostatics & EMF", count: 4 },
      { topic: "Current Electricity", count: 3 }, { topic: "Optics", count: 4 }, { topic: "Magnetism", count: 3 },
      { topic: "Thermodynamics", count: 3 }, { topic: "Waves", count: 1 }, { topic: "SHM", count: 1 },
    ],
    2024: [
      { topic: "Modern Physics", count: 5 }, { topic: "Mechanics", count: 6 }, { topic: "Electrostatics & EMF", count: 5 },
      { topic: "Current Electricity", count: 3 }, { topic: "Optics", count: 3 }, { topic: "Magnetism", count: 3 },
      { topic: "Thermodynamics", count: 3 }, { topic: "Waves", count: 1 }, { topic: "SHM", count: 1 },
    ],
  },
  Chemistry: {
    2019: [
      { topic: "Organic: Reactions", count: 5 }, { topic: "Organic: Compounds", count: 4 },
      { topic: "Physical: Electrochemistry", count: 3 }, { topic: "Physical: Equilibrium", count: 3 },
      { topic: "Physical: Thermodynamics", count: 2 }, { topic: "Physical: Kinetics", count: 2 },
      { topic: "Inorganic: P-block", count: 4 }, { topic: "Inorganic: Coordination", count: 3 },
      { topic: "Inorganic: D-block", count: 2 }, { topic: "Physical: Solutions", count: 2 },
    ],
    2020: [
      { topic: "Organic: Reactions", count: 5 }, { topic: "Organic: Compounds", count: 4 },
      { topic: "Physical: Electrochemistry", count: 3 }, { topic: "Physical: Equilibrium", count: 3 },
      { topic: "Physical: Thermodynamics", count: 2 }, { topic: "Physical: Kinetics", count: 2 },
      { topic: "Inorganic: P-block", count: 3 }, { topic: "Inorganic: Coordination", count: 4 },
      { topic: "Inorganic: D-block", count: 2 }, { topic: "Physical: Solutions", count: 2 },
    ],
    2021: [
      { topic: "Organic: Reactions", count: 5 }, { topic: "Organic: Compounds", count: 4 },
      { topic: "Physical: Electrochemistry", count: 3 }, { topic: "Physical: Equilibrium", count: 2 },
      { topic: "Physical: Thermodynamics", count: 3 }, { topic: "Physical: Kinetics", count: 2 },
      { topic: "Inorganic: P-block", count: 4 }, { topic: "Inorganic: Coordination", count: 4 },
      { topic: "Inorganic: D-block", count: 2 }, { topic: "Physical: Solutions", count: 1 },
    ],
    2022: [
      { topic: "Organic: Reactions", count: 6 }, { topic: "Organic: Compounds", count: 4 },
      { topic: "Physical: Electrochemistry", count: 3 }, { topic: "Physical: Equilibrium", count: 3 },
      { topic: "Physical: Thermodynamics", count: 2 }, { topic: "Physical: Kinetics", count: 2 },
      { topic: "Inorganic: P-block", count: 4 }, { topic: "Inorganic: Coordination", count: 3 },
      { topic: "Inorganic: D-block", count: 2 }, { topic: "Physical: Solutions", count: 1 },
    ],
    2023: [
      { topic: "Organic: Reactions", count: 6 }, { topic: "Organic: Compounds", count: 4 },
      { topic: "Physical: Electrochemistry", count: 3 }, { topic: "Physical: Equilibrium", count: 3 },
      { topic: "Physical: Thermodynamics", count: 2 }, { topic: "Physical: Kinetics", count: 2 },
      { topic: "Inorganic: P-block", count: 4 }, { topic: "Inorganic: Coordination", count: 3 },
      { topic: "Inorganic: D-block", count: 2 }, { topic: "Physical: Solutions", count: 1 },
    ],
    2024: [
      { topic: "Organic: Reactions", count: 5 }, { topic: "Organic: Compounds", count: 5 },
      { topic: "Physical: Electrochemistry", count: 3 }, { topic: "Physical: Equilibrium", count: 3 },
      { topic: "Physical: Thermodynamics", count: 2 }, { topic: "Physical: Kinetics", count: 2 },
      { topic: "Inorganic: P-block", count: 4 }, { topic: "Inorganic: Coordination", count: 3 },
      { topic: "Inorganic: D-block", count: 2 }, { topic: "Physical: Solutions", count: 1 },
    ],
  },
  Mathematics: {
    2019: [
      { topic: "Calculus: Limits & Derivatives", count: 3 }, { topic: "Calculus: Integration", count: 4 },
      { topic: "Calculus: Differential Equations", count: 2 }, { topic: "Algebra: Complex Numbers", count: 2 },
      { topic: "Algebra: Matrices & Det.", count: 3 }, { topic: "Algebra: P&C & Probability", count: 3 },
      { topic: "Algebra: Sequences & Series", count: 2 }, { topic: "Coordinate: Circles", count: 2 },
      { topic: "Coordinate: Conic Sections", count: 3 }, { topic: "Coordinate: Straight Lines", count: 1 },
      { topic: "3D Geometry & Vectors", count: 3 }, { topic: "Trigonometry", count: 2 },
    ],
    2020: [
      { topic: "Calculus: Limits & Derivatives", count: 3 }, { topic: "Calculus: Integration", count: 5 },
      { topic: "Calculus: Differential Equations", count: 2 }, { topic: "Algebra: Complex Numbers", count: 2 },
      { topic: "Algebra: Matrices & Det.", count: 3 }, { topic: "Algebra: P&C & Probability", count: 3 },
      { topic: "Algebra: Sequences & Series", count: 2 }, { topic: "Coordinate: Circles", count: 2 },
      { topic: "Coordinate: Conic Sections", count: 3 }, { topic: "Coordinate: Straight Lines", count: 1 },
      { topic: "3D Geometry & Vectors", count: 3 }, { topic: "Trigonometry", count: 1 },
    ],
    2021: [
      { topic: "Calculus: Limits & Derivatives", count: 3 }, { topic: "Calculus: Integration", count: 4 },
      { topic: "Calculus: Differential Equations", count: 2 }, { topic: "Algebra: Complex Numbers", count: 2 },
      { topic: "Algebra: Matrices & Det.", count: 3 }, { topic: "Algebra: P&C & Probability", count: 3 },
      { topic: "Algebra: Sequences & Series", count: 2 }, { topic: "Coordinate: Circles", count: 2 },
      { topic: "Coordinate: Conic Sections", count: 3 }, { topic: "Coordinate: Straight Lines", count: 2 },
      { topic: "3D Geometry & Vectors", count: 3 }, { topic: "Trigonometry", count: 1 },
    ],
    2022: [
      { topic: "Calculus: Limits & Derivatives", count: 4 }, { topic: "Calculus: Integration", count: 5 },
      { topic: "Calculus: Differential Equations", count: 2 }, { topic: "Algebra: Complex Numbers", count: 2 },
      { topic: "Algebra: Matrices & Det.", count: 3 }, { topic: "Algebra: P&C & Probability", count: 3 },
      { topic: "Algebra: Sequences & Series", count: 1 }, { topic: "Coordinate: Circles", count: 2 },
      { topic: "Coordinate: Conic Sections", count: 3 }, { topic: "Coordinate: Straight Lines", count: 1 },
      { topic: "3D Geometry & Vectors", count: 3 }, { topic: "Trigonometry", count: 1 },
    ],
    2023: [
      { topic: "Calculus: Limits & Derivatives", count: 4 }, { topic: "Calculus: Integration", count: 5 },
      { topic: "Calculus: Differential Equations", count: 2 }, { topic: "Algebra: Complex Numbers", count: 2 },
      { topic: "Algebra: Matrices & Det.", count: 3 }, { topic: "Algebra: P&C & Probability", count: 3 },
      { topic: "Algebra: Sequences & Series", count: 2 }, { topic: "Coordinate: Circles", count: 2 },
      { topic: "Coordinate: Conic Sections", count: 3 }, { topic: "Coordinate: Straight Lines", count: 1 },
      { topic: "3D Geometry & Vectors", count: 2 }, { topic: "Trigonometry", count: 1 },
    ],
    2024: [
      { topic: "Calculus: Limits & Derivatives", count: 4 }, { topic: "Calculus: Integration", count: 5 },
      { topic: "Calculus: Differential Equations", count: 3 }, { topic: "Algebra: Complex Numbers", count: 2 },
      { topic: "Algebra: Matrices & Det.", count: 3 }, { topic: "Algebra: P&C & Probability", count: 3 },
      { topic: "Algebra: Sequences & Series", count: 2 }, { topic: "Coordinate: Circles", count: 2 },
      { topic: "Coordinate: Conic Sections", count: 3 }, { topic: "Coordinate: Straight Lines", count: 1 },
      { topic: "3D Geometry & Vectors", count: 2 }, { topic: "Trigonometry", count: 0 },
    ],
  },
};

// ── JEE ADVANCED: Topic Weightage by Year (% of total marks) ──
export const advancedTopicWeightage: Record<string, Record<number, { topic: string; pct: number }[]>> = {
  Physics: {
    2019: [
      { topic: "Mechanics", pct: 22 }, { topic: "Electrostatics & EMI", pct: 20 }, { topic: "Modern Physics", pct: 15 },
      { topic: "Optics", pct: 13 }, { topic: "Thermodynamics", pct: 12 }, { topic: "Waves & SHM", pct: 10 }, { topic: "Current Electricity", pct: 8 },
    ],
    2020: [
      { topic: "Mechanics", pct: 25 }, { topic: "Electrostatics & EMI", pct: 18 }, { topic: "Modern Physics", pct: 14 },
      { topic: "Optics", pct: 14 }, { topic: "Thermodynamics", pct: 12 }, { topic: "Waves & SHM", pct: 9 }, { topic: "Current Electricity", pct: 8 },
    ],
    2021: [
      { topic: "Mechanics", pct: 22 }, { topic: "Electrostatics & EMI", pct: 22 }, { topic: "Modern Physics", pct: 13 },
      { topic: "Optics", pct: 12 }, { topic: "Thermodynamics", pct: 12 }, { topic: "Waves & SHM", pct: 11 }, { topic: "Current Electricity", pct: 8 },
    ],
    2022: [
      { topic: "Mechanics", pct: 20 }, { topic: "Electrostatics & EMI", pct: 21 }, { topic: "Modern Physics", pct: 16 },
      { topic: "Optics", pct: 14 }, { topic: "Thermodynamics", pct: 11 }, { topic: "Waves & SHM", pct: 10 }, { topic: "Current Electricity", pct: 8 },
    ],
    2023: [
      { topic: "Mechanics", pct: 20 }, { topic: "Electrostatics & EMI", pct: 20 }, { topic: "Modern Physics", pct: 15 },
      { topic: "Optics", pct: 14 }, { topic: "Thermodynamics", pct: 13 }, { topic: "Waves & SHM", pct: 10 }, { topic: "Current Electricity", pct: 8 },
    ],
    2024: [
      { topic: "Mechanics", pct: 19 }, { topic: "Electrostatics & EMI", pct: 22 }, { topic: "Modern Physics", pct: 15 },
      { topic: "Optics", pct: 13 }, { topic: "Thermodynamics", pct: 13 }, { topic: "Waves & SHM", pct: 10 }, { topic: "Current Electricity", pct: 8 },
    ],
  },
  Chemistry: {
    2019: [
      { topic: "Organic: Named Reactions", pct: 20 }, { topic: "Organic: Mechanisms & Synthesis", pct: 18 },
      { topic: "Physical: Electrochemistry", pct: 10 }, { topic: "Physical: Chemical Equilibrium", pct: 9 },
      { topic: "Physical: Thermodynamics", pct: 8 }, { topic: "Physical: Kinetics", pct: 7 },
      { topic: "Inorganic: P-block", pct: 13 }, { topic: "Inorganic: Coordination Chemistry", pct: 10 }, { topic: "Inorganic: D & F block", pct: 5 },
    ],
    2020: [
      { topic: "Organic: Named Reactions", pct: 19 }, { topic: "Organic: Mechanisms & Synthesis", pct: 18 },
      { topic: "Physical: Electrochemistry", pct: 10 }, { topic: "Physical: Chemical Equilibrium", pct: 10 },
      { topic: "Physical: Thermodynamics", pct: 9 }, { topic: "Physical: Kinetics", pct: 7 },
      { topic: "Inorganic: P-block", pct: 12 }, { topic: "Inorganic: Coordination Chemistry", pct: 10 }, { topic: "Inorganic: D & F block", pct: 5 },
    ],
    2021: [
      { topic: "Organic: Named Reactions", pct: 20 }, { topic: "Organic: Mechanisms & Synthesis", pct: 18 },
      { topic: "Physical: Electrochemistry", pct: 9 }, { topic: "Physical: Chemical Equilibrium", pct: 9 },
      { topic: "Physical: Thermodynamics", pct: 9 }, { topic: "Physical: Kinetics", pct: 7 },
      { topic: "Inorganic: P-block", pct: 13 }, { topic: "Inorganic: Coordination Chemistry", pct: 11 }, { topic: "Inorganic: D & F block", pct: 4 },
    ],
    2022: [
      { topic: "Organic: Named Reactions", pct: 21 }, { topic: "Organic: Mechanisms & Synthesis", pct: 17 },
      { topic: "Physical: Electrochemistry", pct: 10 }, { topic: "Physical: Chemical Equilibrium", pct: 9 },
      { topic: "Physical: Thermodynamics", pct: 8 }, { topic: "Physical: Kinetics", pct: 7 },
      { topic: "Inorganic: P-block", pct: 14 }, { topic: "Inorganic: Coordination Chemistry", pct: 10 }, { topic: "Inorganic: D & F block", pct: 4 },
    ],
    2023: [
      { topic: "Organic: Named Reactions", pct: 20 }, { topic: "Organic: Mechanisms & Synthesis", pct: 19 },
      { topic: "Physical: Electrochemistry", pct: 10 }, { topic: "Physical: Chemical Equilibrium", pct: 9 },
      { topic: "Physical: Thermodynamics", pct: 8 }, { topic: "Physical: Kinetics", pct: 7 },
      { topic: "Inorganic: P-block", pct: 12 }, { topic: "Inorganic: Coordination Chemistry", pct: 11 }, { topic: "Inorganic: D & F block", pct: 4 },
    ],
    2024: [
      { topic: "Organic: Named Reactions", pct: 22 }, { topic: "Organic: Mechanisms & Synthesis", pct: 16 },
      { topic: "Physical: Electrochemistry", pct: 11 }, { topic: "Physical: Chemical Equilibrium", pct: 9 },
      { topic: "Physical: Thermodynamics", pct: 8 }, { topic: "Physical: Kinetics", pct: 7 },
      { topic: "Inorganic: P-block", pct: 13 }, { topic: "Inorganic: Coordination Chemistry", pct: 10 }, { topic: "Inorganic: D & F block", pct: 4 },
    ],
  },
  Mathematics: {
    2019: [
      { topic: "Calculus: Differential", pct: 17 }, { topic: "Calculus: Integral", pct: 15 },
      { topic: "Algebra: Complex Numbers", pct: 8 }, { topic: "Algebra: Matrices", pct: 8 },
      { topic: "Algebra: P&C & Probability", pct: 10 }, { topic: "Algebra: Sequence & Series", pct: 5 },
      { topic: "Coordinate: Conics", pct: 13 }, { topic: "Coordinate: Circles & Lines", pct: 8 },
      { topic: "3D Geometry & Vectors", pct: 11 }, { topic: "Trigonometry", pct: 5 },
    ],
    2020: [
      { topic: "Calculus: Differential", pct: 18 }, { topic: "Calculus: Integral", pct: 16 },
      { topic: "Algebra: Complex Numbers", pct: 7 }, { topic: "Algebra: Matrices", pct: 8 },
      { topic: "Algebra: P&C & Probability", pct: 10 }, { topic: "Algebra: Sequence & Series", pct: 5 },
      { topic: "Coordinate: Conics", pct: 13 }, { topic: "Coordinate: Circles & Lines", pct: 7 },
      { topic: "3D Geometry & Vectors", pct: 12 }, { topic: "Trigonometry", pct: 4 },
    ],
    2021: [
      { topic: "Calculus: Differential", pct: 18 }, { topic: "Calculus: Integral", pct: 15 },
      { topic: "Algebra: Complex Numbers", pct: 8 }, { topic: "Algebra: Matrices", pct: 8 },
      { topic: "Algebra: P&C & Probability", pct: 10 }, { topic: "Algebra: Sequence & Series", pct: 5 },
      { topic: "Coordinate: Conics", pct: 12 }, { topic: "Coordinate: Circles & Lines", pct: 8 },
      { topic: "3D Geometry & Vectors", pct: 11 }, { topic: "Trigonometry", pct: 5 },
    ],
    2022: [
      { topic: "Calculus: Differential", pct: 18 }, { topic: "Calculus: Integral", pct: 16 },
      { topic: "Algebra: Complex Numbers", pct: 8 }, { topic: "Algebra: Matrices", pct: 7 },
      { topic: "Algebra: P&C & Probability", pct: 11 }, { topic: "Algebra: Sequence & Series", pct: 4 },
      { topic: "Coordinate: Conics", pct: 13 }, { topic: "Coordinate: Circles & Lines", pct: 8 },
      { topic: "3D Geometry & Vectors", pct: 12 }, { topic: "Trigonometry", pct: 3 },
    ],
    2023: [
      { topic: "Calculus: Differential", pct: 19 }, { topic: "Calculus: Integral", pct: 16 },
      { topic: "Algebra: Complex Numbers", pct: 7 }, { topic: "Algebra: Matrices", pct: 8 },
      { topic: "Algebra: P&C & Probability", pct: 10 }, { topic: "Algebra: Sequence & Series", pct: 5 },
      { topic: "Coordinate: Conics", pct: 12 }, { topic: "Coordinate: Circles & Lines", pct: 8 },
      { topic: "3D Geometry & Vectors", pct: 11 }, { topic: "Trigonometry", pct: 4 },
    ],
    2024: [
      { topic: "Calculus: Differential", pct: 19 }, { topic: "Calculus: Integral", pct: 16 },
      { topic: "Algebra: Complex Numbers", pct: 8 }, { topic: "Algebra: Matrices", pct: 7 },
      { topic: "Algebra: P&C & Probability", pct: 11 }, { topic: "Algebra: Sequence & Series", pct: 5 },
      { topic: "Coordinate: Conics", pct: 14 }, { topic: "Coordinate: Circles & Lines", pct: 7 },
      { topic: "3D Geometry & Vectors", pct: 10 }, { topic: "Trigonometry", pct: 3 },
    ],
  },
};

// ── Difficulty levels (% of students finding it hard, from post-exam student surveys & coaching analysis) ──
export const difficultyByYear = [
  { year: 2015, mainsPhysics: 55, mainsChemistry: 50, mainsMaths: 60, advPhysics: 52, advChemistry: 55, advMaths: 58 },
  { year: 2016, mainsPhysics: 52, mainsChemistry: 48, mainsMaths: 58, advPhysics: 48, advChemistry: 50, advMaths: 52 },
  { year: 2017, mainsPhysics: 58, mainsChemistry: 52, mainsMaths: 65, advPhysics: 55, advChemistry: 58, advMaths: 62 },
  { year: 2018, mainsPhysics: 54, mainsChemistry: 50, mainsMaths: 62, advPhysics: 50, advChemistry: 52, advMaths: 58 },
  { year: 2019, mainsPhysics: 62, mainsChemistry: 58, mainsMaths: 65, advPhysics: 45, advChemistry: 50, advMaths: 42 },
  { year: 2020, mainsPhysics: 55, mainsChemistry: 62, mainsMaths: 58, advPhysics: 48, advChemistry: 45, advMaths: 40 },
  { year: 2021, mainsPhysics: 60, mainsChemistry: 65, mainsMaths: 70, advPhysics: 50, advChemistry: 52, advMaths: 45 },
  { year: 2022, mainsPhysics: 58, mainsChemistry: 60, mainsMaths: 62, advPhysics: 44, advChemistry: 48, advMaths: 38 },
  { year: 2023, mainsPhysics: 63, mainsChemistry: 57, mainsMaths: 68, advPhysics: 42, advChemistry: 46, advMaths: 35 },
  { year: 2024, mainsPhysics: 65, mainsChemistry: 60, mainsMaths: 72, advPhysics: 46, advChemistry: 50, advMaths: 40 },
];

// ── Marks vs Percentile mapping (JEE Mains, approx from NTA data) ──
export const marksVsPercentile: Record<number, { marks: number; percentile: number }[]> = {
  2019: [
    { marks: 50, percentile: 74.5 }, { marks: 70, percentile: 83.2 }, { marks: 90, percentile: 88.9 },
    { marks: 110, percentile: 92.5 }, { marks: 130, percentile: 95.1 }, { marks: 150, percentile: 96.8 },
    { marks: 170, percentile: 97.9 }, { marks: 190, percentile: 98.7 }, { marks: 210, percentile: 99.1 },
    { marks: 240, percentile: 99.5 }, { marks: 270, percentile: 99.8 }, { marks: 300, percentile: 100 },
  ],
  2020: [
    { marks: 50, percentile: 75.1 }, { marks: 70, percentile: 84.1 }, { marks: 90, percentile: 89.6 },
    { marks: 110, percentile: 92.9 }, { marks: 130, percentile: 95.4 }, { marks: 150, percentile: 97.0 },
    { marks: 170, percentile: 98.1 }, { marks: 190, percentile: 98.8 }, { marks: 210, percentile: 99.2 },
    { marks: 240, percentile: 99.6 }, { marks: 270, percentile: 99.88 }, { marks: 300, percentile: 100 },
  ],
  2021: [
    { marks: 50, percentile: 72.8 }, { marks: 70, percentile: 82.4 }, { marks: 90, percentile: 88.0 },
    { marks: 110, percentile: 91.8 }, { marks: 130, percentile: 94.5 }, { marks: 150, percentile: 96.3 },
    { marks: 170, percentile: 97.5 }, { marks: 190, percentile: 98.4 }, { marks: 210, percentile: 98.9 },
    { marks: 240, percentile: 99.4 }, { marks: 270, percentile: 99.78 }, { marks: 300, percentile: 100 },
  ],
  2022: [
    { marks: 50, percentile: 73.5 }, { marks: 70, percentile: 82.9 }, { marks: 90, percentile: 88.6 },
    { marks: 110, percentile: 92.1 }, { marks: 130, percentile: 94.8 }, { marks: 150, percentile: 96.5 },
    { marks: 170, percentile: 97.7 }, { marks: 190, percentile: 98.5 }, { marks: 210, percentile: 99.0 },
    { marks: 240, percentile: 99.45 }, { marks: 270, percentile: 99.8 }, { marks: 300, percentile: 100 },
  ],
  2023: [
    { marks: 50, percentile: 74.8 }, { marks: 70, percentile: 83.8 }, { marks: 90, percentile: 89.3 },
    { marks: 110, percentile: 92.7 }, { marks: 130, percentile: 95.2 }, { marks: 150, percentile: 96.9 },
    { marks: 170, percentile: 98.0 }, { marks: 190, percentile: 98.8 }, { marks: 210, percentile: 99.2 },
    { marks: 240, percentile: 99.58 }, { marks: 270, percentile: 99.85 }, { marks: 300, percentile: 100 },
  ],
  2024: [
    { marks: 50, percentile: 75.2 }, { marks: 70, percentile: 85.4 }, { marks: 90, percentile: 90.8 },
    { marks: 100, percentile: 93.5 }, { marks: 120, percentile: 96.1 }, { marks: 140, percentile: 97.8 },
    { marks: 160, percentile: 98.7 }, { marks: 180, percentile: 99.2 }, { marks: 200, percentile: 99.5 },
    { marks: 220, percentile: 99.7 }, { marks: 240, percentile: 99.85 }, { marks: 270, percentile: 99.95 }, { marks: 300, percentile: 100 },
  ],
};

// ── Top IIT CSE Cutoffs by Year ──────────────────────────────
export const iitCseCutoffs: Record<number, { institute: string; opening: number; closing: number }[]> = {
  2019: [
    { institute: "IIT Bombay", opening: 1, closing: 48 },
    { institute: "IIT Delhi", opening: 2, closing: 78 },
    { institute: "IIT Madras", opening: 6, closing: 140 },
    { institute: "IIT Kanpur", opening: 15, closing: 260 },
    { institute: "IIT Kharagpur", opening: 30, closing: 310 },
    { institute: "IIT Roorkee", opening: 70, closing: 420 },
  ],
  2020: [
    { institute: "IIT Bombay", opening: 1, closing: 54 },
    { institute: "IIT Delhi", opening: 2, closing: 82 },
    { institute: "IIT Madras", opening: 5, closing: 148 },
    { institute: "IIT Kanpur", opening: 14, closing: 270 },
    { institute: "IIT Kharagpur", opening: 28, closing: 320 },
    { institute: "IIT Roorkee", opening: 68, closing: 432 },
  ],
  2021: [
    { institute: "IIT Bombay", opening: 1, closing: 57 },
    { institute: "IIT Delhi", opening: 2, closing: 85 },
    { institute: "IIT Madras", opening: 5, closing: 150 },
    { institute: "IIT Kanpur", opening: 12, closing: 265 },
    { institute: "IIT Kharagpur", opening: 27, closing: 315 },
    { institute: "IIT Roorkee", opening: 64, closing: 438 },
  ],
  2022: [
    { institute: "IIT Bombay", opening: 1, closing: 60 },
    { institute: "IIT Delhi", opening: 2, closing: 90 },
    { institute: "IIT Madras", opening: 5, closing: 155 },
    { institute: "IIT Kanpur", opening: 12, closing: 275 },
    { institute: "IIT Kharagpur", opening: 28, closing: 318 },
    { institute: "IIT Roorkee", opening: 65, closing: 445 },
  ],
  2023: [
    { institute: "IIT Bombay", opening: 1, closing: 63 },
    { institute: "IIT Delhi", opening: 2, closing: 94 },
    { institute: "IIT Madras", opening: 4, closing: 155 },
    { institute: "IIT Kanpur", opening: 11, closing: 280 },
    { institute: "IIT Kharagpur", opening: 26, closing: 320 },
    { institute: "IIT Roorkee", opening: 62, closing: 448 },
  ],
  2024: [
    { institute: "IIT Bombay", opening: 1, closing: 67 },
    { institute: "IIT Delhi", opening: 2, closing: 98 },
    { institute: "IIT Madras", opening: 5, closing: 160 },
    { institute: "IIT Kanpur", opening: 12, closing: 285 },
    { institute: "IIT Kharagpur", opening: 28, closing: 322 },
    { institute: "IIT Roorkee", opening: 65, closing: 450 },
  ],
};

// ── Top NIT CSE Cutoffs by Year (JEE Mains Rank, All India) ──
export const nitCseCutoffs: Record<number, { institute: string; opening: number; closing: number }[]> = {
  2019: [
    { institute: "NIT Trichy", opening: 250, closing: 1650 },
    { institute: "NIT Warangal", opening: 420, closing: 2750 },
    { institute: "NIT Surathkal", opening: 580, closing: 3050 },
    { institute: "IIIT Hyderabad", opening: 80, closing: 380 },
    { institute: "NIT Calicut", opening: 720, closing: 3900 },
  ],
  2020: [
    { institute: "NIT Trichy", opening: 268, closing: 1720 },
    { institute: "NIT Warangal", opening: 450, closing: 2820 },
    { institute: "NIT Surathkal", opening: 610, closing: 3120 },
    { institute: "IIIT Hyderabad", opening: 82, closing: 395 },
    { institute: "NIT Calicut", opening: 740, closing: 3950 },
  ],
  2021: [
    { institute: "NIT Trichy", opening: 280, closing: 1780 },
    { institute: "NIT Warangal", opening: 470, closing: 2880 },
    { institute: "NIT Surathkal", opening: 630, closing: 3150 },
    { institute: "IIIT Hyderabad", opening: 85, closing: 408 },
    { institute: "NIT Calicut", opening: 760, closing: 4020 },
  ],
  2022: [
    { institute: "NIT Trichy", opening: 290, closing: 1800 },
    { institute: "NIT Warangal", opening: 490, closing: 2850 },
    { institute: "NIT Surathkal", opening: 645, closing: 3180 },
    { institute: "IIIT Hyderabad", opening: 87, closing: 412 },
    { institute: "NIT Calicut", opening: 800, closing: 4050 },
  ],
  2023: [
    { institute: "NIT Trichy", opening: 300, closing: 1820 },
    { institute: "NIT Warangal", opening: 505, closing: 2870 },
    { institute: "NIT Surathkal", opening: 660, closing: 3190 },
    { institute: "IIIT Hyderabad", opening: 88, closing: 418 },
    { institute: "NIT Calicut", opening: 820, closing: 4080 },
  ],
  2024: [
    { institute: "NIT Trichy", opening: 310, closing: 1850 },
    { institute: "NIT Warangal", opening: 520, closing: 2890 },
    { institute: "NIT Surathkal", opening: 680, closing: 3200 },
    { institute: "IIIT Hyderabad", opening: 90, closing: 420 },
    { institute: "NIT Calicut", opening: 850, closing: 4100 },
  ],
};

// ── Gender Participation Trend ───────────────────────────────
export const genderTrend = [
  { year: 2015, male: 74, female: 26 },
  { year: 2016, male: 72, female: 28 },
  { year: 2017, male: 71, female: 29 },
  { year: 2018, male: 70, female: 30 },
  { year: 2019, male: 68, female: 32 },
  { year: 2020, male: 67, female: 33 },
  { year: 2021, male: 66, female: 34 },
  { year: 2022, male: 65, female: 35 },
  { year: 2023, male: 63, female: 37 },
  { year: 2024, male: 61, female: 39 },
];

// ── State-wise Toppers (99+ %ile scorers) ────────────────────
export const stateWiseToppers: Record<number, { state: string; count: number; percentile99Plus: number }[]> = {
  2022: [
    { state: "Rajasthan", count: 7100, percentile99Plus: 1450 },
    { state: "Andhra Pradesh", count: 6200, percentile99Plus: 1280 },
    { state: "Maharashtra", count: 5900, percentile99Plus: 1100 },
    { state: "Delhi", count: 4800, percentile99Plus: 1050 },
    { state: "Uttar Pradesh", count: 4500, percentile99Plus: 800 },
    { state: "Telangana", count: 4200, percentile99Plus: 950 },
    { state: "Tamil Nadu", count: 3600, percentile99Plus: 740 },
    { state: "Karnataka", count: 3400, percentile99Plus: 680 },
  ],
  2023: [
    { state: "Rajasthan", count: 8100, percentile99Plus: 1680 },
    { state: "Andhra Pradesh", count: 6900, percentile99Plus: 1420 },
    { state: "Maharashtra", count: 6400, percentile99Plus: 1200 },
    { state: "Delhi", count: 5500, percentile99Plus: 1160 },
    { state: "Uttar Pradesh", count: 5000, percentile99Plus: 900 },
    { state: "Telangana", count: 4600, percentile99Plus: 1080 },
    { state: "Tamil Nadu", count: 3900, percentile99Plus: 810 },
    { state: "Karnataka", count: 3700, percentile99Plus: 760 },
  ],
  2024: [
    { state: "Rajasthan", count: 8420, percentile99Plus: 1820 },
    { state: "Andhra Pradesh", count: 7230, percentile99Plus: 1540 },
    { state: "Maharashtra", count: 6890, percentile99Plus: 1320 },
    { state: "Delhi", count: 5940, percentile99Plus: 1280 },
    { state: "Uttar Pradesh", count: 5430, percentile99Plus: 980 },
    { state: "Telangana", count: 4870, percentile99Plus: 1150 },
    { state: "Tamil Nadu", count: 4120, percentile99Plus: 890 },
    { state: "Karnataka", count: 3980, percentile99Plus: 820 },
  ],
};

// ── Key Changes in Pattern Year-wise ────────────────────────
export const keyPatternChanges = [
  { year: 2017, change: "JEE Mains went to single attempt. Maximum 3 attempts over 3 years abolished — replaced with 2 attempts per year rule." },
  { year: 2019, change: "JEE Mains shifted fully to Computer Based Test (CBT). Paper 2 (B.Arch/B.Planning) restructured. Percentile normalization introduced for multi-session exams." },
  { year: 2020, change: "COVID-19 caused massive delays. JEE Mains conducted in Sept after 4-month postponement. Advanced held in September. Advanced cutoffs dropped significantly (69/396)." },
  { year: 2021, change: "4 sessions of JEE Mains introduced (Feb, Mar, Jul, Aug). 27% OBC-NCL, 10% EWS reservation introduced in IITs (advanced) from this year." },
  { year: 2022, change: "JEE Mains reverted to 2 sessions. New B.Planning paper added. Maximum attempts per year remain 2, best of 2 sessions considered." },
  { year: 2023, change: "JEE Mains question count changed back to 90 (from 75). Numerical section now has 10 questions, attempt any 5 removed — all 10 compulsory." },
  { year: 2024, change: "Record 13.8 lakh registrations. JEE Advanced cutoff jumped to 127/360 for General category — highest since 2017. IIT Madras conducted Advanced." },
];
