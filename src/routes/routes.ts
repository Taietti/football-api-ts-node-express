import { Router } from "express";
import * as controller from "../controllers/players-controller.js";
import * as clubController from "../controllers/club-controller.js";

const routes = Router();

routes.get("/players", controller.getPlayer);
routes.get("/players/:id", controller.getPlayerById);
routes.post("/player", controller.postPlayer);
routes.delete("/player/:id", controller.deletePlayer)
routes.patch("/player/:id", controller.updatePlayer)
routes.get("/clubs", clubController.getClubs);

export default routes;