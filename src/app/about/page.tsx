import MissionSection from "@/components/about/MissionSection";
import ContactInfo from "@/components/about/ContactInfo";

export default function About() {
  return (
    <div className="font-serif items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
        <MissionSection />
        <ContactInfo />
    </div>
  );
}
