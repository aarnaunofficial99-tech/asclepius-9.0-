import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Eye, EyeOff } from "lucide-react";

export type TeamId = "team-a" | "team-b" | "team-c" | "team-d" | "team-e";
export type DifficultyLevel = "EASY" | "MEDIUM" | "HARD";
export type QuestionOption = 1 | 2;

export interface QuizQuestion {
  question: string;
  answer: string;
}

export interface TeamInfo {
  id: TeamId;
  name: string;
  title: string;
  questions: Record<DifficultyLevel, Record<QuestionOption, QuizQuestion>>;
}

export const TEAMS: TeamInfo[] = [
  {
    id: "team-a",
    name: "TEAM A",
    title: "Clinical Research & Diagnostics",
    questions: {
      EASY: {
        1: {
          question:
            "Which beta blocker possesses the highest degree of intrinsic sympathomimetric activity?",
          answer: "Pindolol",
        },
        2: {
          question:
            "Which bedside clinical triad characterizes cardiac tamponade?",
          answer:
            "Beck's triad: hypotension, muffled heart sounds, and jugular venous distension.",
        },
      },
      MEDIUM: {
        1: {
          question:
            "Characteristic inverted fir tree appearance in gelatin slab agar is diagnostic of which organism?",
          answer: "B. anthracis",
        },
        2: {
          question:
            "Which physical exam sign produces right lower quadrant pain upon palpation of the left lower quadrant in acute appendicitis?",
          answer: "Rovsing's sign.",
        },
      },
      HARD: {
        1: {
          question:
            "Name the syndrome with bilateral adrenal gland hemorrhage associated with N. meningitidis.",
          answer: "Waterhouse-Friderichsen Syndrome",
        },
        2: {
          question:
            "What are the multinucleated giant cells called which are seen in measles virus isolation?",
          answer: "Warthin - Finkeldey cells.",
        },
      },
    },
  },
  {
    id: "team-b",
    name: "TEAM B",
    title: "Molecular Biology & Genomics",
    questions: {
      EASY: {
        1: {
          question:
            "Which characteristic seen in bones and cartilages in case of homogentisic acid accumulation?",
          answer: "Ochronosis",
        },
        2: {
          question:
            "Which co-enzyme catalyses the transfer of an activated aldehyde group in transketolase reaction of the HMP shunt?",
          answer: "TPP",
        },
      },
      MEDIUM: {
        1: {
          question:
            "Which antipsychotic requires regular monitoring for agranulocytosis?",
          answer: "Clozapine",
        },
        2: {
          question: "What is the lipid accumulated in Tay-Sachs?",
          answer: "Ganglioside GM2",
        },
      },
      HARD: {
        1: {
          question:
            "A patient undergoes imaging for a suspected abnormal venous communication between the pterygoid venous plexus and cavernous sinus. The communication passes through a small, inconsistent foramen in the greater wing of the sphenoid. What structure traverses this foramen?",
          answer: "Sphenoidal emissary vein",
        },
        2: {
          question:
            "In CRISPR-Cas9 genome editing, which short conserved DNA sequence immediately downstream of the target site is strictly required for Cas9 cleavage?",
          answer: "Protospacer Adjacent Motif (PAM) sequence (e.g., 5'-NGG-3').",
        },
      },
    },
  },
  {
    id: "team-c",
    name: "TEAM C",
    title: "Surgical Precision & Anatomy",
    questions: {
      EASY: {
        1: {
          question:
            "Which cranial nerve exits the skull through the stylomastoid foramen and supplies the muscles of facial expression?",
          answer: "Cranial Nerve VII (Facial nerve).",
        },
        2: {
          question:
            "What anatomical borders form Hesselbach's triangle, the site of direct inguinal hernias?",
          answer:
            "Inferior epigastric vessels laterally, rectus abdominis medially, and the inguinal ligament inferiorly.",
        },
      },
      MEDIUM: {
        1: {
          question:
            "Hyperplastic glands lined by tall, columnar cells and a peripheral layer of basal cells is seen in?",
          answer: "BPH",
        },
        2: {
          question: "Where are Dutcher bodies seen?",
          answer:
            "Lymphoplasmacytic lymphoma or myeloma (also seen in other B-cell lymphomas)",
        },
      },
      HARD: {
        1: {
          question:
            "Infection by which organism is classically associated with terminal complement deficiency?",
          answer: "Neisseria",
        },
        2: {
          question:
            "Which area of the brain is the chief centre of all righting reflexes?",
          answer: "Red Nucleus of the brain",
        },
      },
    },
  },
  {
    id: "team-d",
    name: "TEAM D",
    title: "Public Health & Epidemiology",
    questions: {
      EASY: {
        1: {
          question:
            "Name the four hybrid muscles of the body and their nerve supply.",
          answer:
            "Brachialis: Musculocutaneous nerve (main motor supply) and radial nerve (proprioceptive fibers to the lateral part)\nAdductor magnus: Obturator nerve—specifically its posterior division—for the adductor part, and the tibial part of the sciatic nerve for the hamstring part\nPectineus: Femoral nerve (main supply) and obturator nerve (occasional/posterior fibers)\nFlexor digitorum profundus: Median nerve (anterior interosseous branch) for the lateral half, and ulnar nerve for the medial half",
        },
        2: {
          question: "Which gene is mutated in Peutz-Jeghers syndrome?",
          answer: "STK11 (LKB1).",
        },
      },
      MEDIUM: {
        1: {
          question:
            "What is the name of the tuberculous focus found in the brain cortex?",
          answer: "Rich's focus",
        },
        2: {
          question:
            "Which enzyme involved in thyroid hormone synthesis is inhibited by carbimazole?",
          answer: "Thyroid peroxidase",
        },
      },
      HARD: {
        1: {
          question:
            "Classification of neutrophils from N1 to N7 is by what system?",
          answer: "Cooke-Arneth count",
        },
        2: {
          question:
            "In which GN subendothelial waxy electron dense deposits are seen?",
          answer: "Type 3 MPGN/ C3 glomerulopathy",
        },
      },
    },
  },
  {
    id: "team-e",
    name: "TEAM E",
    title: "Medical Technology & Therapeutics",
    questions: {
      EASY: {
        1: {
          question:
            "A 70-year-old man faints while shaving. Pressure over his carotid sinus reproduces bradycardia and hypotension. Which cranial nerve carries the afferent impulses responsible for this reflex?",
          answer: "Glossopharyngeal nerve (CN IX).",
        },
        2: {
          question:
            "Which Brodmann's area are responsible for Broca's and Wernicke's area, respectively?",
          answer: "44 and 22 respectively",
        },
      },
      MEDIUM: {
        1: {
          question:
            "What is the earliest approximate time at which gross changes become apparent in MI?",
          answer: "12hrs to 24 hrs",
        },
        2: {
          question:
            "Which disease is caused by a deficiency of acid alpha glucosidase (lysosomal acid maltase)?",
          answer: "Pompe's disease",
        },
      },
      HARD: {
        1: {
          question:
            "Which antiepileptic drug acts primarily by inhibiting T-type calcium channels in thalamic neurons?",
          answer: "Ethosuximide",
        },
        2: {
          question:
            "Which sexually transmitted disease is characterized by the formation of stellate abscesses?",
          answer: "LGV",
        },
      },
    },
  },
];

