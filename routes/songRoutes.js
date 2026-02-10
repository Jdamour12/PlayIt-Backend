import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { getPlayListByTag, getSongs, togglefavorite } from '../controllers/songController.js';

const songRouter =  express.Router();

songRouter.get('/', getSongs);
songRouter.get('/playlistByTag/:tag', getPlayListByTag);
songRouter.post('/favorite', protect, togglefavorite);
songRouter.get('/favorites', protect, (req, res) => {
    res.json(req.user.favorites)
})

export default songRouter;