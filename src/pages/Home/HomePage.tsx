import CategorySection from "./sections/CategorySection";
import HeroSection from "./sections/HeroSection";
import FeaturedArticles from "./sections/FeaturedArticles";
import TrendingSection from "./sections/TrendingSection";
import OpinionSection from "./sections/OpinionSection";

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <FeaturedArticles />
      <CategorySection />
      <TrendingSection />
      <OpinionSection />
    </>
  );
};

export default HomePage;
