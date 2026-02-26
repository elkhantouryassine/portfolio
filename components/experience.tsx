import { RESUME_DATA } from "../constants";

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-12">
          Experience
        </h2>

        <div className="space-y-10">
          {RESUME_DATA.experience?.map((exp, index) => (
            <div
              key={index}
              className="p-6 border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition"
            >
              <h3 className="text-xl font-semibold text-primary">
                {exp.position}
              </h3>

              <p className="text-slate-600 font-medium">
                {exp.company} — <span className="text-slate-500">{exp.period}</span>
              </p>

              <p className="mt-3 text-slate-600 leading-relaxed">
                {exp.description}
              </p>
              <p className="mt-3 text-slate-600 leading-relaxed">
                {exp.frontend}
              </p>
              <p className="mt-3 text-slate-600 leading-relaxed">
                {exp.backend}
              </p>
              <p className="mt-3 text-slate-600 leading-relaxed">
                {exp.database}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
