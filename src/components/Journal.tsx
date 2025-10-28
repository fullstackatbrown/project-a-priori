export enum JournalTopic {
    Aesthetics,
     Epistemology,
     Ethics,
     Logic,
     Metaphysics
};

interface JournalProps {
    year: number, 
    title: string, 
    description: string, 
    topics: JournalTopic[],
    authors: string[],
    filepath: string, 
    featured: boolean, 
    expanded: boolean
}

export default function Journal({
    year, 
    title, 
    description, 
    topics, 
    authors, 
    filepath, 
    featured,
    expanded
}: JournalProps) {
    return(
        <article className="w-full shadow rounded-xl p-6">
            <header>
                <button onClick={() => window.open("#", "_blank")}>
                    <h2 className="text-2xl font-semibold mb-2">
                        {year} Edition: {title}
                    </h2>
                </button>
            </header>
        </article>
    );
}