import { useState } from 'react'; 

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
    expanded: boolean 
}

export default function Journal({
    year, 
    title, 
    description, 
    topics, 
    authors, 
    filepath,
    expanded
}: JournalProps) {
    const [isExpanded, setIsExpanded] = useState(expanded);

    const handleExpansion = () => {
        setIsExpanded((prev) => !prev);
    };

    return(
        <article className="w-full shadow rounded-xl p-6">
            <button onClick={handleExpansion}>
                <header>
                    <button onClick={() => window.open("#", "_blank")}>
                        <h2 className="text-2xl font-semibold mb-2">
                            {year} Edition: {title}
                        </h2>
                    </button>
                </header>

                {isExpanded && 
                    <p className="text-sm text-gray-600 mb-4">{description}</p>
                }
            </button>
        </article>
    );
}