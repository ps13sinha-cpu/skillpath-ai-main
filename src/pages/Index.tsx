import { useNavigate } from "react-router-dom";
import HeroSection from "@/components/HeroSection";

const Index = () => {
  const navigate = useNavigate();

  return <HeroSection onGetStarted={() => navigate("/login")} />;
};

export default Index;