interface TeamPageProps {
  team: TeamInfo;
  onBack: () => void;
  onSelectTeam: (teamId: TeamId) => void;
  onBookCall?: () => void;
}

const LEVELS: DifficultyLevel[] = ["EASY", "MEDIUM", "HARD"];
const OPTIONS: QuestionOption[] = [1, 2];

const TeamPage = ({
  team,
  onBack,
  onSelectTeam,
}: TeamPageProps) => {
  const [selectedLevel, setSelectedLevel] = useState<DifficultyLevel | null>(
    null
  );
  const [selectedOption, setSelectedOption] = useState<QuestionOption | null>(
    null
  );
  const [showAnswer, setShowAnswer] = useState(false);

  useEffect(() => {
    setSelectedLevel(null);
    setSelectedOption(null);
    setShowAnswer(false);
  }, [team.id]);

  const currentIndex = TEAMS.findIndex((t) => t.id === team.id);
  const prevTeam = TEAMS[(currentIndex - 1 + TEAMS.length) % TEAMS.length];
  const nextTeam = TEAMS[(currentIndex + 1) % TEAMS.length];

  const handleSelectLevel = (level: DifficultyLevel) => {
    setSelectedLevel(level);
    setSelectedOption(null);
    setShowAnswer(false);
  };

  const handleSelectOption = (option: QuestionOption) => {
    setSelectedOption(option);
    setShowAnswer(false);
  };

  const activeQuestion =
    selectedLevel && selectedOption
      ? team.questions[selectedLevel][selectedOption]
      : null;

  return (
    <section className="relative min-h-screen flex flex-col justify-between px-6 md:px-16 lg:px-24 pt-8 pb-14">
      {/* Top Bar */}
      <header className="relative z-10 flex items-center justify-between gap-8 max-w-6xl w-full mx-auto">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-body text-white/80 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Asclepius
        </button>

        <nav className="hidden md:flex items-center gap-6 text-xs font-body text-white/55">
          {TEAMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTeam(item.id)}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                item.id === team.id
                  ? "text-white font-medium underline underline-offset-4"
                  : "hover:text-white"
              }`}
            >
              {item.name}
            </button>
          ))}
        </nav>
      </header>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl w-full mx-auto my-auto py-16">
        <p className="font-heading font-medium uppercase text-[17px] text-white/80 tracking-wide mb-3">
          {team.name}
        </p>
        <h1 className="text-5xl md:text-7xl font-heading font-normal text-white tracking-tight leading-[0.94] mb-5 text-balance">
          Select a Level
        </h1>
        <p className="text-white/75 font-body font-light text-base md:text-lg max-w-2xl mb-10 leading-relaxed">
          All The Best!!
        </p>

        {/* Level Selection Buttons */}
        <div className="grid grid-cols-3 gap-4 sm:gap-6 max-w-xl border-y border-white/15 py-6 mb-10">
          {LEVELS.map((level) => {
            const isActive = selectedLevel === level;
            return (
              <button
                key={level}
                type="button"
                onClick={() => handleSelectLevel(level)}
                className={`rounded-full px-4 py-3 font-heading text-2xl md:text-3xl uppercase transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "bg-white text-black"
                    : "liquid-glass-strong text-white hover:bg-white/10"
                }`}
              >
                {level}
              </button>
            );
          })}
        </div>

        {/* Option Buttons (1 and 2) + Question Display */}
        {selectedLevel && (
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              {OPTIONS.map((opt) => {
                const isSelected = selectedOption === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSelectOption(opt)}
                    className={`rounded-full min-w-16 px-7 py-3 font-heading text-2xl transition-all cursor-pointer tabular-nums ${
                      isSelected
                        ? "bg-white text-black"
                        : "liquid-glass-strong text-white hover:bg-white/10"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {activeQuestion && (
              <div
                id={`${team.id}-${selectedLevel}-${selectedOption}`}
                className="border-t border-white/15 pt-6 max-w-3xl text-left"
              >
                <p className="text-white/55 font-body text-xs uppercase tracking-wide mb-3">
                  {team.name} · {selectedLevel} · Question {selectedOption}
                </p>
                <p className="text-white font-body font-normal text-lg md:text-xl leading-relaxed mb-6">
                  {activeQuestion.question}
                </p>

                <button
                  type="button"
                  onClick={() => setShowAnswer((prev) => !prev)}
                  className="liquid-glass-strong rounded-full px-5 py-2.5 text-xs font-medium text-white inline-flex items-center gap-2 hover:bg-white/10 transition-all font-body cursor-pointer"
                >
                  {showAnswer ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" />
                      Hide Answer
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" />
                      Reveal Answer
                    </>
                  )}
                </button>

                {showAnswer && (
                  <p className="mt-4 text-white/85 font-body font-light text-sm md:text-base leading-relaxed border-t border-white/10 pt-4 whitespace-pre-line">
                    {activeQuestion.answer}
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Team Switcher */}
      <div className="relative z-10 max-w-6xl w-full mx-auto pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onSelectTeam(prevTeam.id)}
          className="inline-flex items-center gap-2 text-xs font-body text-white/65 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {prevTeam.name}
        </button>

        <button
          type="button"
          onClick={() => onSelectTeam(nextTeam.id)}
          className="inline-flex items-center gap-2 text-xs font-body text-white/65 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {nextTeam.name}
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  );
};

export default TeamPage;
