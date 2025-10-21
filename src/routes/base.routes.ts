import { Router } from "express";

const baseRoute = Router();

baseRoute.get('/', (req, res) => {
    res.send("Music Practice Room");
});

baseRoute.get('/login', (req, res) => {
    res.send("login");
});

baseRoute.post('/login', (req, res) => {
    res.send("login");
});

baseRoute.get('/{user}/music', (req, res) => {
    res.send("music");
});

baseRoute.get('/{user}/calendar', (req, res) => {
    res.send("calendar");
});

baseRoute.get('/{user}/session', (req, res) => {
    res.send("Session");
});

baseRoute.get('/{user}/session/{phase}', (req, res) => {
    res.send("{Phase}");
});

export default baseRoute;