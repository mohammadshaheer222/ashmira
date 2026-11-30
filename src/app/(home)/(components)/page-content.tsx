import HeroSection from "./widgets/hero/hero-section";
import ProductsSection from "./widgets/products/products-section";
import IngredientsSection from "./widgets/ingredients/ingredients-section";
import RitualSection from "./widgets/ritual/ritual-section";
import PuritySection from "./widgets/purity/purity-section";
import BundleSection from "./widgets/bundle/bundle-section";
import ReviewsSection from "./widgets/reviews/reviews-section";
import FaqSection from "./widgets/faq/faq";

export default function PageContent() {
  return (
    <>
      <HeroSection />
      <div className="w-full bg-[#F3F6F4]">
        <ProductsSection />
        <div className="w-full max-w-360 h-full m-auto flex flex-col gap-16 px-3 py-12 sm-lap:max-w-full">
          <IngredientsSection />
          {/* <RitualSection /> */}
          {/* <PuritySection />
          <BundleSection /> */}
          <ReviewsSection />
          <FaqSection />
        </div>
      </div>
    </>
  );
}
