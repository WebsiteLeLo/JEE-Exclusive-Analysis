export const overviewStats = {
  mainsRegistered: 1380072,
  mainsAppeared: 1212409,
  mainsQualified: 250284,
  advancedRegistered: 250284,
  advancedAppeared: 232430,
  advancedQualified: 47521,
  year: 2024,
};

export const mainsCutoffs2024 = [
  { category: "General", cutoff: 90.7788642, rank: 48128 },
  { category: "EWS", cutoff: 75.6229025, rank: 55000 },
  { category: "OBC-NCL", cutoff: 73.6114227, rank: 100000 },
  { category: "SC", cutoff: 51.9776027, rank: 26000 },
  { category: "ST", cutoff: 37.2348772, rank: 12000 },
  { category: "PwD", cutoff: 0.0031029, rank: 2000 },
];

export const advancedCutoffs2024 = [
  { category: "General", minMarks: 127, minPercent: 31.75, totalPapers: "P1+P2 = 360" },
  { category: "EWS/OBC-NCL", minMarks: 114, minPercent: 31.67, totalPapers: "P1+P2 = 360" },
  { category: "SC/ST/PwD", minMarks: 63, minPercent: 17.5, totalPapers: "P1+P2 = 360" },
];

export const subjectWeightageMain = [
  {
    subject: "Physics",
    color: "#3b82f6",
    topics: [
      { name: "Modern Physics", weight: 18, difficulty: "moderate" },
      { name: "Optics", weight: 12, difficulty: "moderate" },
      { name: "Electrostatics", weight: 11, difficulty: "hard" },
      { name: "Mechanics", weight: 15, difficulty: "hard" },
      { name: "Current Electricity", weight: 10, difficulty: "easy" },
      { name: "Magnetism", weight: 10, difficulty: "moderate" },
      { name: "Waves & Sound", weight: 8, difficulty: "moderate" },
      { name: "Thermodynamics", weight: 9, difficulty: "moderate" },
      { name: "Semiconductors", weight: 7, difficulty: "easy" },
    ]
  },
  {
    subject: "Chemistry",
    color: "#22c55e",
    topics: [
      { name: "Organic Chemistry", weight: 35, difficulty: "hard" },
      { name: "Physical Chemistry", weight: 38, difficulty: "moderate" },
      { name: "Inorganic Chemistry", weight: 27, difficulty: "easy" },
    ]
  },
  {
    subject: "Mathematics",
    color: "#f59e0b",
    topics: [
      { name: "Calculus", weight: 25, difficulty: "hard" },
      { name: "Coordinate Geometry", weight: 18, difficulty: "moderate" },
      { name: "Algebra", weight: 20, difficulty: "moderate" },
      { name: "Vectors & 3D", weight: 12, difficulty: "hard" },
      { name: "Probability", weight: 10, difficulty: "moderate" },
      { name: "Trigonometry", weight: 8, difficulty: "easy" },
      { name: "Matrices & Det.", weight: 7, difficulty: "easy" },
    ]
  }
];

export const subjectWeightageAdvanced = [
  {
    subject: "Physics",
    color: "#3b82f6",
    topics: [
      { name: "Mechanics", weight: 20, difficulty: "hard" },
      { name: "Electrostatics & Magnetics", weight: 22, difficulty: "hard" },
      { name: "Modern Physics", weight: 15, difficulty: "moderate" },
      { name: "Optics", weight: 13, difficulty: "hard" },
      { name: "Thermodynamics", weight: 12, difficulty: "moderate" },
      { name: "Waves", weight: 10, difficulty: "moderate" },
      { name: "Current Electricity", weight: 8, difficulty: "easy" },
    ]
  },
  {
    subject: "Chemistry",
    color: "#22c55e",
    topics: [
      { name: "Organic Chemistry", weight: 38, difficulty: "hard" },
      { name: "Physical Chemistry", weight: 35, difficulty: "hard" },
      { name: "Inorganic Chemistry", weight: 27, difficulty: "moderate" },
    ]
  },
  {
    subject: "Mathematics",
    color: "#f59e0b",
    topics: [
      { name: "Calculus (Differential)", weight: 18, difficulty: "hard" },
      { name: "Calculus (Integral)", weight: 15, difficulty: "hard" },
      { name: "Algebra", weight: 18, difficulty: "hard" },
      { name: "Coordinate Geometry", weight: 15, difficulty: "moderate" },
      { name: "Vectors & 3D Geometry", weight: 14, difficulty: "hard" },
      { name: "Probability", weight: 10, difficulty: "moderate" },
      { name: "Matrices", weight: 10, difficulty: "moderate" },
    ]
  }
];

