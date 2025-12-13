import Image from "next/image";
import { IProject } from "../../types";

export default function ProjectCard({ project }: { project: IProject }) {
  const summaryColor = project.summary.toLowerCase().includes("web")
    ? "text-sky-400"
    : project.summary.toLowerCase().includes("app")
    ? "text-green-400"
    : project.summary.toLowerCase().includes("ui/ux")
    ? "text-purple-400"
    : project.summary.toLowerCase().includes("bot")
    ? "text-indigo-400"
    : "text-slate-400";

  return (
    <div className="bg-gray-800 p-4 rounded-2xl flex items-center justify-between border border-gray-700">
      <div className="flex items-center gap-4">
        {/* Icon Container: bg-teal-500 (approximates #20c2a7) */}
        <div className="bg-teal-500 p-3 rounded-lg">
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M13 10V3L4 14h7v7l9-11h-7z"
            ></path>
          </svg>
        </div>
        <div>
          <h4 className="font-bold text-lg text-white">{project.title}</h4>
          {/* Summary Text: text-sky-400 (approximates #38bdf8) */}
          <p className={`text-xs uppercase font-semibold text-sky-400`}>
            {project.summary}
          </p>
        </div>
      </div>
      
      {/* Metrics Section */}
      {project.stats && (
        <div className="flex flex-wrap gap-5">
          {project.stats.map((stat, index) => {
            const isReducedLatency = stat.toLowerCase().includes("latency");
            const statColor = isReducedLatency ? 'text-sky-400' : 'text-green-400';
            const iconPath = isReducedLatency ? "M5 13l4 4L19 7" : "M13 7l5 5m0 0l-5 5m5-5H6"; 

            return (
              <span key={index} className={`flex items-center text-sm ${statColor}`}>
                <svg
                  className="w-4 h-4 mr-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d={iconPath}
                  ></path>
                </svg>
                {stat}
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
}