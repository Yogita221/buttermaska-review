import ProductDetails from "../components/Product/ProductDetails";
import ReviewSection from "../components/ReviewSection/ReviewSection";

const ProductPage = () => {
  return (
    <div>
      {/* TOP: Product Front Page */}
      <ProductDetails />

      {/* BOTTOM: Word of Mouth Review Section */}
      <ReviewSection />
    </div>
  );
};

export default ProductPage;
