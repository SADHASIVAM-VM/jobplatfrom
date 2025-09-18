const express = require('express');
const FavRouter = express.Router();
const FavController = require('../controllers/favouriteJob');

FavRouter.post('/', FavController.createFavourite);
FavRouter.get('/', FavController.getFavourite);
FavRouter.get('/:user_id', FavController.getCurrentUserFavourite);
// FavRouter.put('/:id', FavController.updateJob);
FavRouter.delete('/:favourite_id', FavController.deleteFavourite);

module.exports = FavRouter;