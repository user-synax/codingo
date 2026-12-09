import Link from "next/link";
import { LessonRunner } from "@/components/lesson/LessonRunner";

/* Public demo lesson — no signup, no backend. The exercises below are the
   first five of JS from Zero lesson 1 ("What is Code?"), copied from
   backend/src/seed/seed.ts so the demo is the real product, not a mock.
   LessonRunner's `demo` mode skips the authed progress save and ends with
   a signup CTA instead of /app navigation. Embedded on synax.me too. */

export const metadata = {
  title: "Free demo lesson: What is Code?",
  description:
    "Try a real Codingo lesson in your browser — multiple choice, fill-in-the-blank, predict the output, arranging blocks and writing code. No signup needed.",
};

const lesson = {
  _id: "demo-what-is-code",
  title: "What is Code?",
  xpReward: 10,
};

const exercises = [
  {
    _id: "demo-1",
    type: "multiple_choice",
    prompt: "What does console.log do?",
    content: { options: ["Saves a file", "Prints to output", "Creates a variable", "Deletes code"], correctIndex: 1 },
    solution: { correctIndex: 1 },
    explanation: "console.log prints to the console — our output panel.",
    hints: ["Look at the word log — like a diary."],
  },
  {
    _id: "demo-2",
    type: "fill_blank",
    prompt: "Complete to print Hello",
    content: { code: '___("Hello");', blank: "console.log", options: ["console.log", "print", "log", "write"] },
    solution: { answer: "console.log" },
    explanation: "In JS we use console.log to print.",
    hints: ["Starts with console."],
  },
  {
    _id: "demo-3",
    type: "predict_output",
    prompt: "What will this print?",
    content: { snippet: 'console.log("Hi");', options: ["Hi", "Hello", "hi", "error"] },
    solution: { answer: "Hi" },
    explanation: "It prints exactly what's inside quotes.",
    hints: ["Quotes matter."],
  },
  {
    _id: "demo-4",
    type: "arrange",
    prompt: "Order to run a program",
    content: { blocks: ["// 1. Write code", "// 2. Run it", "// 3. See output"] },
    solution: { order: [0, 1, 2] },
    explanation: "Write, then run, then see.",
    hints: ["You write before you run."],
  },
  {
    _id: "demo-5",
    type: "write_code",
    prompt: "Print Hello Codingo",
    content: { starterCode: 'console.log("___");', tests: [{ expected: "Hello Codingo" }] },
    solution: { code: 'console.log("Hello Codingo");' },
    explanation: "Put the text inside console.log quotes.",
    hints: ["Use quotes."],
  },
];

export default function DemoPage() {
  return (
    <main className="mx-auto w-full max-w-[900px] px-4 py-6 sm:py-10">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <span className="font-codingo-sans text-[13px] font-bold uppercase tracking-[0.04em] text-pencil-gray">
          Free demo · {lesson.title} · {exercises.length} exercises · No signup
        </span>
        <Link
          href="/signup"
          className="ml-auto inline-flex items-center gap-1.5 rounded-[12px] border-2 border-eager-green bg-eager-green px-3 py-1.5 font-codingo-sans text-[13px] font-bold text-paper-white transition-opacity hover:opacity-90"
        >
          Create free account
        </Link>
      </div>

      <LessonRunner lesson={lesson} exercises={exercises} demo />
    </main>
  );
}
