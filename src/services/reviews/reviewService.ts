import { db } from '../db';
import { Review } from '../../types';

export const reviewService = {
  getReviewsByProductId: async (productId: string): Promise<Review[]> => {
    await new Promise((resolve) => setTimeout(resolve, 100));
    const reviews = db.getReviews();
    return reviews.filter((r) => r.productId === productId).sort((a, b) => b.date.localeCompare(a.date));
  },

  addReview: async (
    userId: string,
    userFirstName: string,
    userLastName: string,
    productId: string,
    rating: number,
    reviewText: string,
    images?: string[]
  ): Promise<Review> => {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const reviews = db.getReviews();
    const newReview: Review = {
      reviewId: 'rev_' + Math.random().toString(36).substr(2, 9),
      userId,
      userFirstName,
      userLastName,
      productId,
      rating,
      reviewText,
      date: new Date().toISOString(),
      images,
    };

    reviews.push(newReview);
    db.saveReviews(reviews);

    // Recalculate Product average rating and count
    const products = db.getProducts();
    const productIndex = products.findIndex((p) => p.productId === productId);
    
    if (productIndex !== -1) {
      const productReviews = reviews.filter((r) => r.productId === productId);
      const avgRating = productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length;
      
      products[productIndex].rating = parseFloat(avgRating.toFixed(1));
      products[productIndex].reviewCount = productReviews.length;
      db.saveProducts(products);
      
      db.addLog('API', `Recalculated rating for product ${productId}: ${products[productIndex].rating} stars`, { productId });
    }

    db.addLog('API', `User submitted review for product ${productId}`, { userId, reviewId: newReview.reviewId, rating });
    return newReview;
  },
};
