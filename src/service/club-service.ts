import type { Request, Response } from 'express';
import * as httpResponse from '../utils/http-helper.js';
import * as clubRepo from '../repositories/clubs-repository.js';

export const getClubsService = async (req: Request, res: Response) => {
    const data = await clubRepo.FindAllClubs();
    const response = httpResponse.ok(data)

    return response 
}