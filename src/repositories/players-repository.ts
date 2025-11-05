import type { playerModel } from "../models/player-model.js";
import type { statisticsModel } from "../models/statistics-model.js";
import fs from "fs/promises";


export const FindAllPlayers = async (): Promise<playerModel[]> => {
    const data = await fs.readFile("./src/data/players.json", "utf-8")
    const players: playerModel[] = JSON.parse(data)
    return players;
}

export const FindPlayerById = async (id: Number): Promise<playerModel | undefined> => {
    const data = await fs.readFile("./src/data/players.json", "utf-8")
    const players: playerModel[] = JSON.parse(data)
    return players.find(player => player.id === id);
}
export const insertPlayer = async (player: playerModel)=> {
    const data = await fs.readFile("./src/data/players.json", "utf-8")
    const players: playerModel[] = JSON.parse(data)
    players.push(player)
}
export const deletePlayerById = async (id: number) => {
    const data = await fs.readFile("./src/data/players.json", "utf-8")
    const players: playerModel[] = JSON.parse(data)
    const index = players.findIndex(player => player.id === id)
    if(index !== -1){
        players.splice(index, 1);
        return true 
    }

    return false
}
export const findAndModifyPlayer = async (id: number, statistics: statisticsModel): Promise<playerModel | undefined>  => {
    const data = await fs.readFile("./src/data/players.json", "utf-8")
    const players: playerModel[] = JSON.parse(data)
    const playerIndex = players.find(p => p.id === id)
    if(playerIndex){
        playerIndex.statistics = statistics
    }

    return playerIndex
}