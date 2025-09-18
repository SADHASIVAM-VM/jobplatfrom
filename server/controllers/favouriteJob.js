const saveJobModel = require("../models/Candidate_saveJob");

exports.createFavourite = async (req, res) => {
    console.log(req.body)
  try {
    const Favorite = new saveJobModel(req.body);
    await Favorite.save();
    res.status(201).json(Favorite);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getFavourite = async (req, res) => {
  try {
    const favourite = await saveJobModel.find();
    res.json(favourite);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCurrentUserFavourite = async (req, res) => {
  try {
    const Favourite = await saveJobModel.find({Save_user_id:req.params.user_id });
    if(!Favourite) return res.status(400).json({ message: "No favrote" });
    res.json(Favourite);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteFavourite = async (req, res) => {
  try {
    const Favourite = await saveJobModel.findByIdAndDelete(req.params.favourite_id);
    if (!Favourite) return res.status(404).json({ message: 'Profile not found' });
    res.json({ message: 'Profile deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};