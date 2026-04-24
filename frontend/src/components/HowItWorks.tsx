import { PlusCircle, MessageSquareText, Zap } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Capture Everything",
    description:
      "Instantly save YouTube videos, Tweets, articles, or your own raw ideas through a simple link or note.",
    icon: <PlusCircle className="h-8 w-8 text-emerald-600" />,
  },
  {
    number: "02",
    title: "Ask Your Brain",
    description:
      "Query your AI assistant using natural language. Find that vague memory or brainstorm new concepts instantly.",
    icon: <MessageSquareText className="h-8 w-8 text-emerald-600" />,
  },
  {
    number: "03",
    title: "Connect the Dots",
    description:
      "Let AI uncover hidden connections between your stored content, turning isolated notes into a cohesive knowledge web.",
    icon: <Zap className="h-8 w-8 text-emerald-600" />,
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-gray-50 py-24 px-4 sm:px-6 lg:px-8 font-mono">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            How it works?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative group p-8 rounded-2xl border border-gray-200 bg-white hover:shadow-xl transition-all duration-300 shadow-sm"
            >
              <div className="absolute -top-4 -right-4 w-12 h-12 font-mono flex items-center justify-center bg-emerald-500 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.4)] z-10 transition-transform group-hover:scale-110">
                {step.number}
              </div>

              <div className="mb-6 inline-flex items-center justify-center p-3 rounded-xl bg-emerald-50 border border-emerald-100">
                {step.icon}
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {step.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {step.description}
              </p>

              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-emerald-500/20 transition-colors pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
