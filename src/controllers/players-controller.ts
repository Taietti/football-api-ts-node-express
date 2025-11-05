import { type Request, type Response } from 'express';
import * as service from '../service/player-service.js';
import type { statisticsModel } from '../models/statistics-model.js';

export const getPlayer = async (req: Request, res: Response) => {
    const httpResponse = await service.getPlayerService(req, res)

    res.status(httpResponse.statusCode).json(httpResponse.body);
}

export const getPlayerById = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id ?? '0');
    const httpResponse = await service.getPlayerByIdService(id);
    res.status(httpResponse.statusCode).json(httpResponse.body)
}

export const postPlayer = async (req: Request, res: Response) => {
    const bodyValue = req.body
    const httpResponse = await service.createPlayerService(bodyValue);
    if(httpResponse){
        res.status(httpResponse.statusCode).json(httpResponse.body)
    }
}

export const deletePlayer = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id ?? '0');
    const httpResponse = await service.deletePlayerService(id);
    res.status(httpResponse.statusCode).json(httpResponse.body)
}

export const updatePlayer = async(req: Request, res: Response) => {
    const id = parseInt(req.params.id ?? '0');
    const bodyValue: statisticsModel = req.body
    const httpResponse = await service.updatePlayerService(id, bodyValue);
    res.status(httpResponse.statusCode).json(httpResponse.body)
}