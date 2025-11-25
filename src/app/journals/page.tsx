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

  return (
    <main className="font-serif min-h-screen p-8">
      <JournalsHomePage volumes={volumes} />
    </main>
  );

  /*
  const { objects: journalArticles } = await cosmic.objects.find({
    type: "journal-articles", 
    props: "starting_page,ending_page,author,journal",
    sort: "-metadata.starting_page",
    "metadata.journal": volumes[0].id, 
  }); 
  
  const sortedArticles = [...journalArticles].sort(
    (a, b) =>
      parseInt(a.metadata.starting_page || "0") -
      parseInt(b.metadata.starting_page || "0")
  );
  
    return(
    <main>
      <JournalPage 
        volume = {volumes[0]}
        articles = {sortedArticles}
      />
    </main>
  ) 
  */ 
}
