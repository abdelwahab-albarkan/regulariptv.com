export interface Testimonial {
  id: string;
  authorName: string;
  location?: string;
  roleOrContext?: string;
  quote: string;
  verifiedDate: string;
}

/**
 * Intentionally empty until genuine, verified customer testimonials exist.
 * Never fabricate reviews, names, ratings, or quotes.
 */
export const VERIFIED_TESTIMONIALS: Testimonial[] = [];
