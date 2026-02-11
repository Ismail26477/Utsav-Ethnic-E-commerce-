import { useState } from "react";
import { Star, ThumbsUp, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ReviewSectionProps {
  productRating: number;
  productReviews: number;
}

const mockReviews = [
  {
    id: "1", name: "Priya Sharma", rating: 5, date: "2025-01-15", verified: true,
    text: "Absolutely stunning! The quality of the fabric is exceptional and the embroidery work is beautiful. Received so many compliments at my friend's wedding.",
    helpful: 24,
  },
  {
    id: "2", name: "Anita Patel", rating: 4, date: "2025-01-08", verified: true,
    text: "Beautiful piece, true to the pictures. The color is vibrant and the stitching is neat. Slightly delayed delivery but worth the wait.",
    helpful: 18,
  },
  {
    id: "3", name: "Rajesh Kumar", rating: 5, date: "2024-12-28", verified: true,
    text: "Bought this for my wife and she loved it! The packaging was premium and the product exceeded our expectations. Will definitely shop again.",
    helpful: 31,
  },
  {
    id: "4", name: "Meena Joshi", rating: 4, date: "2024-12-20", verified: false,
    text: "Good quality product. The fabric feels luxurious. Took a star off because the blouse piece could have been better.",
    helpful: 9,
  },
];

const ReviewSection = ({ productRating, productReviews }: ReviewSectionProps) => {
  const [showForm, setShowForm] = useState(false);
  const [newRating, setNewRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [reviewName, setReviewName] = useState("");
  const { toast } = useToast();

  const ratingDist = [
    { stars: 5, percent: 65 },
    { stars: 4, percent: 22 },
    { stars: 3, percent: 8 },
    { stars: 2, percent: 3 },
    { stars: 1, percent: 2 },
  ];

  const submitReview = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Review submitted!", description: "Thank you for your feedback." });
    setShowForm(false);
    setNewRating(0);
    setReviewText("");
    setReviewName("");
  };

  return (
    <section className="mt-16 md:mt-20 border-t border-border pt-12">
      <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-8">Customer Reviews</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
        {/* Summary */}
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
            <span className="font-display text-5xl font-bold text-foreground">{productRating}</span>
            <div>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} className={i < Math.floor(productRating) ? "fill-accent text-accent" : "text-border"} />
                ))}
              </div>
              <p className="font-body text-sm text-muted-foreground">{productReviews} reviews</p>
            </div>
          </div>
        </div>

        {/* Distribution */}
        <div className="space-y-2">
          {ratingDist.map((r) => (
            <div key={r.stars} className="flex items-center gap-2">
              <span className="font-body text-sm text-muted-foreground w-3">{r.stars}</span>
              <Star size={12} className="fill-accent text-accent" />
              <div className="flex-1 h-2 bg-border rounded-full overflow-hidden">
                <div className="h-full bg-accent rounded-full transition-all" style={{ width: `${r.percent}%` }} />
              </div>
              <span className="font-body text-xs text-muted-foreground w-8">{r.percent}%</span>
            </div>
          ))}
        </div>

        {/* Write Review CTA */}
        <div className="text-center md:text-right">
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-body font-bold uppercase tracking-wider hover:bg-maroon-light transition-colors"
          >
            Write a Review
          </button>
        </div>
      </div>

      {/* Review Form */}
      {showForm && (
        <form onSubmit={submitReview} className="bg-muted/50 rounded-lg p-6 mb-10 animate-fade-in">
          <h3 className="font-display text-lg font-bold text-foreground mb-4">Your Review</h3>
          <div className="mb-4">
            <label className="font-body text-sm font-bold text-foreground block mb-2">Rating</label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setNewRating(star)}
                >
                  <Star
                    size={28}
                    className={`cursor-pointer transition-colors ${
                      star <= (hoverRating || newRating) ? "fill-accent text-accent" : "text-border"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
          <div className="mb-4">
            <label className="font-body text-sm font-bold text-foreground block mb-1.5">Name</label>
            <input
              type="text"
              value={reviewName}
              onChange={(e) => setReviewName(e.target.value)}
              className="w-full px-4 py-3 bg-background border border-border rounded-lg font-body focus:outline-none focus:border-accent"
              required
            />
          </div>
          <div className="mb-4">
            <label className="font-body text-sm font-bold text-foreground block mb-1.5">Your Review</label>
            <textarea
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 bg-background border border-border rounded-lg font-body focus:outline-none focus:border-accent resize-none"
              required
            />
          </div>
          <button
            type="submit"
            className="bg-accent text-accent-foreground px-6 py-3 rounded-lg font-body font-bold uppercase tracking-wider hover:bg-gold-dark transition-colors"
          >
            Submit Review
          </button>
        </form>
      )}

      {/* Reviews List */}
      <div className="space-y-6">
        {mockReviews.map((review) => (
          <div key={review.id} className="border-b border-border pb-6 last:border-b-0">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <User size={18} className="text-primary" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-body font-bold text-sm text-foreground">{review.name}</span>
                    {review.verified && (
                      <span className="text-xs bg-accent/10 text-accent px-2 py-0.5 rounded font-body font-bold">
                        Verified
                      </span>
                    )}
                  </div>
                  <p className="font-body text-xs text-muted-foreground">{new Date(review.date).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</p>
                </div>
              </div>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className={i < review.rating ? "fill-accent text-accent" : "text-border"} />
                ))}
              </div>
            </div>
            <p className="font-body text-sm text-foreground leading-relaxed ml-[52px]">{review.text}</p>
            <button className="ml-[52px] mt-3 flex items-center gap-1.5 font-body text-xs text-muted-foreground hover:text-accent transition-colors">
              <ThumbsUp size={14} /> Helpful ({review.helpful})
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ReviewSection;
