// src/app/journals/page.tsx
import cosmic from "@/cosmic/client";
import JournalsHomePage from "@/components/journals/JournalsGrid";
import JournalPage from "@/components/journals/JournalPage";

export default async function Journals() {
  const { objects: volumes } = await cosmic.objects.find({
    type: "journals",
    limit: 100,
    props: "slug,title,metadata,type",
    sort: "-metadata.date",
  });

  console.log(volumes[0].metadata);
  return (
    <main className="font-serif min-h-screen bg-white text-gray-900 p-8">
      <JournalsHomePage volumes={volumes} />
    </main>
  );

  /* for viewing the template for each individual journal article: see commit
    comments for things that need to be changed
    return(
    <main>
      <JournalPage {...volumes[0]}/>
    </main>
  ) */ 
}
