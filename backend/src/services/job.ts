import { prisma } from "../lib/prisma";
import { CreateJob, UpdateJob } from "../types/job";
import { ForbiddenError, NotFoundError } from "../errors/http";

const jobSelect = {
  id: true,
  company: true,
  position: true,
  location: true,
  salary: true,
  jobUrl: true,
  status: true,
  appliedAt: true,
  notes: true,
  userId: true,
  createdAt: true,
  updatedAt: true,
} as const;

export const createJob = async (userId: string, job: CreateJob) => {
  return prisma.jobApplication.create({
    data: {
      company: job.company,
      position: job.position,
      location: job.location,
      salary: job.salary,
      jobUrl: job.jobUrl,
      status: job.status,
      notes: job.notes,
      userId,
    },
    select: jobSelect,
  });
};

export const getJobs = async (userId: string) => {
  return prisma.jobApplication.findMany({
    where: { userId },
    select: jobSelect,
    orderBy: { createdAt: "desc" },
  });
};

export const getJobById = async (userId: string, jobId: string) => {
  const job = await prisma.jobApplication.findUnique({
    where: { id: jobId },
    select: {
      ...jobSelect,
      interviews: {
        select: {
          id: true,
          scheduledAt: true,
          interviewType: true,
          meetingLink: true,
          notes: true,
          status: true,
          createdAt: true,
        },
        orderBy: { scheduledAt: "asc" },
      },
    },
  });

  if (!job) {
    throw new NotFoundError("Job application not found");
  }

  if (job.userId !== userId) {
    throw new ForbiddenError("You do not own this job application");
  }

  return job;
};

export const updateJob = async (
  userId: string,
  jobId: string,
  data: UpdateJob,
) => {
  await getJobById(userId, jobId);

  return prisma.jobApplication.update({
    where: { id: jobId },
    data,
    select: jobSelect,
  });
};

export const deleteJob = async (userId: string, jobId: string) => {
  await getJobById(userId, jobId);

  await prisma.jobApplication.delete({
    where: { id: jobId },
  });

  return { message: "Job application deleted" };
};
