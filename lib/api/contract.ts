import { Elysia, t } from "elysia";

/**
 * Eden route contract mirrored from the API controllers.
 * Update when backend routes or schemas change.
 */
export const apiV1Contract = new Elysia({ normalize: "typebox" })
  .post(
    "/auth/register",
    () => ({ userId: "00000000-0000-0000-0000-000000000000" }),
    {
      body: t.Object({
        email: t.String({ format: "email" }),
        password: t.String({ minLength: 8 }),
        username: t.String({ minLength: 3 }),
      }),
      response: {
        201: t.Object({
          userId: t.String({ format: "uuid" }),
        }),
      },
    },
  )
  .post(
    "/auth/login",
    () => ({
      userId: "00000000-0000-0000-0000-000000000000",
      accessToken: "",
      tokenType: "Bearer" as const,
    }),
    {
      body: t.Object({
        identifier: t.String(),
        password: t.String({ minLength: 8 }),
      }),
      response: {
        200: t.Object({
          userId: t.String({ format: "uuid" }),
          accessToken: t.String(),
          tokenType: t.Literal("Bearer"),
        }),
      },
    },
  )
  .get(
    "/users/me",
    () => ({
      id: "00000000-0000-0000-0000-000000000000",
      username: "",
      email: "",
      createdAt: new Date(),
      updatedAt: new Date(),
    }),
    {
      response: {
        200: t.Object({
          id: t.String({ format: "uuid" }),
          username: t.String(),
          email: t.String(),
          createdAt: t.Date(),
          updatedAt: t.Date(),
        }),
      },
    },
  )
  .post(
    "/projects",
    ({ body }) => ({
      id: "00000000-0000-0000-0000-000000000000",
      name: body.name,
      color: body.color ?? "#ffffff",
      createdAt: new Date(),
      updatedAt: new Date(),
    }),
    {
      body: t.Object({
        name: t.String({ minLength: 1, maxLength: 25 }),
        color: t.Optional(
          t.String({ pattern: "^#[0-9a-fA-F]{6}$" }),
        ),
      }),
      response: {
        201: t.Object({
          id: t.String({ format: "uuid" }),
          name: t.String(),
          color: t.String(),
          createdAt: t.Date(),
          updatedAt: t.Date(),
        }),
      },
    },
  )
  .get(
    "/projects",
    () => ({
      data: [],
      page: {
        limit: 20,
        offset: 0,
        count: 0,
        totalCount: 0,
        hasNextPage: false,
        hasPrevPage: false,
      },
    }),
    {
      query: t.Object({
        limit: t.Optional(t.Numeric({ minimum: 1, maximum: 100 })),
        offset: t.Optional(t.Numeric({ minimum: 0 })),
        orderBy: t.Optional(t.Union([t.Literal("asc"), t.Literal("desc")])),
        orderByField: t.Optional(
          t.Union([
            t.Literal("createdAt"),
            t.Literal("updatedAt"),
            t.Literal("name"),
          ]),
        ),
        search: t.Optional(t.String()),
      }),
      response: {
        200: t.Object({
          data: t.Array(
            t.Object({
              id: t.String({ format: "uuid" }),
              name: t.String(),
              color: t.String(),
              createdAt: t.Date(),
              updatedAt: t.Date(),
            }),
          ),
          page: t.Object({
            limit: t.Number(),
            offset: t.Number(),
            count: t.Number(),
            totalCount: t.Number(),
            hasNextPage: t.Boolean(),
            hasPrevPage: t.Boolean(),
          }),
        }),
      },
    },
  )
  .get(
    "/projects/:id",
    ({ params }) => ({
      id: params.id,
      name: "",
      color: "#ffffff",
      createdAt: new Date(),
      updatedAt: new Date(),
    }),
    {
      params: t.Object({
        id: t.String({ format: "uuid" }),
      }),
      response: {
        200: t.Object({
          id: t.String({ format: "uuid" }),
          name: t.String(),
          color: t.String(),
          createdAt: t.Date(),
          updatedAt: t.Date(),
        }),
      },
    },
  )
  .patch(
    "/projects/:id",
    ({ params, body }) => ({
      id: params.id,
      name: body.name ?? "",
      color: body.color ?? "#ffffff",
      createdAt: new Date(),
      updatedAt: new Date(),
    }),
    {
      params: t.Object({
        id: t.String({ format: "uuid" }),
      }),
      body: t.Object(
        {
          name: t.Optional(t.String({ minLength: 1, maxLength: 25 })),
          color: t.Optional(t.String({ pattern: "^#[0-9a-fA-F]{6}$" })),
        },
        { minProperties: 1 },
      ),
      response: {
        200: t.Object({
          id: t.String({ format: "uuid" }),
          name: t.String(),
          color: t.String(),
          createdAt: t.Date(),
          updatedAt: t.Date(),
        }),
      },
    },
  )
  .delete(
    "/projects/:id",
    ({ params }) => ({ id: params.id }),
    {
      params: t.Object({
        id: t.String({ format: "uuid" }),
      }),
      response: {
        200: t.Object({
          id: t.String({ format: "uuid" }),
        }),
      },
    },
  )
  .group("/projects/:id/endpoints", (app) =>
    app
      .post(
        "/",
        ({ body, params }) => ({
          id: "00000000-0000-0000-0000-000000000000",
          projectId: params.id,
          name: body.name,
          description: body.description,
          url: body.url,
          secretPrefix: body.secret.slice(0, 4),
          isActive: body.isActive ?? true,
          createdAt: new Date(),
          updatedAt: new Date(),
        }),
        {
          params: t.Object({
            id: t.String({ format: "uuid" }),
          }),
          body: t.Object({
            name: t.String({ minLength: 1, maxLength: 75 }),
            description: t.Optional(t.String({ maxLength: 500 })),
            url: t.String({ format: "uri", minLength: 1 }),
            secret: t.String({ minLength: 1, maxLength: 255 }),
            isActive: t.Optional(t.Boolean()),
          }),
          response: {
            201: t.Object({
              id: t.String({ format: "uuid" }),
              projectId: t.String({ format: "uuid" }),
              name: t.String(),
              description: t.Optional(t.String()),
              url: t.String(),
              secretPrefix: t.String(),
              isActive: t.Boolean(),
              createdAt: t.Date(),
              updatedAt: t.Date(),
            }),
          },
        },
      )
      .get(
        "/",
        () => ({
          data: [],
          page: {
            limit: 20,
            offset: 0,
            count: 0,
            totalCount: 0,
            hasNextPage: false,
            hasPrevPage: false,
          },
        }),
        {
          query: t.Object({
            limit: t.Optional(t.Numeric({ minimum: 1, maximum: 100 })),
            offset: t.Optional(t.Numeric({ minimum: 0 })),
            orderBy: t.Optional(t.Union([t.Literal("asc"), t.Literal("desc")])),
            orderByField: t.Optional(
              t.Union([
                t.Literal("createdAt"),
                t.Literal("updatedAt"),
                t.Literal("name"),
              ]),
            ),
            search: t.Optional(t.String()),
            isActive: t.Optional(t.Boolean()),
          }),
          response: {
            200: t.Object({
              data: t.Array(
                t.Object({
                  id: t.String({ format: "uuid" }),
                  projectId: t.String({ format: "uuid" }),
                  name: t.String(),
                  description: t.Optional(t.String()),
                  url: t.String(),
                  secretPrefix: t.String(),
                  isActive: t.Boolean(),
                  createdAt: t.Date(),
                  updatedAt: t.Date(),
                }),
              ),
              page: t.Object({
                limit: t.Number(),
                offset: t.Number(),
                count: t.Number(),
                totalCount: t.Number(),
                hasNextPage: t.Boolean(),
                hasPrevPage: t.Boolean(),
              }),
            }),
          },
        },
      )
      .get(
        "/:endpointId",
        ({ params }) => ({
          id: params.endpointId,
          projectId: params.id,
          name: "",
          url: "",
          secretPrefix: "",
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        }),
        {
          params: t.Object({
            id: t.String({ format: "uuid" }),
            endpointId: t.String({ format: "uuid" }),
          }),
          response: {
            200: t.Object({
              id: t.String({ format: "uuid" }),
              projectId: t.String({ format: "uuid" }),
              name: t.String(),
              description: t.Optional(t.String()),
              url: t.String(),
              secretPrefix: t.String(),
              isActive: t.Boolean(),
              createdAt: t.Date(),
              updatedAt: t.Date(),
            }),
          },
        },
      )
      .get(
        "/:endpointId/logs",
        () => ({
          data: [],
          page: {
            limit: 20,
            offset: 0,
            count: 0,
            totalCount: 0,
            hasNextPage: false,
            hasPrevPage: false,
          },
        }),
        {
          params: t.Object({
            id: t.String({ format: "uuid" }),
            endpointId: t.String({ format: "uuid" }),
          }),
          query: t.Object({
            limit: t.Optional(t.Numeric({ minimum: 1, maximum: 100 })),
            offset: t.Optional(t.Numeric({ minimum: 0 })),
            orderBy: t.Optional(t.Union([t.Literal("asc"), t.Literal("desc")])),
            orderByField: t.Optional(
              t.Union([
                t.Literal("createdAt"),
                t.Literal("updatedAt"),
                t.Literal("latencyMs"),
                t.Literal("responseStatus"),
                t.Literal("status"),
              ]),
            ),
            provider: t.Optional(t.String()),
            responseStatus: t.Optional(t.Numeric()),
            status: t.Optional(
              t.Union([
                t.Literal("SUCCESS"),
                t.Literal("FAILED"),
                t.Literal("RETRYING"),
              ]),
            ),
          }),
          response: {
            200: t.Object({
              data: t.Array(
                t.Object({
                  id: t.String({ format: "uuid" }),
                  endpointId: t.String({ format: "uuid" }),
                  projectId: t.String({ format: "uuid" }),
                  provider: t.String(),
                  providerEventId: t.Optional(t.String()),
                  requestHeaders: t.Record(t.String(), t.Unknown()),
                  requestPayload: t.Record(t.String(), t.Unknown()),
                  responseStatus: t.Optional(t.Number()),
                  responseHeaders: t.Optional(t.Record(t.String(), t.Unknown())),
                  responseBody: t.Optional(t.String()),
                  status: t.Union([
                    t.Literal("SUCCESS"),
                    t.Literal("FAILED"),
                    t.Literal("RETRYING"),
                  ]),
                  errorMessage: t.Optional(t.String()),
                  latencyMs: t.Optional(t.Number()),
                  createdAt: t.Date(),
                  updatedAt: t.Date(),
                }),
              ),
              page: t.Object({
                limit: t.Number(),
                offset: t.Number(),
                count: t.Number(),
                totalCount: t.Number(),
                hasNextPage: t.Boolean(),
                hasPrevPage: t.Boolean(),
              }),
            }),
          },
        },
      ),
  )
  .get("/", () => "Hello Elysia");

export type ApiV1 = typeof apiV1Contract;
