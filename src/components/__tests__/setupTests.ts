import { beforeAll, afterEach, afterAll } from "vitest";
import { rest } from "msw";
import { api } from "@/Constants.vue";
import { setupServer } from "msw/node";
import "whatwg-fetch";
import {
  hutangGetResponse,
  rekeningGetResponse,
  catatanGetResponse,
  hutangPostResponse,
  catatanPostResponse,
  rekeningPostResponse,
  hutangPatchResponse,
  catatanPatchResponse,
  rekeningPatchResponse,
  hutangDeleteResponse,
  catatanDeleteResponse,
  rekeningDeleteResponse,
} from "@/components/__tests__/mockApi";

export const restHandlers = [
  rest.get(`${api}/accounts`, (req, res, ctx) => {
    const error = req.url.searchParams.get("error");

    if (error === "true") {
      return res(
        ctx.status(400),
        ctx.json({
          errorMessage: "Network error",
        })
      );
    }

    return res(ctx.status(200), ctx.json(rekeningGetResponse));
  }),
  rest.get(`${api}/transactions`, (req, res, ctx) => {
    const error = req.url.searchParams.get("error");

    if (error === "true") {
      return res(
        ctx.status(400),
        ctx.json({
          errorMessage: "Network error",
        })
      );
    }

    return res(ctx.status(200), ctx.json(catatanGetResponse));
  }),
  rest.get(`${api}/debts`, (req, res, ctx) => {
    const error = req.url.searchParams.get("error");

    if (error === "true") {
      return res(
        ctx.status(400),
        ctx.json({
          errorMessage: "Network error",
        })
      );
    }
    return res(ctx.status(200), ctx.json(hutangGetResponse));
  }),
  rest.post(`${api}/accounts`, (req, res, ctx) => {
    const error = req.url.searchParams.get("error");

    if (error === "true") {
      return res(
        ctx.status(400),
        ctx.json({
          errorMessage: "Network error",
        })
      );
    }
    return res(ctx.status(200), ctx.json(rekeningPostResponse));
  }),
  rest.post(`${api}/transactions`, (req, res, ctx) => {
    const error = req.url.searchParams.get("error");

    if (error === "true") {
      return res(
        ctx.status(400),
        ctx.json({
          errorMessage: "Network error",
        })
      );
    }
    return res(ctx.status(200), ctx.json(catatanPostResponse));
  }),
  rest.post(`${api}/debts`, (req, res, ctx) => {
    const error = req.url.searchParams.get("error");

    if (error === "true") {
      return res(
        ctx.status(400),
        ctx.json({
          errorMessage: "Network error",
        })
      );
    }
    return res(ctx.status(200), ctx.json(hutangPostResponse));
  }),
  rest.patch(`${api}/accounts/644a25e6b120ef10abab3e8e`, (req, res, ctx) => {
    const error = req.url.searchParams.get("error");

    if (error === "true") {
      return res(
        ctx.status(400),
        ctx.json({
          errorMessage: "Network error",
        })
      );
    }
    return res(ctx.status(200), ctx.json(rekeningPatchResponse));
  }),
  rest.patch(
    `${api}/transactions/644a25e6b120ef10abab3e8e`,
    (req, res, ctx) => {
      const error = req.url.searchParams.get("error");

      if (error === "true") {
        return res(
          ctx.status(400),
          ctx.json({
            errorMessage: "Network error",
          })
        );
      }
      return res(ctx.status(200), ctx.json(catatanPatchResponse));
    }
  ),
  rest.patch(`${api}/debts/644a25e6b120ef10abab3e8e`, (req, res, ctx) => {
    const error = req.url.searchParams.get("error");

    if (error === "true") {
      return res(
        ctx.status(400),
        ctx.json({
          errorMessage: "Network error",
        })
      );
    }
    return res(ctx.status(200), ctx.json(hutangPatchResponse));
  }),
  rest.delete(`${api}/accounts/644a25e6b120ef10abab3e8e`, (req, res, ctx) => {
    const error = req.url.searchParams.get("error");

    if (error === "true") {
      return res(
        ctx.status(400),
        ctx.json({
          errorMessage: "Network error",
        })
      );
    }
    return res(ctx.status(200), ctx.json(rekeningDeleteResponse));
  }),
  rest.delete(
    `${api}/transactions/644a25e6b120ef10abab3e8e`,
    (req, res, ctx) => {
      const error = req.url.searchParams.get("error");

      if (error === "true") {
        return res(
          ctx.status(400),
          ctx.json({
            errorMessage: "Network error",
          })
        );
      }
      return res(ctx.status(200), ctx.json(catatanDeleteResponse));
    }
  ),
  rest.delete(`${api}/debts/644a25e6b120ef10abab3e8e`, (req, res, ctx) => {
    const error = req.url.searchParams.get("error");

    if (error === "true") {
      return res(
        ctx.status(400),
        ctx.json({
          errorMessage: "Network error",
        })
      );
    }
    return res(ctx.status(200), ctx.json(hutangDeleteResponse));
  }),
];

const server = setupServer(...restHandlers);

// start server before all test
beforeAll(() => server.listen());

// Close server after all test
afterAll(() => server.close());

// Reset handlers after each test
afterEach(() => server.resetHandlers());
