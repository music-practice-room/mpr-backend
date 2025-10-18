import { Router } from "express";

const baseRoute = Router();

baseRoute.get('/', (req, res) => {
    res.send("Music Practice Room");
})

baseRoute.get('/sub', (req, res) => {
    res.send("bob");
})

export default baseRoute;