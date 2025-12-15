import React, { useEffect, useState } from "react";
import ReactStars from "react-rating-stars-component";
// Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// Swiper styles
import "swiper/css";
import "swiper/css/pagination";
// 💡 FIX 1: Free-mode style is often required for custom layouts
import "swiper/css/free-mode"; 
import "../../App.css"; 
// Icons
import { FaStar } from "react-icons/fa";
// 💡 FIX 1: Added FreeMode module back
import { Autoplay, Pagination, FreeMode } from "swiper"; 
// API
import { apiConnector } from "../../services/apiConnector";
import { ratingsEndpoints } from "../../services/apis";

function ReviewSlider() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true); // Added loading state
  const truncateWords = 15;

  useEffect(() => {
    (async () => {
      try {
        const { data } = await apiConnector(
          "GET",
          ratingsEndpoints.REVIEWS_DETAILS_API
        );
        if (data?.success) setReviews(data?.data);
      } catch (error) {
        console.error("Failed to fetch reviews:", error);
      } finally {
        setLoading(false); // Ensure loading stops
      }
    })();
  }, []);

  return (
    <div className="text-white my-[50px] max-w-maxContentTab lg:max-w-maxContent mx-auto">
      {/* Conditional rendering based on loading state */}
      {reviews.length > 0 && !loading ? (
        <Swiper
          slidesPerView={1}
          spaceBetween={20}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
          }}
          // 💡 FIX 1: Include FreeMode module
          modules={[Pagination, Autoplay, FreeMode]} 
          className="w-full review-slider-container" // Added custom class for targeted CSS
        >
          {reviews.map((review, i) => (
            <SwiperSlide key={i}>
              {/* 💡 FIX 2: Removed w-full from the inner div. SwiperSlide handles the width. 
                 Kept min-h-[184px] for visual consistency */}
              <div className="flex flex-col gap-3 bg-richblack-800 p-3 text-[14px] text-richblack-25 min-h-[184px]">
                {/* ... rest of the content remains the same ... */}

                {/* User Info */}
                <div className="flex items-center gap-4">
                  <img
                    src={
                      review?.user?.image ||
                      `https://api.dicebear.com/5.x/initials/svg?seed=${review?.user?.firstName} ${review?.user?.lastName}`
                    }
                    alt="User Profile"
                    className="h-9 w-9 rounded-full object-cover"
                  />
                  <div className="flex flex-col">
                    <h1 className="font-semibold text-richblack-5">
                      {`${review?.user?.firstName} ${review?.user?.lastName}`}
                    </h1>
                    <h2 className="text-[12px] font-medium text-richblack-500">
                      {review?.course?.courseName}
                    </h2>
                  </div>
                </div>

                {/* Review Text */}
                <p className="font-medium text-richblack-25">
                  {review?.review.split(" ").length > truncateWords
                    ? `${review?.review
                        .split(" ")
                        .slice(0, truncateWords)
                        .join(" ")} ...`
                    : review?.review}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-2 mt-auto"> {/* mt-auto pushes rating to bottom */}
                  <h3 className="font-semibold text-yellow-100">
                    {review.rating.toFixed(1)}
                  </h3>
                  <ReactStars
                    count={5}
                    value={review.rating}
                    size={20}
                    edit={false}
                    activeColor="#ffd700"
                    emptyIcon={<FaStar />}
                    fullIcon={<FaStar />}
                  />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        // Loading or No reviews message
        <div className="text-center py-10 text-xl text-richblack-25">
          {loading ? "Reviews loading..." : "No reviews available."}
        </div>
      )}
    </div>
  );
}

export default ReviewSlider;