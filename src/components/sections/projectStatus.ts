import type { ProjectStatus } from "../../types/types-portfolio";

export const projectStatusLabels: Record<ProjectStatus, string> = {
  production: "In production",
  finished: "Finished",
  "in-progress": "In progress",
};
