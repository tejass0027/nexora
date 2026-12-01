import { branches, internshipAreas } from "@/lib/audiences";

/** Shared option lists for the registration, enquiry and contact forms. */

export const courseOptions = ["B.E. / B.Tech", "Diploma", "M.E. / M.Tech", "Other"] as const;

export const branchOptions = [...branches, "Other"] as const;

export const yearOptions = ["1st year", "2nd year", "3rd year", "4th year", "Recently graduated"] as const;

export const areaOptions = internshipAreas.map((a) => ({ value: a.slug, label: a.title }));
export const areaSlugs = internshipAreas.map((a) => a.slug) as [string, ...string[]];

export const modeOptions = ["On-site", "Hybrid", "Remote", "Flexible"] as const;

export const durationOptions = ["4 weeks", "6–8 weeks", "3 months", "6 months", "Flexible"] as const;

export const industryTypeOptions = ["Manufacturing", "Technology", "Other"] as const;

export const companySizeOptions = ["1–50", "51–200", "201–1,000", "1,000+"] as const;

export const internCountOptions = ["1–2", "3–5", "6–10", "10+"] as const;

export const enquiryBranchOptions = [...branches, "Diploma (any)"] as const;

export const contactRoleOptions = ["Student", "College / Institution", "Industry", "Other"] as const;
