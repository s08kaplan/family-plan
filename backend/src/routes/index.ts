import { Hono } from "hono";
import userRouter from "./user.js";
import kidsBooksRouter from "./books-for-kids.js"
import parentsBooksRouter from "./books-for-parents.js";
import dailyExercisesRouter from "./daily-exercises.js";
import gameRouter from "./game.js";
import dailyShoppingRouter from "./daily-shopping.js";




const routes = new Hono()

routes.route("/users", userRouter)
routes.route("/books-for-kids", kidsBooksRouter)
routes.route("/books-for-parents", parentsBooksRouter)
routes.route("/daily-exercises", dailyExercisesRouter) 
routes.route("/daily-shopping", dailyShoppingRouter)
routes.route("/games", gameRouter)
/* routes.route("/",)
routes.route("/",)
routes.route("/",) */

export default routes