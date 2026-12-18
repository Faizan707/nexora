import type { InterviewStatus } from "../generated/prisma/client";

export interface CreateInterview {
  scheduledAt: string | Date;
  interviewType?: string;
  meetingLink?: string;
  notes?: string;
  status?: InterviewStatus;
}

export interface UpdateInterview {
  scheduledAt?: string | Date;
  interviewType?: string | null;
  meetingLink?: string | null;
  notes?: string | null;
  status?: InterviewStatus;
}
