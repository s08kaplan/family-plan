import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import {
  createGamesSchema,
  updateGamesSchema,
  getGameByIdSchema,
  type CreateGameRequest,
  type UpdateGameRequest,
  type GetGameByIdRequest,
} from "../validation/game.js";
import type { ApiResponse } from "../types/api-response.js";
import type { Game } from "../types/types.js";
import * as gameController from "../controller/game.js";

const gameRouter = new Hono();

gameRouter.post("/", zValidator("json", createGamesSchema), async (c) => {
  try {
    const data = c.req.valid("json") as CreateGameRequest;
    const result = await gameController.createGame(data);
    return c.json(result as ApiResponse<Game>, result.success ? 201 : 400);
  } catch (error) {
    return c.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      } as ApiResponse<null>,
      500
    );
  }
});

gameRouter.get("/", async (c) => {
  try {
    const result = await gameController.getAllGames();
    return c.json(result as ApiResponse<Game[]>);
  } catch (error) {
    return c.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      } as ApiResponse<null>,
      500
    );
  }
});

gameRouter.get(
  "/:gameId",
  zValidator("param", getGameByIdSchema),
  async (c) => {
    try {
      const { gameId } = c.req.valid("param") as GetGameByIdRequest;
      const result = await gameController.getGameById(gameId);
      return c.json(result as ApiResponse<Game>, result.success ? 200 : 404);
    } catch (error) {
      return c.json(
        {
          success: false,
          error: error instanceof Error ? error.message : "Unknown error",
        } as ApiResponse<null>,
        500
      );
    }
  }
);

gameRouter.put(
  "/:gameId",
  zValidator("param", getGameByIdSchema),
  zValidator("json", updateGamesSchema),
  async (c) => {
    try {
      const { gameId } = c.req.valid("param") as GetGameByIdRequest;
      const data = c.req.valid("json") as UpdateGameRequest;
      const result = await gameController.updateGameById(gameId, data);
      return c.json(result as ApiResponse<Game>, result.success ? 200 : 404);
    } catch (error) {
      return c.json(
        {
          success: false,
          error: error instanceof Error ? error.message : "Unknown error",
        } as ApiResponse<null>,
        500
      );
    }
  }
);

gameRouter.delete(
  "/:gameId",
  zValidator("param", getGameByIdSchema),
  async (c) => {
    try {
      const { gameId } = c.req.valid("param") as GetGameByIdRequest;
      const result = await gameController.deleteGameById(gameId);
      return c.json(result as ApiResponse<null>, result.success ? 200 : 404);
    } catch (error) {
      return c.json(
        {
          success: false,
          error: error instanceof Error ? error.message : "Unknown error",
        } as ApiResponse<null>,
        500
      );
    }
  }
);

export default gameRouter;
