type ResearchEntry = {
  id: string;
  title: string;
  institution?: string;
  submittedOn?: string;
  links?: Partial<Record<"html" | "pdf" | "code", string>>;
};

export const mnli = {
  id: "mnli",
  submittedOn: "2025-05-03",
  title: "Specialized Natural Language Inference for Medical Annotations",
  institution: "City University of London",
  links: {
    html: "/research/mnli",
    pdf: "https://github.com/zian-feng/mnli/blob/main/paper.pdf",
    code: "https://github.com/zian-feng/mnli",
  },
};

export const ibd = {
  id: "ibd",
  submittedOn: "2023-04-22",
  title: "Supervised Machine Learning: Algorithms for IBD Classification based on Gene Expression Profiling",
  institution: "York University",
  links: {
    html: "/research/ibd",
    pdf: "https://github.com/zian-feng/IBD/blob/main/Algorithms%20for%20IBD%20Classification%20based%20on%20Gene%20Expression.pdf",
    code: "https://github.com/zian-feng/IBD",
  },
};

export const heartFailure = {
  id: "heart-failure",
  submittedOn: "2023-04-14",
  title: "Heart Failure Survival Analysis",
  institution: "York University",
  links: {
    html: "/research/heart-failure",
    pdf: "https://github.com/zian-feng/4130K/blob/main/Heart%20Failure%20Hazard%20Model%20%5BFinal%20Project%5D.pdf",
    code: "https://github.com/zian-feng/4130K",
  },
};

export const mcm2021 = {
  id: "mcm2021",
  submittedOn: "2021-02-09",
  title: "Application and Advancement of Decentralized Coverage Path Planning Technique to Optimize Drone Utilization in Fighting Wildfires",
  institution: "2021 MCM/ICM",
  links: {
    html: "/research/mcm2021",
    pdf: "https://github.com/zian-feng/MCM2021/blob/main/MCM_Competition_2021.pdf",
  },
};

export const ctg = {
  id: "ctg",
  submittedOn: "2025-04-25",
  title: "Fetal Health Classification with Artificial Neural Networks and Support Vector Machines",
  institution: "City, University of London",
  links: {
    html: "/research/ctg",
    pdf: "https://github.com/zian-feng/ctg/blob/main/paper.pdf",
    code: "https://github.com/zian-feng/ctg",
  },
};

// Keep groups newest first. Only include details cleared for publication.
export const research: { year: number | null; entries: ResearchEntry[] }[] = [
  { year: 2025, entries: [mnli, ctg] },
  { year: 2023, entries: [ibd, heartFailure] },
  { year: 2021, entries: [mcm2021] },
];
