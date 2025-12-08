"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import PaperDetail from "../../../components/paper/PaperDetail";
import { Paper } from "../../../types/paper";

// Sample paper data (in a real app, this would come from an API or database)
// const samplePapers: Paper[] = [
//   {
//     id: "1",
//     title: "The Epistemological Foundations of A Priori Knowledge",
//     author: "Dr. Sarah Chen",
//     abstract:
//       "This paper explores the philosophical foundations of a priori knowledge, examining how certain truths can be known independently of experience. We analyze the traditional rationalist approach and consider contemporary challenges to the notion of synthetic a priori judgments.",
//     content:
//       "The question of a priori knowledge has been central to epistemology since the time of Kant. A priori knowledge is typically characterized as knowledge that is independent of experience, yet this characterization raises numerous philosophical puzzles. [1] The traditional distinction between analytic and synthetic judgments, as proposed by Kant, provides a framework for understanding a priori knowledge. [2] However, contemporary philosophers have questioned whether this distinction can be maintained in light of modern developments in logic and mathematics. [3] In this paper, we will examine the current state of the debate and propose a modified account of a priori knowledge that addresses these contemporary challenges. [4]",
//     footnotes: [
//       {
//         id: 1,
//         content:
//           "Kant, Immanuel. Critique of Pure Reason. Translated by Norman Kemp Smith. London: Macmillan, 1929, B1-B10.",
//       },
//       {
//         id: 2,
//         content:
//           "For a detailed analysis of Kant's distinction, see Strawson, P.F. The Bounds of Sense. London: Methuen, 1966, pp. 45-78.",
//       },
//       {
//         id: 3,
//         content:
//           "Quine, W.V.O. 'Two Dogmas of Empiricism.' The Philosophical Review 60, no. 1 (1951): 20-43.",
//       },
//       {
//         id: 4,
//         content:
//           "This modified account draws heavily on the work of BonJour, Laurence. In Defense of Pure Reason. Cambridge: Cambridge University Press, 1998.",
//       },
//     ],
//     publishedDate: "March 15, 2024",
//     thumbnail:
//       "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
//     tags: ["Epistemology", "A Priori Knowledge", "Kant", "Philosophy"],
//   },
//   {
//     id: "2",
//     title: "Mathematical Intuition and the A Priori",
//     author: "Prof. Michael Rodriguez",
//     abstract:
//       "This article investigates the relationship between mathematical intuition and a priori knowledge. We argue that mathematical truths provide the clearest examples of a priori knowledge and examine how mathematical intuition functions as a source of such knowledge.",
//     content:
//       "Mathematics has long been considered the paradigmatic example of a priori knowledge. Mathematical truths appear to be necessary, universal, and knowable independently of experience. [1] The question of how we come to know mathematical truths has puzzled philosophers for centuries. [2] Some have argued that mathematical knowledge is based on pure intuition, while others have claimed that it is derived from logical principles. [3] In this paper, we will explore the nature of mathematical intuition and its role in mathematical knowledge. [4] We will argue that mathematical intuition provides a direct, non-inferential route to mathematical truth that is both reliable and a priori. [5]",
//     footnotes: [
//       {
//         id: 1,
//         content:
//           "Descartes, René. Meditations on First Philosophy. Translated by John Cottingham. Cambridge: Cambridge University Press, 1996, Meditation V.",
//       },
//       {
//         id: 2,
//         content:
//           "For a comprehensive overview of this debate, see Shapiro, Stewart. Thinking About Mathematics. Oxford: Oxford University Press, 2000.",
//       },
//       {
//         id: 3,
//         content:
//           "See Frege, Gottlob. The Foundations of Arithmetic. Translated by J.L. Austin. Evanston: Northwestern University Press, 1980.",
//       },
//       {
//         id: 4,
//         content:
//           "The concept of mathematical intuition has been developed in various ways. See Parsons, Charles. Mathematical Thought and Its Objects. Cambridge: Cambridge University Press, 2008.",
//       },
//       {
//         id: 5,
//         content:
//           "This view is defended in detail in Chudnoff, Elijah. Intuition. Oxford: Oxford University Press, 2013.",
//       },
//     ],
//     publishedDate: "February 28, 2024",
//     thumbnail:
//       "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
//     tags: ["Mathematics", "Intuition", "A Priori", "Logic"],
//     images: [
//       {
//         id: "math-1",
//         url: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
//         alt: "Mathematical equations on blackboard",
//         caption:
//           "Mathematical equations illustrating the relationship between intuition and formal proof",
//       },
//     ],
//   },
//   {
//     id: "3",
//     title: "The Problem of Synthetic A Priori Knowledge",
//     author: "Dr. Emily Watson",
//     abstract:
//       "This paper addresses one of the most challenging problems in epistemology: the possibility of synthetic a priori knowledge. We examine Kant's original formulation of the problem and consider various contemporary responses to it.",
//     content:
//       "The problem of synthetic a priori knowledge represents one of the most enduring challenges in philosophy. [1] Kant famously claimed that mathematics and natural science contain synthetic a priori judgments, but this claim has been met with considerable skepticism. [2] The challenge is to explain how we can have knowledge that is both synthetic (informative) and a priori (independent of experience). [3] In this paper, we will examine several contemporary approaches to this problem, including those of Kripke, Putnam, and others. [4] We will argue that while the traditional Kantian account faces serious difficulties, a modified version of the synthetic a priori remains defensible. [5]",
//     footnotes: [
//       {
//         id: 1,
//         content: "Kant, Immanuel. Critique of Pure Reason, B14-B15.",
//       },
//       {
//         id: 2,
//         content:
//           "For a critical assessment, see Ayer, A.J. Language, Truth and Logic. London: Victor Gollancz, 1936, Chapter 4.",
//       },
//       {
//         id: 3,
//         content:
//           "The distinction between analytic and synthetic judgments is discussed in detail in Quine, W.V.O. 'Two Dogmas of Empiricism.'",
//       },
//       {
//         id: 4,
//         content:
//           "See Kripke, Saul. Naming and Necessity. Cambridge, MA: Harvard University Press, 1980, and Putnam, Hilary. 'The Analytic and the Synthetic.' In Mind, Language and Reality. Cambridge: Cambridge University Press, 1975.",
//       },
//       {
//         id: 5,
//         content:
//           "This modified account is developed in detail in Casullo, Albert. A Priori Justification. Oxford: Oxford University Press, 2003.",
//       },
//     ],
//     publishedDate: "January 12, 2024",
//     thumbnail:
//       "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
//     tags: [
//       "Synthetic A Priori",
//       "Kant",
//       "Epistemology",
//       "Contemporary Philosophy",
//     ],
//     updatedDate: "January 20, 2024",
//   },
//   {
//     id: "4",
//     title: "The Nature of Consciousness and A Priori Knowledge",
//     author: "Dr. Marcus Thompson",
//     abstract:
//       "This paper explores the relationship between consciousness and a priori knowledge, arguing that certain forms of conscious experience provide direct access to a priori truths. We examine the role of introspection and phenomenal consciousness in grounding knowledge that is independent of empirical observation.",
//     content:
//       "The question of how consciousness relates to a priori knowledge has been a central concern in contemporary philosophy of mind. [1] Traditional accounts of a priori knowledge have often focused on logical and mathematical truths, but recent work has suggested that consciousness itself may be a source of a priori knowledge. [2] In this paper, we will examine the nature of conscious experience and its epistemic significance. [3] We will argue that certain aspects of conscious experience provide direct, non-inferential access to truths about the nature of mind and reality. [4] This view challenges traditional empiricist accounts of knowledge while offering a new perspective on the a priori. [5]",
//     footnotes: [
//       {
//         id: 1,
//         content:
//           "Chalmers, David. The Conscious Mind. Oxford: Oxford University Press, 1996, pp. 1-50.",
//       },
//       {
//         id: 2,
//         content:
//           "See Nagel, Thomas. 'What is it like to be a bat?' The Philosophical Review 83, no. 4 (1974): 435-450.",
//       },
//       {
//         id: 3,
//         content:
//           "For a comprehensive overview, see Kriegel, Uriah. The Varieties of Consciousness. Oxford: Oxford University Press, 2015.",
//       },
//       {
//         id: 4,
//         content:
//           "This view is developed in detail in Horgan, Terence and Tienson, John. 'The Intentionality of Phenomenology and the Phenomenology of Intentionality.' In Philosophy of Mind: Classical and Contemporary Readings, edited by David Chalmers. Oxford: Oxford University Press, 2002.",
//       },
//       {
//         id: 5,
//         content:
//           "For critical discussion, see Block, Ned. 'Consciousness and Access.' Proceedings of the Aristotelian Society 108, no. 1 (2008): 289-317.",
//       },
//     ],
//     publishedDate: "December 8, 2023",
//     thumbnail:
//       "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
//     tags: ["Consciousness", "Philosophy of Mind", "A Priori", "Phenomenology"],
//     images: [
//       {
//         id: "consciousness-1",
//         url: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
//         alt: "Abstract representation of consciousness and neural networks",
//         caption:
//           "Visual representation of the complex relationship between consciousness and knowledge",
//       },
//     ],
//   },
//   {
//     id: "5",
//     title: "The A Priori in Natural Science",
//     author: "Dr. James Wilson",
//     abstract:
//       "This paper examines the role of a priori knowledge in natural science, challenging the traditional view that scientific knowledge is purely empirical. We explore how certain principles and laws in physics and biology may be known independently of experience.",
//     content:
//       "The relationship between a priori knowledge and natural science has been a subject of ongoing debate. [1] While it is commonly assumed that scientific knowledge is empirical, there are reasons to think that certain scientific principles are known a priori. [2] In this paper, we will examine several examples from physics and biology where a priori reasoning plays a crucial role. [3] We will consider the status of conservation laws, symmetry principles, and fundamental constants in physics, as well as the role of mathematical reasoning in biological theory. [4] Our analysis suggests that a priori knowledge is more central to natural science than is commonly recognized. [5]",
//     footnotes: [
//       {
//         id: 1,
//         content:
//           "Popper, Karl. The Logic of Scientific Discovery. London: Routledge, 1959, pp. 1-50.",
//       },
//       {
//         id: 2,
//         content:
//           "For a defense of a priori elements in science, see Friedman, Michael. Dynamics of Reason. Stanford: CSLI Publications, 2001.",
//       },
//       {
//         id: 3,
//         content:
//           "A detailed analysis can be found in Lange, Marc. Laws and Lawmakers. Oxford: Oxford University Press, 2009.",
//       },
//       {
//         id: 4,
//         content:
//           "See Wigner, Eugene. 'The Unreasonable Effectiveness of Mathematics in the Natural Sciences.' Communications in Pure and Applied Mathematics 13, no. 1 (1960): 1-14.",
//       },
//       {
//         id: 5,
//         content:
//           "This view is developed in detail in Kitcher, Philip. The Nature of Mathematical Knowledge. Oxford: Oxford University Press, 1983.",
//       },
//     ],
//     publishedDate: "October 15, 2023",
//     thumbnail:
//       "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
//     tags: ["Philosophy of Science", "Physics", "Biology", "A Priori"],
//     images: [
//       {
//         id: "science-1",
//         url: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
//         alt: "Scientific equations and laboratory equipment",
//         caption:
//           "The intersection of mathematical reasoning and empirical observation in natural science",
//       },
//       {
//         id: "science-2",
//         url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
//         alt: "Molecular structure and scientific diagrams",
//         caption:
//           "Fundamental principles that may be known independently of experience",
//       },
//     ],
//   },
//   {
//     id: "6",
//     title: "Moral Knowledge and the A Priori",
//     author: "Prof. Elena Vasquez",
//     abstract:
//       "This article investigates whether moral knowledge can be a priori, examining various accounts of moral epistemology and their implications for our understanding of ethical truth. We consider both rationalist and intuitionist approaches to moral knowledge.",
//     content:
//       "The possibility of a priori moral knowledge has been one of the most contentious issues in moral philosophy. [1] While some philosophers have argued that moral truths are knowable independently of experience, others have claimed that all moral knowledge is empirical. [2] In this paper, we will examine several approaches to moral epistemology, including rational intuitionism, moral sense theory, and constructivism. [3] We will argue that certain moral truths are indeed knowable a priori, though not in the same way as mathematical or logical truths. [4] This view has important implications for our understanding of moral objectivity and the nature of ethical reasoning. [5]",
//     footnotes: [
//       {
//         id: 1,
//         content:
//           "Ross, W.D. The Right and the Good. Oxford: Clarendon Press, 1930, pp. 20-30.",
//       },
//       {
//         id: 2,
//         content:
//           "For a defense of moral empiricism, see Harman, Gilbert. The Nature of Morality. Oxford: Oxford University Press, 1977.",
//       },
//       {
//         id: 3,
//         content:
//           "A comprehensive survey can be found in Shafer-Landau, Russ. Moral Realism: A Defence. Oxford: Oxford University Press, 2003.",
//       },
//       {
//         id: 4,
//         content:
//           "This position is defended in Audi, Robert. The Good in the Right. Princeton: Princeton University Press, 2004.",
//       },
//       {
//         id: 5,
//         content:
//           "For critical discussion, see Sinnott-Armstrong, Walter. Moral Skepticisms. Oxford: Oxford University Press, 2006.",
//       },
//     ],
//     publishedDate: "November 22, 2023",
//     thumbnail:
//       "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
//     tags: ["Moral Philosophy", "Ethics", "A Priori", "Moral Epistemology"],
//   },
//   {
//     id: "7",
//     title: "Language, Logic, and A Priori Knowledge",
//     author: "Dr. Anna Kowalski",
//     abstract:
//       "This article explores the relationship between language, logical form, and a priori knowledge, examining how linguistic competence may provide access to truths that are independent of experience. We consider both formal and natural language approaches to this question.",
//     content:
//       "The connection between language and a priori knowledge has been a central theme in analytic philosophy. [1] Some philosophers have argued that linguistic competence itself provides access to a priori truths about meaning, reference, and logical form. [2] In this paper, we will examine several approaches to this question, including Chomsky's linguistic theory, Davidson's truth-theoretic semantics, and various formal semantic theories. [3] We will argue that certain aspects of linguistic knowledge are indeed a priori, though not in the traditional sense. [4] This view has important implications for our understanding of the relationship between language and thought. [5]",
//     footnotes: [
//       {
//         id: 1,
//         content:
//           "Frege, Gottlob. 'On Sense and Reference.' In Translations from the Philosophical Writings of Gottlob Frege, edited by Peter Geach and Max Black. Oxford: Blackwell, 1952.",
//       },
//       {
//         id: 2,
//         content:
//           "Chomsky, Noam. Knowledge of Language. New York: Praeger, 1986, pp. 1-100.",
//       },
//       {
//         id: 3,
//         content:
//           "Davidson, Donald. 'Truth and Meaning.' Synthese 17, no. 3 (1967): 304-323.",
//       },
//       {
//         id: 4,
//         content:
//           "This position is developed in detail in Higginbotham, James. 'On Semantics.' Linguistic Inquiry 16, no. 4 (1985): 547-593.",
//       },
//       {
//         id: 5,
//         content:
//           "For critical discussion, see Fodor, Jerry. The Language of Thought. Cambridge, MA: Harvard University Press, 1975.",
//       },
//     ],
//     publishedDate: "September 3, 2023",
//     thumbnail:
//       "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
//     tags: ["Philosophy of Language", "Linguistics", "Logic", "A Priori"],
//     updatedDate: "September 10, 2023",
//   },
// ];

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
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !paper) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            {error || "Paper Not Found"}
          </h1>
          <p className="text-gray-600 mb-4">
            {error === "Paper not found"
              ? "The paper you're looking for doesn't exist."
              : "There was an error loading the paper."}
          </p>
          <a
            href="/papers"
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            ← Back to Papers
          </a>
        </div>
      </div>
    );
  }

  return <PaperDetail paper={paper} />;
}
