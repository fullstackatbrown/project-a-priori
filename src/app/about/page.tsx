import MissionSection from "@/components/about/MissionSection";
import ContactInfo from "@/components/about/ContactInfo";
import cosmic from "@/cosmic/client";

export default async function About() {
  const { objects: mission } = await cosmic.objects.find({
    type: "mission",
    limit: 100,
    props: "slug,title,metadata,type",
    sort: "-metadata.date",
  });


  const { objects: contactinfo } = await cosmic.objects.find({
    type: "contact-info",
    limit: 100,
    props: "slug,title,metadata,type",
    sort: "-metadata.date",
  });


  console.log(contactinfo[0].metadata);
  return (
    <div className="font-serif items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
        <MissionSection metadata={mission[0].metadata}/>
        <ContactInfo metadata = {contactinfo[0].metadata}/>
    </div>
  );
}
