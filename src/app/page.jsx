import AboutCompany from "@/Component/AboutCompany";
import AirPortRide from "@/Component/AirPortRide";
import RentalFleet from "@/Component/RentalFleet";
import Hero from "@/Component/Hero";
import TripPlan from "@/Component/TripPlan";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <TripPlan />
      <RentalFleet />
      <AboutCompany />
      <AirPortRide />
    </div>
  );
}
