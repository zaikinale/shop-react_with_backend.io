// src/utils/rating.js

function calculateAverageRating(productId, reviewsArray) {
    if (!Array.isArray(reviewsArray)) return 0;

    const productReviews = reviewsArray.filter(
        review => review.id_product === productId
    );

    if (productReviews.length === 0) return 0;

    const validRatings = productReviews
        .map(review => review.raiting)
        .filter(r => typeof r === 'number' && !isNaN(r));

    if (validRatings.length === 0) return 0;

    const sum = validRatings.reduce((a, b) => a + b, 0);
    return Number((sum / validRatings.length).toFixed(1));
}

module.exports = { calculateAverageRating };