export const difficultyComparison = [
  { year: "2019", mainsPhysics: 62, mainsChemistry: 58, mainsMaths: 65, advPhysics: 45, advChemistry: 50, advMaths: 42 },
  { year: "2020", mainsPhysics: 55, mainsChemistry: 62, mainsMaths: 58, advPhysics: 48, advChemistry: 45, advMaths: 40 },
  { year: "2021", mainsPhysics: 60, mainsChemistry: 65, mainsMaths: 70, advPhysics: 50, advChemistry: 52, advMaths: 45 },
  { year: "2022", mainsPhysics: 58, mainsChemistry: 60, mainsMaths: 62, advPhysics: 44, advChemistry: 48, advMaths: 38 },
  { year: "2023", mainsPhysics: 63, mainsChemistry: 57, mainsMaths: 68, advPhysics: 42, advChemistry: 46, advMaths: 35 },
  { year: "2024", mainsPhysics: 65, mainsChemistry: 60, mainsMaths: 72, advPhysics: 46, advChemistry: 50, advMaths: 40 },
];

export const marksVsPercentile = [
  { marks: 50, percentile: 75.2 },
  { marks: 70, percentile: 85.4 },
  { marks: 90, percentile: 90.8 },
  { marks: 100, percentile: 93.5 },
  { marks: 120, percentile: 96.1 },
  { marks: 140, percentile: 97.8 },
  { marks: 160, percentile: 98.7 },
  { marks: 180, percentile: 99.2 },
  { marks: 200, percentile: 99.5 },
  { marks: 220, percentile: 99.7 },
  { marks: 240, percentile: 99.85 },
  { marks: 270, percentile: 99.95 },
  { marks: 300, percentile: 100 },
];

export const questionTypeDistributionMain = [
  { type: "MCQ (Single Correct)", count: 20, marks: 80 },
  { type: "Numerical Value Type", count: 10, marks: 40 },
  { type: "Statement Based", count: 0, marks: 0 },
];

export const questionTypeDistributionAdv = [
  { type: "MCQ Single Correct", count: 6, marks: "6×3 = 18" },
  { type: "MCQ Multiple Correct", count: 8, marks: "8×4 = 32" },
  { type: "Integer Type", count: 6, marks: "6×4 = 24" },
  { type: "Paragraph Based", count: 4, marks: "4×3 = 12" },
  { type: "Matrix Match", count: 3, marks: "Variable" },
];

export const topIITCutoffs2024 = [
  { institute: "IIT Bombay", branch: "CSE", openingRank: 1, closingRank: 67 },
  { institute: "IIT Delhi", branch: "CSE", openingRank: 2, closingRank: 98 },
  { institute: "IIT Madras", branch: "CSE", openingRank: 5, closingRank: 160 },
  { institute: "IIT Kharagpur", branch: "CSE", openingRank: 28, closingRank: 322 },
  { institute: "IIT Kanpur", branch: "CSE", openingRank: 12, closingRank: 285 },
  { institute: "IIT Roorkee", branch: "CSE", openingRank: 65, closingRank: 450 },
  { institute: "IIT Hyderabad", branch: "CSE", openingRank: 245, closingRank: 780 },
  { institute: "IIT Guwahati", branch: "CSE", openingRank: 380, closingRank: 950 },
];

export const topNITCutoffs2024 = [
  { institute: "NIT Trichy", branch: "CSE", openingRank: 310, closingRank: 1850 },
  { institute: "NIT Warangal", branch: "CSE", openingRank: 520, closingRank: 2890 },
  { institute: "NIT Surathkal", branch: "CSE", openingRank: 680, closingRank: 3200 },
  { institute: "BITS Pilani", branch: "CSE", openingRank: 200, closingRank: 1200 },
  { institute: "NIT Calicut", branch: "CSE", openingRank: 850, closingRank: 4100 },
  { institute: "IIIT Hyderabad", branch: "CSE", openingRank: 90, closingRank: 420 },
  { institute: "NIT Rourkela", branch: "CSE", openingRank: 1200, closingRank: 5600 },
];

