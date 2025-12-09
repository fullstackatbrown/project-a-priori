"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import PaperDetail from "../../../components/paper/PaperDetail";
import { Paper } from "../../../types/paper";

export default function PaperPage() {
  const params = useParams();
  const paperSlug = params.id as string;
  const [paper, setPaper] = useState<Paper | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPaper = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/papers/${paperSlug}`);

        if (!response.ok) {
          if (response.status === 404) {
            setError("Paper not found");
          } else {
            throw new Error("Failed to fetch paper");
          }
          return;
        }

        const data = await response.json();
        console.log("data", data);
        setPaper(data.paper);
        console.log("paper", data.paper);
      } catch (err) {
        console.error("Error fetching paper:", err);
        setError("Failed to load paper");
      } finally {
        setLoading(false);
      }
    };

    if (paperSlug) {
      fetchPaper();
    }
  }, [paperSlug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-bright"></div>
      </div>
    );
  }

  if (error || !paper) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">
            {error || "Paper Not Found"}
          </h1>
          <p className="text-foreground mb-4">
            {error === "Paper not found"
              ? "The paper you're looking for doesn't exist."
              : "There was an error loading the paper."}
          </p>
          <a
            href="/papers"
            className="text-primary-bright hover:text-primary-light font-medium"
          >
            ← Back to Papers
          </a>
        </div>
      </div>
    );
  }

  return <PaperDetail paper={paper} />;
}
