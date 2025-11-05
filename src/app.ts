import express, { json, type Request, type Response} from 'express';
import routes from './routes/routes.js';
import cors from 'cors';

export default function createApp() {
    const app = express();

    app.use(express.json())

    app.use("/api", routes)

    app.use(cors())
    return app
}