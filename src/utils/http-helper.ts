import type { httpResponse } from "../models/htpp-res-model.js"

export const ok = async (data:any):Promise<httpResponse> => ({
    statusCode: 200,
    body: data
})

export const noContent = async ():Promise<httpResponse> => ({
    statusCode: 204,
    body: null
})
export const badRequest = async ():Promise<httpResponse> => ({
    statusCode: 400,
    body: null
})
export const Created = async (): Promise<httpResponse> => ({
    statusCode: 201,
    body: {
        message: "Created successfully"
    }}
)