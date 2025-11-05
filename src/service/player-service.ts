import type { Request, Response } from 'express';
import * as httpResponse from '../utils/http-helper.js';
import * as playerRepo from '../repositories/players-repository.js';
import type { playerModel } from '../models/player-model.js';
import type { statisticsModel } from '../models/statistics-model.js';

export const getPlayerService = async (req: Request, res: Response) => {
    const data = await playerRepo.FindAllPlayers();
    let response = null
    if(data){
        response = await httpResponse.ok(data);
    }else{
        response = await httpResponse.noContent()
    }
    return response;
}

export const getPlayerByIdService = async (id: number) => {
    const data = await playerRepo.FindPlayerById(id);
    let response = null
    if(data){
        response = await httpResponse.ok(data);
    }else{
        response = await httpResponse.noContent()
    }
    return response;
}

export const createPlayerService = async (player: playerModel) => {
    let response = null
    if (!player || Object.keys(player).length === 0) { 
        response = httpResponse.badRequest()
    }else{
        await playerRepo.insertPlayer(player);
        response = httpResponse.Created()
    }
    
    return response 
}

export const deletePlayerService = async (id: number) => {
    let response = null
    const deleted = await playerRepo.deletePlayerById(id);
    if (deleted) {
        response = await httpResponse.ok({message: "Player deleted successfully"}) 
    }else{
        response = await httpResponse.badRequest() 
    }
    
    return response 
}

export const updatePlayerService = async (id: number, statistics: statisticsModel) => {
    const data = await playerRepo.findAndModifyPlayer(id, statistics);
    let response = null
    if (!data || Object.keys(data ?? {}).length === 0) {
        response = await httpResponse.badRequest()
    }else{
        response = await httpResponse.ok(data)
    }
    return response 
}