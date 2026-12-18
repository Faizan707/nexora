export const swaggerSpec = {
  openapi: "3.0.3",
  info: {
    title: "Nexora API",
    version: "1.0.0",
    description: "Nexora backend API documentation",
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Local development",
    },
  ],
  paths: {
    "/health": {
      get: {
        tags: ["Health"],
        summary: "Health check",
        responses: {
          "200": {
            description: "Server is healthy",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    status: { type: "string", example: "ok" },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/users": {
      post: {
        tags: ["Users"],
        summary: "Create a new user",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["name", "email", "password"],
                properties: {
                  name: { type: "string", example: "Ali Khan" },
                  email: {
                    type: "string",
                    format: "email",
                    example: "ali@example.com",
                  },
                  password: {
                    type: "string",
                    format: "password",
                    example: "secret123",
                  },
                },
              },
            },
          },
        },
        responses: {
          "201": {
            description: "User created",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    id: { type: "string", format: "uuid" },
                    name: { type: "string" },
                    email: { type: "string" },
                    createdAt: { type: "string", format: "date-time" },
                  },
                },
              },
            },
          },
          "400": {
            description: "Validation error or user already exists",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    message: { type: "string" },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/users/login": {
      post: {
        tags: ["Users"],
        summary: "Login user and get JWT token",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email", "password"],
                properties: {
                  email: {
                    type: "string",
                    format: "email",
                    example: "ali@example.com",
                  },
                  password: {
                    type: "string",
                    format: "password",
                    example: "secret123",
                  },
                },
              },
            },
          },
        },
        responses: {
          "200": {
            description: "Login successful",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    token: { type: "string" },
                    user: {
                      type: "object",
                      properties: {
                        id: { type: "string", format: "uuid" },
                        name: { type: "string" },
                        email: { type: "string" },
                        createdAt: { type: "string", format: "date-time" },
                      },
                    },
                  },
                },
              },
            },
          },
          "400": {
            description: "Missing email or password",
          },
          "401": {
            description: "Invalid credentials",
          },
        },
      },
    },
    "/jobs": {
      get: {
        tags: ["Jobs"],
        summary: "List my job applications",
        security: [{ bearerAuth: [] }],
        responses: { "200": { description: "OK" }, "401": { description: "Unauthorized" } },
      },
      post: {
        tags: ["Jobs"],
        summary: "Create a job application",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["company", "position"],
                properties: {
                  company: { type: "string", example: "Google" },
                  position: { type: "string", example: "Backend Engineer" },
                  location: { type: "string", example: "Remote" },
                  salary: { type: "string", example: "150k" },
                  jobUrl: { type: "string" },
                  status: {
                    type: "string",
                    enum: ["APPLIED", "SCREENING", "INTERVIEW", "OFFER", "REJECTED", "WITHDRAWN"],
                  },
                  notes: { type: "string" },
                },
              },
            },
          },
        },
        responses: { "201": { description: "Created" }, "401": { description: "Unauthorized" } },
      },
    },
    "/jobs/{id}": {
      get: {
        tags: ["Jobs"],
        summary: "Get job by id (with interviews)",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: {
          "200": { description: "OK" },
          "403": { description: "Forbidden" },
          "404": { description: "Not found" },
        },
      },
      patch: {
        tags: ["Jobs"],
        summary: "Update job application",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        requestBody: {
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  company: { type: "string" },
                  position: { type: "string" },
                  location: { type: "string", nullable: true },
                  salary: { type: "string", nullable: true },
                  jobUrl: { type: "string", nullable: true },
                  status: {
                    type: "string",
                    enum: ["APPLIED", "SCREENING", "INTERVIEW", "OFFER", "REJECTED", "WITHDRAWN"],
                  },
                  notes: { type: "string", nullable: true },
                },
              },
            },
          },
        },
        responses: { "200": { description: "Updated" }, "404": { description: "Not found" } },
      },
      delete: {
        tags: ["Jobs"],
        summary: "Delete job application",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { "200": { description: "Deleted" }, "404": { description: "Not found" } },
      },
    },
    "/jobs/{jobId}/interviews": {
      get: {
        tags: ["Interviews"],
        summary: "List interviews for a job",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "jobId", in: "path", required: true, schema: { type: "string" } }],
        responses: { "200": { description: "OK" }, "404": { description: "Not found" } },
      },
      post: {
        tags: ["Interviews"],
        summary: "Create interview for a job",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "jobId", in: "path", required: true, schema: { type: "string" } }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["scheduledAt"],
                properties: {
                  scheduledAt: { type: "string", format: "date-time" },
                  interviewType: { type: "string", example: "Technical" },
                  meetingLink: { type: "string" },
                  notes: { type: "string" },
                  status: {
                    type: "string",
                    enum: ["SCHEDULED", "COMPLETED", "CANCELLED"],
                  },
                },
              },
            },
          },
        },
        responses: { "201": { description: "Created" }, "404": { description: "Not found" } },
      },
    },
    "/interviews/{id}": {
      get: {
        tags: ["Interviews"],
        summary: "Get interview by id",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { "200": { description: "OK" }, "404": { description: "Not found" } },
      },
      patch: {
        tags: ["Interviews"],
        summary: "Update interview",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        requestBody: {
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  scheduledAt: { type: "string", format: "date-time" },
                  interviewType: { type: "string", nullable: true },
                  meetingLink: { type: "string", nullable: true },
                  notes: { type: "string", nullable: true },
                  status: {
                    type: "string",
                    enum: ["SCHEDULED", "COMPLETED", "CANCELLED"],
                  },
                },
              },
            },
          },
        },
        responses: { "200": { description: "Updated" }, "404": { description: "Not found" } },
      },
      delete: {
        tags: ["Interviews"],
        summary: "Delete interview",
        security: [{ bearerAuth: [] }],
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { "200": { description: "Deleted" }, "404": { description: "Not found" } },
      },
    },
  },
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
  },
};
