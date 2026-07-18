import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { shopDataContext } from "../context/ShopContext";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import { IoCloseOutline, IoChevronBackOutline, IoChevronForwardOutline } from "react-icons/io5";
import RelatedProduct from "../component/RelatedProduct";
import Loading from "../component/Loading";
import { toast } from "react-hot-toast";

function ProductDetail() {
  const { productId } = useParams();
  const { products, currency, addtoCart, loading } = useContext(shopDataContext);

  const [productData, setProductData] = useState(null);

  const [image, setImage] = useState("");
  const [image1, setImage1] = useState("");
  const [image2, setImage2] = useState("");
  const [image3, setImage3] = useState("");
  const [image4, setImage4] = useState("");
  const [size, setSize] = useState("");
  const [showSizeChart, setShowSizeChart] = useState(false);

  // Lightbox Gallery states
  const [showLightbox, setShowLightbox] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // List of active product images
  const images = [image1, image2, image3, image4].filter(Boolean);

  const handleNextImage = () => {
    if (images.length > 0) {
      setLightboxIndex((prev) => (prev + 1) % images.length);
    }
  };

  const handlePrevImage = () => {
    if (images.length > 0) {
      setLightboxIndex((prev) => (prev - 1 + images.length) % images.length);
    }
  };

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!showLightbox) return;
      if (e.key === "ArrowRight") handleNextImage();
      if (e.key === "ArrowLeft") handlePrevImage();
      if (e.key === "Escape") setShowLightbox(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showLightbox, lightboxIndex, images.length]);

  // Ratings & Reviews states
  const [reviews, setReviews] = useState([]);
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");

  const fetchProductData = () => {
    const found = products.find((item) => item._id === productId);
    if (found) {
      setProductData(found);

      setImage1(found.image1);
      setImage2(found.image2);
      setImage3(found.image3);
      setImage4(found.image4);
      setImage(found.image1);

      // Load reviews
      const stored = localStorage.getItem(`reviews_${productId}`);
      if (stored) {
        setReviews(JSON.parse(stored));
      } else {
        // Set standard mock reviews
        const mockReviews = [
          { name: "Aarav Sharma", rating: 5, comment: "Superb quality! Fits perfectly and fabric feels premium.", date: "July 12, 2026" },
          { name: "Neha Patel", rating: 4, comment: "Very comfortable, fits well. Fast shipping, thank you OneCart!", date: "June 28, 2026" }
        ];
        setReviews(mockReviews);
        localStorage.setItem(`reviews_${productId}`, JSON.stringify(mockReviews));
      }
    }
  };

  useEffect(() => {
    fetchProductData();
  }, [productId, products]);

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) {
      toast.error("Please fill in both name and review comment!");
      return;
    }

    const newReview = {
      name: reviewName.trim(),
      rating: reviewRating,
      comment: reviewComment.trim(),
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    };

    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);
    localStorage.setItem(`reviews_${productId}`, JSON.stringify(updatedReviews));

    setReviewName("");
    setReviewComment("");
    setReviewRating(5);
    toast.success("Review submitted! Thank you.");
  };

  if (!productData) return <div className="opacity-0">Loading...</div>;

  return (
    <div className="w-full min-h-screen bg-[#f7f8fa] dark:bg-[#0c0d0e] overflow-x-hidden text-gray-800 dark:text-gray-200 pb-[100px] transition-colors duration-300">

      {/* ✅ TOP PRODUCT SECTION */}
      <div className="w-full max-w-[1400px] mx-auto px-4 pt-24 pb-10">
        <div className="w-full flex flex-col lg:flex-row gap-10 items-start">

          {/* LEFT: Images */}
          <div className="w-full lg:w-1/2 flex flex-col-reverse lg:flex-row gap-6 items-center">

            {/* thumbnails */}
            <div className="w-full lg:w-[120px] flex lg:flex-col flex-row gap-3 justify-center flex-wrap">
              {[image1, image2, image3, image4].map((img, idx) => (
                <div
                  key={idx}
                  className="w-[60px] h-[60px] md:w-[90px] md:h-[90px] rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800/80 bg-white dark:bg-[#151719] cursor-pointer hover:border-[#0f62fe] dark:hover:border-[#4589ff] transition-colors"
                  onClick={() => setImage(img)}
                >
                  <img
                    src={img}
                    alt="thumb"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>

            {/* big image */}
            <div 
              onClick={() => {
                const idx = images.indexOf(image);
                setLightboxIndex(idx !== -1 ? idx : 0);
                setShowLightbox(true);
              }}
              className="w-full lg:flex-1 border border-gray-200/80 dark:border-gray-800/85 rounded-2xl overflow-hidden shadow-sm bg-white dark:bg-[#151719] cursor-zoom-in hover:shadow-md transition-all duration-300"
            >
              <img
                src={image}
                alt="product"
                className="w-full h-[300px] md:h-[450px] lg:h-[520px] object-cover"
              />
            </div>
          </div>

          {/* RIGHT: Details */}
          <div className="w-full lg:w-1/2 flex flex-col gap-4">
            <h1 className="text-[26px] md:text-[36px] font-extrabold text-gray-900 dark:text-white leading-tight">
              {productData.name?.toUpperCase()}
            </h1>

            {/* rating */}
            <div className="flex items-center gap-1">
              <FaStar className="text-[16px] fill-[#FFD700]" />
              <FaStar className="text-[16px] fill-[#FFD700]" />
              <FaStar className="text-[16px] fill-[#FFD700]" />
              <FaStar className="text-[16px] fill-[#FFD700]" />
              <FaStarHalfAlt className="text-[16px] fill-[#FFD700]" />
              <p className="text-[14px] font-bold pl-2 text-gray-500 dark:text-gray-400">({reviews.length} Reviews)</p>
            </div>

            {/* price */}
            <p className="text-[24px] md:text-[30px] font-extrabold text-gray-950 dark:text-white">
              {currency} {productData.price}
            </p>

            {/* short desc */}
            <p className="text-[14px] md:text-[15px] font-medium text-gray-600 dark:text-gray-300 max-w-[550px] leading-relaxed">
              {productData.description} and Stylish, breathable cotton shirt with
              a modern slim fit. Easy to wash, super comfortable, and designed
              for effortless style.
            </p>

            {/* sizes */}
            <div className="flex flex-col gap-2 mt-2">
              <div className="flex items-center justify-between max-w-[320px]">
                <p className="text-[16px] md:text-[18px] font-bold text-gray-800 dark:text-gray-200">
                  Select Size
                </p>
                <button 
                  onClick={() => setShowSizeChart(true)}
                  className="text-[13px] font-bold text-[#0f62fe] dark:text-[#4589ff] hover:underline cursor-pointer flex items-center gap-1"
                >
                  📏 Size Chart
                </button>
              </div>

              <div className="flex gap-2.5 flex-wrap">
                {productData.sizes.map((item, index) => (
                  <button
                    key={index}
                    type="button"
                    className={`border py-2 px-4 rounded-xl font-bold text-[14px] transition cursor-pointer
                      ${item === size
                        ? "bg-[#0f62fe] text-white border-[#0f62fe] shadow-sm shadow-blue-500/10"
                        : "bg-white dark:bg-[#151719] text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/40"
                      }`}
                    onClick={() => setSize(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>

              {/* Add to cart */}
              <button
                type="button"
                className="w-fit min-w-[220px] text-[15px] bg-[#0f62fe] hover:bg-[#004ee6] py-[12px] px-[20px] rounded-xl mt-4 text-white shadow-md shadow-blue-500/10 font-bold active:scale-95 transition cursor-pointer"
                onClick={() => addtoCart(productData._id, size)}
              >
                {loading ? <Loading /> : "Add to Cart"}
              </button>
            </div>

            <div className="w-full h-[1px] bg-gray-200 dark:bg-gray-800 my-4"></div>

            {/* policies */}
            <div className="text-[14px] text-gray-600 dark:text-gray-400 flex flex-col gap-1.5">
              <p>✅ 100% Original Product.</p>
              <p>✅ Cash on delivery is available on this product</p>
              <p>✅ Easy return and exchange policy within 7 days</p>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ DESCRIPTION / REVIEWS SECTION */}
      <div className="w-full max-w-[1400px] mx-auto px-4 pb-16">
        <div className="w-full mt-4 bg-white dark:bg-[#151719] border border-gray-200 dark:border-gray-800 text-gray-650 dark:text-gray-300 rounded-2xl p-4 md:p-6 shadow-sm leading-relaxed text-[14px] md:text-[15px]">
          <h3 className="text-[18px] font-bold text-gray-800 dark:text-white mb-2">Description</h3>
          <p>
            Upgrade your wardrobe with this stylish slim-fit cotton shirt,
            available now on OneCart. Crafted from breathable, high-quality
            fabric, it offers all-day comfort and effortless style. Easy to
            maintain and perfect for any setting, this shirt is a must-have
            essential for those who value both fashion and function.
          </p>
        </div>

        {/* Ratings & Reviews Interactive Grid */}
        <div className="w-full mt-8 bg-white dark:bg-[#151719] border border-gray-200 dark:border-gray-800 rounded-2xl p-4 md:p-6 shadow-sm">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left reviews display panel */}
            <div className="w-full lg:w-2/3">
              <h3 className="text-[18px] font-bold text-gray-800 dark:text-white mb-4">Customer Reviews</h3>
              <div className="flex flex-col gap-4 max-h-[400px] overflow-y-auto pr-2 scrollbar-thin">
                {reviews.length === 0 ? (
                  <p className="text-gray-400 dark:text-gray-500 italic text-[14px]">No reviews yet. Be the first to review this product!</p>
                ) : (
                  reviews.map((rev, index) => (
                    <div key={index} className="p-4 rounded-xl border border-gray-100 dark:border-gray-800/80 bg-gray-50/50 dark:bg-gray-900/10">
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="font-bold text-[14px] text-gray-800 dark:text-gray-200">{rev.name}</span>
                        <span className="text-[11px] text-gray-400 dark:text-gray-500">{rev.date}</span>
                      </div>
                      <div className="flex items-center gap-0.5 mb-2">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <FaStar key={i} className={`text-[12px] ${i < rev.rating ? 'text-[#FFD700]' : 'text-gray-200 dark:text-gray-700'}`} />
                        ))}
                      </div>
                      <p className="text-[13px] text-gray-600 dark:text-gray-400 leading-relaxed">{rev.comment}</p>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Right write-a-review panel */}
            <div className="w-full lg:w-1/3 border-t lg:border-t-0 lg:border-l border-gray-200 dark:border-gray-800 pt-6 lg:pt-0 lg:pl-6">
              <h3 className="text-[18px] font-bold text-gray-800 dark:text-white mb-4">Write a Review</h3>
              <form onSubmit={handleSubmitReview} className="flex flex-col gap-4">
                {/* Reviewer Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-bold text-gray-500 dark:text-gray-400">YOUR NAME</label>
                  <input 
                    type="text" 
                    placeholder="e.g. John Doe"
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    required
                    className="h-[40px] px-3.5 text-[13px] bg-gray-50 dark:bg-[#1c1d20] border border-gray-200 dark:border-gray-800 rounded-xl focus:border-[#0f62fe] outline-none transition-colors"
                  />
                </div>

                {/* Rating selection stars */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-bold text-gray-500 dark:text-gray-400">RATING</label>
                  <div className="flex items-center gap-1.5">
                    {Array.from({ length: 5 }).map((_, idx) => {
                      const ratingVal = idx + 1;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setReviewRating(ratingVal)}
                          className="cursor-pointer transition-transform active:scale-90"
                        >
                          {ratingVal <= reviewRating ? (
                            <FaStar className="text-[20px] fill-[#FFD700]" />
                          ) : (
                            <FaRegStar className="text-[20px] text-gray-300 dark:text-gray-600" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Comment field */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-bold text-gray-500 dark:text-gray-400">COMMENT</label>
                  <textarea 
                    placeholder="Share your thoughts about this product..."
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    required
                    rows={4}
                    className="p-3.5 text-[13px] bg-gray-50 dark:bg-[#1c1d20] border border-gray-200 dark:border-gray-800 rounded-xl focus:border-[#0f62fe] outline-none transition-colors resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full h-[42px] bg-gray-900 dark:bg-gray-800 hover:bg-[#0f62fe] dark:hover:bg-[#0f62fe] text-white text-[13px] font-bold rounded-xl shadow-sm transition-all cursor-pointer"
                >
                  Submit Review
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* related products */}
        <div className="mt-12">
          <RelatedProduct
            category={productData.category}
            subCategory={productData.subCategory}
            currentProductId={productData._id}
          />
        </div>
      </div>

      {/* Size Chart Modal */}
      {showSizeChart && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-all duration-300">
          <div className="w-full max-w-[500px] bg-white dark:bg-[#151719] border border-gray-200/50 dark:border-gray-800/85 rounded-[24px] shadow-2xl p-6 md:p-8 flex flex-col relative max-h-[90vh] overflow-y-auto">
            {/* Close button */}
            <button 
              onClick={() => setShowSizeChart(false)} 
              className="absolute top-5 right-5 p-1.5 rounded-full bg-gray-100 hover:bg-red-500 dark:bg-gray-800 dark:hover:bg-red-500 text-gray-500 hover:text-white transition-all cursor-pointer border border-gray-200/30 dark:border-gray-800/30"
              aria-label="Close chart"
            >
              <IoCloseOutline className="w-5 h-5" />
            </button>

            {/* Header */}
            <h2 className="text-[20px] font-extrabold text-gray-900 dark:text-white mb-2 tracking-wide flex items-center gap-2">
              📏 Standard Size Guide
            </h2>
            <p className="text-[12px] text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">
              All measurements are in inches. Measure your chest and shoulders to find your perfect fit.
            </p>

            {/* Table */}
            <div className="w-full overflow-hidden border border-gray-200 dark:border-gray-800 rounded-2xl bg-white dark:bg-transparent">
              <table className="w-full text-center border-collapse">
                <thead>
                  <tr className="bg-gray-50 dark:bg-[#1c1d20]/50 border-b border-gray-200 dark:border-gray-800 font-extrabold text-gray-700 dark:text-gray-300 text-[13px]">
                    <th className="p-3 text-left">Size</th>
                    <th className="p-3">Chest (in)</th>
                    <th className="p-3">Length (in)</th>
                    <th className="p-3">Shoulder (in)</th>
                  </tr>
                </thead>
                <tbody className="text-[13px] font-semibold text-gray-600 dark:text-gray-400">
                  <tr className="border-b border-gray-200/40 dark:border-gray-800/40 hover:bg-gray-50/50 dark:hover:bg-gray-800/20">
                    <td className="p-3 text-left font-bold text-gray-800 dark:text-gray-200">S</td>
                    <td className="p-3">36</td>
                    <td className="p-3">27</td>
                    <td className="p-3">17.0</td>
                  </tr>
                  <tr className="border-b border-gray-200/40 dark:border-gray-800/40 hover:bg-gray-50/50 dark:hover:bg-gray-800/20">
                    <td className="p-3 text-left font-bold text-gray-800 dark:text-gray-200">M</td>
                    <td className="p-3">38</td>
                    <td className="p-3">28</td>
                    <td className="p-3">17.5</td>
                  </tr>
                  <tr className="border-b border-gray-200/40 dark:border-gray-800/40 hover:bg-gray-50/50 dark:hover:bg-gray-800/20">
                    <td className="p-3 text-left font-bold text-gray-800 dark:text-gray-200">L</td>
                    <td className="p-3">40</td>
                    <td className="p-3">29</td>
                    <td className="p-3">18.0</td>
                  </tr>
                  <tr className="border-b border-gray-200/40 dark:border-gray-800/40 hover:bg-gray-50/50 dark:hover:bg-gray-800/20">
                    <td className="p-3 text-left font-bold text-gray-800 dark:text-gray-200">XL</td>
                    <td className="p-3">42</td>
                    <td className="p-3">30</td>
                    <td className="p-3">18.5</td>
                  </tr>
                  <tr className="hover:bg-gray-50/50 dark:hover:bg-gray-800/20">
                    <td className="p-3 text-left font-bold text-gray-800 dark:text-gray-200">XXL</td>
                    <td className="p-3">44</td>
                    <td className="p-3">31</td>
                    <td className="p-3">19.0</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Fitting advice */}
            <div className="mt-6 bg-blue-50/50 dark:bg-blue-950/10 border border-blue-100/50 dark:border-blue-900/30 p-4 rounded-2xl flex flex-col gap-1 text-[12px] leading-relaxed text-blue-700 dark:text-blue-400">
              <span className="font-bold">💡 Sizing Tips:</span>
              <span>- If your chest is between sizes, select the larger size for a looser, relaxed fit, or the smaller size for a slim fit.</span>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Fullscreen Gallery Modal */}
      {showLightbox && images.length > 0 && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center z-50 p-4 transition-all duration-300">
          {/* Close button */}
          <button 
            onClick={() => setShowLightbox(false)} 
            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-red-500 text-white transition-all cursor-pointer border border-white/10"
            aria-label="Close Lightbox"
          >
            <IoCloseOutline className="w-6 h-6" />
          </button>

          {/* Navigation and Main Image container */}
          <div className="relative w-full max-w-[800px] flex items-center justify-center gap-4 px-12">
            {/* Prev button */}
            <button 
              onClick={handlePrevImage} 
              className="absolute left-0 p-3 rounded-full bg-white/10 hover:bg-[#0f62fe] text-white transition-all cursor-pointer border border-white/10 active:scale-95"
              aria-label="Previous image"
            >
              <IoChevronBackOutline className="w-6 h-6" />
            </button>

            {/* Main Image with Hover Zoom */}
            <div className="w-full flex items-center justify-center overflow-hidden rounded-2xl bg-black/40 p-2">
              <img
                src={images[lightboxIndex]}
                alt="lightbox"
                className="max-w-full max-h-[70vh] object-contain rounded-xl transition-transform duration-300 hover:scale-110 cursor-zoom-in shadow-2xl"
              />
            </div>

            {/* Next button */}
            <button 
              onClick={handleNextImage} 
              className="absolute right-0 p-3 rounded-full bg-white/10 hover:bg-[#0f62fe] text-white transition-all cursor-pointer border border-white/10 active:scale-95"
              aria-label="Next image"
            >
              <IoChevronForwardOutline className="w-6 h-6" />
            </button>
          </div>

          {/* Thumbnail Strip at Bottom */}
          <div className="flex gap-3.5 mt-8 justify-center items-center flex-wrap">
            {images.map((img, idx) => (
              <div
                key={idx}
                className={`w-[60px] h-[60px] md:w-[75px] md:h-[75px] rounded-xl overflow-hidden cursor-pointer transition-all border-2
                  ${idx === lightboxIndex 
                    ? "border-[#0f62fe] scale-105 shadow-md shadow-blue-500/20" 
                    : "border-white/10 opacity-60 hover:opacity-100"
                  }`}
                onClick={() => setLightboxIndex(idx)}
              >
                <img src={img} alt="lightbox-thumb" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>

          {/* Keyboard hints */}
          <p className="text-[11px] text-gray-500 mt-4 font-semibold uppercase tracking-wider">
            💡 Use Left/Right Arrow keys or ESC to close
          </p>
        </div>
      )}
    </div>
  );
}

export default ProductDetail;
