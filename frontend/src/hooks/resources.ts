import { createResourceHooks } from "./use-crud-resource";
import type {
  BookItem,
  CreateBookInput,
  CreateExerciseInput,
  CreateGameInput,
  CreateHealthInput,
  CreatePersonalImprovementInput,
  CreateShoppingInput,
  DailyExercise,
  DailyShoppingItem,
  GameItem,
  HealthRecord,
  PersonalImprovement,
} from "~/types/domain";

export const kidsBooksHooks = createResourceHooks<BookItem, CreateBookInput>(
  "books-for-kids",
  "/books-for-kids"
);

export const parentsBooksHooks = createResourceHooks<BookItem, CreateBookInput>(
  "books-for-parents",
  "/books-for-parents"
);

export const exercisesHooks = createResourceHooks<DailyExercise, CreateExerciseInput>(
  "daily-exercises",
  "/daily-exercises"
);

export const shoppingHooks = createResourceHooks<DailyShoppingItem, CreateShoppingInput>(
  "daily-shopping",
  "/daily-shopping"
);

export const gamesHooks = createResourceHooks<GameItem, CreateGameInput>(
  "games",
  "/games"
);

export const kidsHealthHooks = createResourceHooks<HealthRecord, CreateHealthInput>(
  "health-for-kids",
  "/health-for-kids"
);

export const parentsHealthHooks = createResourceHooks<HealthRecord, CreateHealthInput>(
  "health-for-parents",
  "/health-for-parents"
);

export const improvementsHooks = createResourceHooks<
  PersonalImprovement,
  CreatePersonalImprovementInput
>("personal-improvements", "/personal-improvements");