"use client";

import { Volume, JournalArticle } from "../../../components/journals/JournalsGrid";
import cosmic from "@/cosmic/client"; 
import Link from "next/link";
import { useParams } from "next/navigation"

interface journalPageProps {
    volume: Volume, 
    articles: JournalArticle[]
}

export default async function JournalPage() {
    const { slug } = useParams<{slug: string}>(); 
    const volume = await cosmic.objects.findOne({slug: slug}); 

    const { objects: unsortedArticles } = await cosmic.objects.find({
        type: "journal-articles", 
        props: "starting_page,ending_page,author,journal",
        sort: "-metadata.starting_page",
        "metadata.journal": volume.id, 
    }); 
  
    const articles = [...unsortedArticles].sort(
        (a, b) =>
        parseInt(a.metadata.starting_page || "0") -
        parseInt(b.metadata.starting_page || "0")
    );

    const handleDownload = () => {
        const pdfUrl = volume.metadata.pdf?.url;
        if (!pdfUrl) {
            console.error("PDF URL is missing");
            return;
        }
    }

    return (
        <div className="flex min-w-screen justify-center">
            <div className="px-20 py-10 w-[80%]">
                <header className="flex-auto">
                    <div className="flex pb-4 items-center space-x-2 text-secondary 
                        text-sm">
                    <Link href="/">A PRIORI</Link>
                    <span>&gt;</span>
                    <Link href="/journals">VOLUMES</Link>
                    </div>

                    <div className="flex items-end justify-between pb-5">
                        <div>
                            <h1 className="text-foreground text-3xl font-bold font-serif">
                                Volume {volume.metadata.volume}</h1>
                            <p className="text-sm text-secondary">A PRIORI: THE BROWN UNIVERSITY JOURNAL OF PHILOSOPHY</p>
                            <p className="font-sans text-sm text-secondary pt-1">({volume.metadata.publication_year})</p>
                            { /* to fix: unsure of what link to put here*/}
                            <div className="flex items-center">
                                <Link href="/journals">
                                    <p className="text-secondary pr-1 pt-1 font-sans text-sm">https://www.brownapriori.org/journals/${volume.slug}</p>
                                </Link>
                                { /* to add: functionality */}
                                <button>
                                    <svg height="18px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <g id="SVGRepo_bgCarrier" stroke-width="0"/>
                                        <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"/>
                                        <g id="SVGRepo_iconCarrier"> <path d="M6 11C6 8.17157 6 6.75736 6.87868 5.87868C7.75736 5 9.17157 5 12 5H15C17.8284 5 19.2426 5 20.1213 5.87868C21 6.75736 21 8.17157 21 11V16C21 18.8284 21 20.2426 20.1213 21.1213C19.2426 22 17.8284 22 15 22H12C9.17157 22 7.75736 22 6.87868 21.1213C6 20.2426 6 18.8284 6 16V11Z" stroke="#1C274C" stroke-width="1.5"/> <path d="M6 19C4.34315 19 3 17.6569 3 16V10C3 6.22876 3 4.34315 4.17157 3.17157C5.34315 2 7.22876 2 11 2H15C16.6569 2 18 3.34315 18 5" stroke="#1C274C" stroke-width="1.5"/> </g>
                                    </svg>
                                </button>
                            </div>
                        </div>  

                        <div className="flex items-center">
                            <button>
                                <div className="flex pr-2">
                                    <svg id="Layer_1" xmlns="http://www.w3.org/2000/svg" width="18px" viewBox="0 0 100 100">
                                    <g id="SVGRepo_bgCarrier" stroke-width="0"/>
                                    <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"/>
                                    <g id="SVGRepo_iconCarrier"> <g> <path d="M33.934,54.458l30.822,27.938c0.383,0.348,0.864,0.519,1.344,0.519c0.545,0,1.087-0.222,1.482-0.657 c0.741-0.818,0.68-2.083-0.139-2.824L37.801,52.564L64.67,22.921c0.742-0.818,0.68-2.083-0.139-2.824 c-0.817-0.742-2.082-0.679-2.824,0.139L33.768,51.059c-0.439,0.485-0.59,1.126-0.475,1.723 C33.234,53.39,33.446,54.017,33.934,54.458z"/> </g> </g>
                                </svg>
                                <Link href="/journals">
                                    <p className="text-sm font-sans">Previous Volume</p>
                                </Link>
                                </div>
                            </button>
                            <p className="pr-2"> | </p>
                            <button className="pr-3">
                                <div className="flex">
                                    <Link href="/journals">
                                        <p className="text-sm font-sans">Next Volume</p>
                                    </Link>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18px" viewBox="0 0 100 100">
                                        <g transform="translate(100,0) scale(-1,1)">
                                            <path d="M33.934,54.458l30.822,27.938c0.383,0.348,0.864,0.519,1.344,0.519
                                            c0.545,0,1.087-0.222,1.482-0.657c0.741-0.818,0.68-2.083-0.139-2.824
                                            L37.801,52.564L64.67,22.921c0.742-0.818,0.68-2.083-0.139-2.824
                                            c-0.817-0.742-2.082-0.679-2.824,0.139L33.768,51.059
                                            c-0.439,0.485-0.59,1.126-0.475,1.723
                                            C33.234,53.39,33.446,54.017,33.934,54.458z"></path>
                                        </g>
                                    </svg>
                                </div>
                            </button>

                            {volume.metadata.pdf && (
                                <button onClick={() => handleDownload()}>
                                    <div className="flex py-1 px-3 bg-primary-bright">
                                        <svg fill="white" width="18px" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M12.5535 16.5061C12.4114 16.6615 12.2106 16.75 12 16.75C11.7894 16.75 11.5886 16.6615 11.4465 16.5061L7.44648 12.1311C7.16698 11.8254 7.18822 11.351 7.49392 11.0715C7.79963 10.792 8.27402 10.8132 8.55352 11.1189L11.25 14.0682V3C11.25 2.58579 11.5858 2.25 12 2.25C12.4142 2.25 12.75 2.58579 12.75 3V14.0682L15.4465 11.1189C15.726 10.8132 16.2004 10.792 16.5061 11.0715C16.8118 11.351 16.833 11.8254 16.5535 12.1311L12.5535 16.5061Z"/>
                                            <path d="M3.75 15C3.75 14.5858 3.41422 14.25 3 14.25C2.58579 14.25 2.25 14.5858 2.25 15V15.0549C2.24998 16.4225 2.24996 17.5248 2.36652 18.3918C2.48754 19.2919 2.74643 20.0497 3.34835 20.6516C3.95027 21.2536 4.70814 21.5125 5.60825 21.6335C6.47522 21.75 7.57754 21.75 8.94513 21.75H15.0549C16.4225 21.75 17.5248 21.75 18.3918 21.6335C19.2919 21.5125 20.0497 21.2536 20.6517 20.6516C21.2536 20.0497 21.5125 19.2919 21.6335 18.3918C21.75 17.5248 21.75 16.4225 21.75 15.0549V15C21.75 14.5858 21.4142 14.25 21 14.25C20.5858 14.25 20.25 14.5858 20.25 15C20.25 16.4354 20.2484 17.4365 20.1469 18.1919C20.0482 18.9257 19.8678 19.3142 19.591 19.591C19.3142 19.8678 18.9257 20.0482 18.1919 20.1469C17.4365 20.2484 16.4354 20.25 15 20.25H9C7.56459 20.25 6.56347 20.2484 5.80812 20.1469C5.07435 20.0482 4.68577 19.8678 4.40901 19.591C4.13225 19.3142 3.9518 18.9257 3.85315 18.1919C3.75159 17.4365 3.75 16.4354 3.75 15Z"/>
                                        </svg>
                                        <p className="px-2 font-sans text-white font-medium text-sm">Download</p>
                                    </div>
                                </button>

                            )}
                        </div> 
                    </div>
                </header>

                <div className="flex justify-between">
                    <div className="w-[40%]">
                        <hr className="pb-5 border-divider border-t-2"></hr>
                        <h2 className="text-xl">Table of Contents</h2>
                        { articles.map(article => (<JournalArticleBlock {...article}/>)) }
                    </div>

                    <div className="bg-red-300 w-[50%]">
                        {volume.metadata.pdf?.url && (
                        <iframe 
                            className="w-full h-screen"
                            src={volume.metadata.pdf.url+"#zoom=page-width"}></iframe>
                        )}
                        
                    </div>
                </div>
            </div>
        </div>
    );
}

function JournalArticleBlock(article: JournalArticle) {
    return(
        <div className="flex-start pb-2">
            <p>
                <span className="text-sm font-sans pr-1">
                    {article.title}
                </span>
                <span className="text-xs font-sans text-secondary">
                    (pp. {article.metadata.starting_page || "?"}—{article.metadata.ending_page || "?"})
                </span>
            </p>
            <p className="text-xs font-sans text-secondary">{article.metadata.author || "Unknown"}</p>
        </div>
    )
}; 