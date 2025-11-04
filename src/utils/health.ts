// Date and Pregnancy Utilities
export const calculateGestationalAge = (lmpDate: string): number => {
  const lmp = new Date(lmpDate);
  const today = new Date();
  const diffTime = Math.abs(today.getTime() - lmp.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return Math.floor(diffDays / 7); // weeks
};

export const calculateExpectedDueDate = (lmpDate: string): string => {
  const lmp = new Date(lmpDate);
  const dueDate = new Date(lmp.getTime() + 280 * 24 * 60 * 60 * 1000); // 40 weeks
  return dueDate.toISOString().split("T")[0];
};

export const getPregnancyTrimester = (
  lmpDate: string
): "first" | "second" | "third" => {
  const weeks = calculateGestationalAge(lmpDate);
  if (weeks < 13) return "first";
  if (weeks < 28) return "second";
  return "third";
};

export const calculateNextCheckupDate = (
  lastVisitDate: string,
  pregnancyWeeks: number
): string => {
  const lastVisit = new Date(lastVisitDate);
  let daysUntilNextVisit = 28; // default 4 weeks

  if (pregnancyWeeks < 28) {
    daysUntilNextVisit = 28; // Monthly in first two trimesters
  } else if (pregnancyWeeks < 34) {
    daysUntilNextVisit = 14; // Bi-weekly in third trimester
  } else {
    daysUntilNextVisit = 7; // Weekly in last month
  }

  const nextCheckup = new Date(
    lastVisit.getTime() + daysUntilNextVisit * 24 * 60 * 60 * 1000
  );
  return nextCheckup.toISOString().split("T")[0];
};

// Risk Assessment
export const assessPregnancyRisks = (
  bp?: { systolic: number; diastolic: number },
  hemoglobin?: number,
  _weight?: number,
  symptoms?: string[]
): { alerts: string[]; riskLevel: "low" | "moderate" | "high" } => {
  const alerts: string[] = [];

  // Blood Pressure Checks
  if (bp) {
    if (bp.systolic >= 140 || bp.diastolic >= 90) {
      alerts.push("High Blood Pressure - Consult doctor immediately");
    } else if (bp.systolic < 90 || bp.diastolic < 60) {
      alerts.push("Low Blood Pressure - Monitor closely");
    }
  }

  // Hemoglobin Checks
  if (hemoglobin !== undefined) {
    if (hemoglobin < 7) {
      alerts.push("Severe Anemia - Urgent medical attention needed");
    } else if (hemoglobin < 10) {
      alerts.push("Low Hemoglobin - Take iron supplements");
    }
  }

  // Symptom Checks
  if (symptoms) {
    const severeSymptoms = [
      "bleeding",
      "severe headache",
      "chest pain",
      "difficulty breathing",
    ];
    const hasSeveereSymptom = symptoms.some((s) =>
      severeSymptoms.includes(s.toLowerCase())
    );
    if (hasSeveereSymptom) {
      alerts.push("Severe symptoms detected - Seek immediate medical help");
    }
  }

  // Determine risk level
  let riskLevel: "low" | "moderate" | "high" = "low";
  if (alerts.length >= 2) {
    riskLevel = "high";
  } else if (alerts.length === 1) {
    riskLevel = "moderate";
  }

  return { alerts, riskLevel };
};

// Vaccination Schedule
export const generateVaccinationSchedule = (birthDate: string) => {
  const birth = new Date(birthDate);

  return [
    { name: "BCG", dueDate: birthDate, ageInDays: 0 },
    { name: "Hepatitis B", dueDate: birthDate, ageInDays: 0 },
    { name: "OPV Dose 0", dueDate: birthDate, ageInDays: 0 },
    {
      name: "OPV Dose 1",
      dueDate: addDays(birth, 42).toISOString().split("T")[0],
      ageInDays: 42,
    },
    {
      name: "DPT Dose 1",
      dueDate: addDays(birth, 42).toISOString().split("T")[0],
      ageInDays: 42,
    },
    {
      name: "Hepatitis B Dose 1",
      dueDate: addDays(birth, 42).toISOString().split("T")[0],
      ageInDays: 42,
    },
    {
      name: "Rotavirus Dose 1",
      dueDate: addDays(birth, 42).toISOString().split("T")[0],
      ageInDays: 42,
    },
    {
      name: "OPV Dose 2",
      dueDate: addDays(birth, 84).toISOString().split("T")[0],
      ageInDays: 84,
    },
    {
      name: "DPT Dose 2",
      dueDate: addDays(birth, 84).toISOString().split("T")[0],
      ageInDays: 84,
    },
    {
      name: "Hepatitis B Dose 2",
      dueDate: addDays(birth, 84).toISOString().split("T")[0],
      ageInDays: 84,
    },
    {
      name: "Rotavirus Dose 2",
      dueDate: addDays(birth, 84).toISOString().split("T")[0],
      ageInDays: 84,
    },
    {
      name: "OPV Dose 3",
      dueDate: addDays(birth, 126).toISOString().split("T")[0],
      ageInDays: 126,
    },
    {
      name: "DPT Dose 3",
      dueDate: addDays(birth, 126).toISOString().split("T")[0],
      ageInDays: 126,
    },
    {
      name: "Measles/Rubella",
      dueDate: addDays(birth, 270).toISOString().split("T")[0],
      ageInDays: 270,
    },
  ];
};

const addDays = (date: Date, days: number): Date => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

export const getVaccinationStatus = (
  dueDate: string
): "due" | "overdue" | "upcoming" => {
  const due = new Date(dueDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  due.setHours(0, 0, 0, 0);

  if (due < today) {
    return "overdue";
  } else if (
    due.getTime() === today.getTime() ||
    (due > today &&
      (due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24) <= 7)
  ) {
    return "due";
  }
  return "upcoming";
};

// Format utilities
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export const formatDateWithDay = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-IN", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export const daysUntilDate = (dateString: string): number => {
  const target = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  target.setHours(0, 0, 0, 0);

  const diffTime = target.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

export const isOverdue = (dateString: string): boolean => {
  return daysUntilDate(dateString) < 0;
};
