import { type Request, type Response } from "express"
import * as serviceClub from "../service/club-service.js";

export const getClubs = async (req: Request, res: Response) => {
    const response = await serviceClub.getClubsService(req, res);
    res.status(response.statusCode).json(response.body);
}