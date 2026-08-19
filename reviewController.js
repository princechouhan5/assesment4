const reviewService = require("../service/reviewService");

const createReview = async (req, res, next) => {
  try {
    const review = await reviewService.createReview(req.body);
    return res.status(201).json({ success: true, message: "Review created", data: review });
  } catch (err) { next(err); }
};

const getReviews = async (req, res, next) => {
  try {
    const result = await reviewService.getReviews(req.query);
    return res.status(200).json({ success: true, message: "Reviews fetched", data: result });
  } catch (err) { next(err); }
};

const getSingleReview = async (req, res, next) => {
  try {
    const review = await reviewService.getSingleReview(req.params.id);
    return res.status(200).json({ success: true, message: "Review fetched", data: review });
  } catch (err) { next(err); }
};

const updateReview = async (req, res, next) => {
  try {
    const review = await reviewService.updateReview(req.params.id, req.body);
    return res.status(200).json({ success: true, message: "Review updated", data: review });
  } catch (err) { next(err); }
};

const deleteReview = async (req, res, next) => {
  try {
    const review = await reviewService.deleteReview(req.params.id);
    return res.status(200).json({ success: true, message: "Review deleted", data: review });
  } catch (err) { next(err); }
};

const approveReview = async (req, res, next) => {
  try {
    const review = await reviewService.approveReview(req.params.id);
    return res.status(200).json({ success: true, message: "Review approved", data: review });
  } catch (err) { next(err); }
};

module.exports = {
  createReview,
  getReviews,
  getSingleReview,
  updateReview,
  deleteReview,
  approveReview,
};