import createApp from './app.js';

const port = process.env.PORT

const app = createApp();

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
})