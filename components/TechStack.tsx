import {
  siCplusplus, siCss, siExpress, siFastapi, siGit, siGithub, siGooglecolab,
  siHtml5, siJavascript, siMongodb, siNextdotjs, siNodedotjs, siNumpy,
  siOllama, siOpencv, siPandas, siPostgresql, siPython, siPytorch, siReact,
  siTensorflow, siTypescript,
} from "simple-icons";
import type { SimpleIcon } from "simple-icons";
import { skills } from "@/data/site";

const icons: Record<string, SimpleIcon> = {
  Python: siPython, "C++": siCplusplus, JavaScript: siJavascript, TypeScript: siTypescript,
  React: siReact, "Next.js": siNextdotjs, "Node.js": siNodedotjs, "Express.js": siExpress,
  FastAPI: siFastapi, HTML5: siHtml5, CSS3: siCss, PyTorch: siPytorch, TensorFlow: siTensorflow,
  NumPy: siNumpy, Pandas: siPandas, OpenCV: siOpencv, PostgreSQL: siPostgresql,
  MongoDB: siMongodb, Git: siGit, GitHub: siGithub,
  "Google Colab": siGooglecolab, Ollama: siOllama,
};

function Technology({ name }: { name: string }) {
  const icon = icons[name];
  return <li className="technology-item">
    {icon && <svg className="technology-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill={`#${icon.hex}`} d={icon.path} /></svg>}
    <span>{name}</span>
  </li>;
}

export default function TechStack() {
  return <div className="technology-groups">
    {skills.map((group) => <section className="technology-group" key={group.group}>
      <h3>{group.group}</h3>
      <ul>{group.items.map((name) => <Technology key={name} name={name} />)}</ul>
    </section>)}
  </div>;
}