export const registrationTrend = [
  { year: "2018", mains: 1143827, advanced: 155158 },
  { year: "2019", mains: 906520, advanced: 161319 },
  { year: "2020", mains: 851752, advanced: 150838 },
  { year: "2021", mains: 1114932, advanced: 141699 },
  { year: "2022", mains: 872432, advanced: 160038 },
  { year: "2023", mains: 1141730, advanced: 189744 },
  { year: "2024", mains: 1380072, advanced: 250284 },
];

export const class11vs12weightage = [
  { exam: "JEE Mains", class11: 45, class12: 55 },
  { exam: "JEE Advanced", class11: 42, class12: 58 },
];

export const shiftDifficulty2024 = [
  { shift: "Jan Session 1 - Morning", physics: 65, chemistry: 60, maths: 70, overall: "Moderate" },
  { shift: "Jan Session 1 - Evening", physics: 68, chemistry: 58, maths: 75, overall: "Moderate-Hard" },
  { shift: "Jan Session 2 - Morning", physics: 62, chemistry: 65, maths: 68, overall: "Moderate" },
  { shift: "Jan Session 2 - Evening", physics: 70, chemistry: 62, maths: 72, overall: "Hard" },
  { shift: "Apr Session 1 - Morning", physics: 63, chemistry: 57, maths: 74, overall: "Moderate-Hard" },
  { shift: "Apr Session 1 - Evening", physics: 66, chemistry: 61, maths: 78, overall: "Hard" },
];

export const keyInsights = [
  {
    title: "Maths was the Toughest in 2024",
    description: "Mathematics maintained its position as the hardest subject in JEE Mains 2024, with lengthy calculations and tricky problems in Calculus and Coordinate Geometry.",
    type: "warning",
    exam: "Mains"
  },
  {
    title: "Chemistry was the Scoring Subject",
    description: "Inorganic Chemistry and Physical Chemistry in both Mains and Advanced were relatively straightforward, making Chemistry the best subject for score optimization.",
    type: "success",
    exam: "Both"
  },
  {
    title: "Record Registrations in 2024",
    description: "JEE Mains 2024 saw a record 13.8 lakh registrations — the highest ever, indicating growing competition for limited IIT/NIT seats.",
    type: "info",
    exam: "Mains"
  },
  {
    title: "Advanced Paper 1 vs Paper 2",
    description: "JEE Advanced 2024 Paper 1 was rated harder than Paper 2. Mathematics in Paper 1 particularly stumped candidates, while Paper 2 Physics was more direct.",
    type: "info",
    exam: "Advanced"
  },
  {
    title: "Organic Chemistry Dominates Advanced",
    description: "Organic Chemistry had ~38% weightage in JEE Advanced Chemistry. Reaction mechanisms and multi-step synthesis were heavily tested.",
    type: "warning",
    exam: "Advanced"
  },
  {
    title: "JEE Advanced Cutoffs Decreased",
    description: "The qualifying cutoff for JEE Advanced 2024 (127 marks for General category out of 360) was lower than previous years, reflecting increased difficulty.",
    type: "success",
    exam: "Advanced"
  },
];

export const topperScores = {
  mains: {
    score: 300,
    percentile: 100,
    name: "Multiple toppers",
    note: "Several candidates scored a perfect 300 in JEE Mains 2024"
  },
  advanced: {
    totalMarks: 360,
    paper1: 180,
    paper2: 180,
    topScore: 355,
    topScorePercent: 98.6
  }
};

export const stateWiseToppers = [
  { state: "Rajasthan", count: 8420, percentile99Plus: 1820 },
  { state: "Andhra Pradesh", count: 7230, percentile99Plus: 1540 },
  { state: "Maharashtra", count: 6890, percentile99Plus: 1320 },
  { state: "Delhi", count: 5940, percentile99Plus: 1280 },
  { state: "Uttar Pradesh", count: 5430, percentile99Plus: 980 },
  { state: "Telangana", count: 4870, percentile99Plus: 1150 },
  { state: "Tamil Nadu", count: 4120, percentile99Plus: 890 },
  { state: "Karnataka", count: 3980, percentile99Plus: 820 },
];
