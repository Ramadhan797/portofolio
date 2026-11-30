import type { Project } from "@/content/projects";

const number = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2 });

export function ProjectDetails({ project }: { project: Project }) {
  const { parameters, features, evaluation } = project;
  return (
    <div className="project-details">
      {parameters && <section><h2>Parameter masukan</h2><ul className="tag-list">{parameters.map((item) => <li key={item}>{item}</li>)}</ul></section>}
      {features && <section><h2>Fitur utama</h2><ul className="feature-list">{features.map((item) => <li key={item}>{item}</li>)}</ul></section>}
      {evaluation && <section className="evaluation">
        <h2>Evaluasi model Decision Tree</h2>
        <p className="evaluation-result"><strong>{number.format(100 * evaluation.correct / evaluation.testing)}%</strong> akurasi pada data uji</p>
        <p>Model mengklasifikasikan tanaman dalam {evaluation.classes} kelas. Dari {number.format(evaluation.testing)} data uji, {number.format(evaluation.correct)} prediksi benar dan {evaluation.incorrect} keliru.</p>
        <dl><div><dt>Data latih</dt><dd>{number.format(evaluation.training)}</dd></div><div><dt>Data uji</dt><dd>{number.format(evaluation.testing)}</dd></div></dl>
      </section>}
    </div>
  );
}
