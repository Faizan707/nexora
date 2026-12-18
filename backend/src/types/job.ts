import type { ApplicationStatus } from "../generated/prisma/client";

export interface CreateJob {
  company: string;
  position: string;
  location?: string;
  salary?: string;
  jobUrl?: string;
  status?: ApplicationStatus;
  notes?: string;
}

export interface UpdateJob {
  company?: string;
  position?: string;
  location?: string | null;
  salary?: string | null;
  jobUrl?: string | null;
  status?: ApplicationStatus;
  notes?: string | null;
}
