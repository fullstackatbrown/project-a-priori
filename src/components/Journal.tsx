type topic = "aesthetics" | "epistemology" | "ethics" | "logic" | "metaphysics"; 

interface Journal {
    publication_year: number, 
    title: string, 
    topics: topic[],
    authors: string[],
    filepath: string
}