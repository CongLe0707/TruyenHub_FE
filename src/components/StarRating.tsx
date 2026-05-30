import React, { useState } from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  initialRating?: number;
  totalRatings?: number; // Not implemented yet in backend but good for future
  onRate: (rating: number) => Promise<boolean>; // return true if success
}

export const StarRating: React.FC<StarRatingProps> = ({ initialRating = 0, onRate }) => {
  const [hover, setHover] = useState(0);
  const [rating, setRating] = useState(initialRating);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(true);

  const handleClick = async (index: number) => {
    if (submitting) return;
    const isLoggedIn = !!localStorage.getItem('token');
    if (!isLoggedIn) {
      setMessage('Bạn cần đăng nhập để đánh giá.');
      setIsSuccess(false);
      return;
    }

    setSubmitting(true);
    const success = await onRate(index);
    if (success) {
      setRating(index);
      setMessage('Cảm ơn bạn đã đánh giá!');
      setIsSuccess(true);
    } else {
      setMessage('Bạn đã đánh giá truyện này rồi hoặc có lỗi xảy ra.');
      setIsSuccess(false);
    }
    setSubmitting(false);
  };

  return (
    <div className="flex flex-col items-start gap-2">
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((index) => {
          const isActive = index <= (hover || rating);
          const isFraction = !hover && index === Math.ceil(rating) && !Number.isInteger(rating);
          return (
            <button
              key={index}
              type="button"
              disabled={submitting}
              className="focus:outline-none transition-transform hover:scale-110 disabled:opacity-50"
              onMouseEnter={() => setHover(index)}
              onMouseLeave={() => setHover(0)}
              onClick={() => handleClick(index)}
            >
              <div className="relative">
                <Star 
                  className={`w-7 h-7 transition-colors ${
                    isActive ? 'text-yellow-400 fill-yellow-400' : 'text-slate-600'
                  }`} 
                />
                {isFraction && (
                  <div className="absolute top-0 left-0 overflow-hidden" style={{ width: `${(rating % 1) * 100}%` }}>
                    <Star className="w-7 h-7 text-yellow-400 fill-yellow-400" />
                  </div>
                )}
              </div>
            </button>
          );
        })}
        <span className="ml-2 text-lg font-bold text-yellow-400">
          {rating > 0 ? rating.toFixed(1) : 'Chưa có đánh giá'}
        </span>
      </div>
      {message && (
        <span className={`text-sm ${isSuccess ? 'text-green-400' : 'text-red-400'}`}>
          {message}
        </span>
      )}
    </div>
  );
};
