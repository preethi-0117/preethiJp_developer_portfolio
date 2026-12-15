
const skillGroups = [
  {
    title: "Languages",
    description: "Programming languages I work with",
    skills: ["JavaScript", "TypeScript", "Python"],
  },
  {
    title: "Frontend",
    description: "Technologies for building user interfaces",
    skills: [
      "HTML5",
      "CSS3",
      "React.js",
      "Tailwind CSS",
      "Redux",
      "Bootstrap",
      "Responsive Web Design",
    ],
  },
  {
    title: "Backend & Database",
    description: "Backend development and data management",
    skills: [
      "Node.js",
      "Express.js",
      "Flask",
      "AWS Serverless",
      "REST API Integration",
      "MySQL",
      "Amazon DynamoDB",
      "Firebase",
    ],
  },
  {
    title: "Tools & Workflow",
    description: "Tools I use to build and collaborate",
    skills: ["Git", "GitHub", "GitLab", "VS Code", "Figma"],
  },
];

function Skills() {
  return (
    <section className="skills section-padding" id="skills">
      <div className="section-shell">
        <div className="section-heading reveal">
          <div>
            <span className="eyebrow">MY TOOLKIT</span>
            <h2>
              Skills that bring
              <br />
              <span className="serif-accent">ideas to life.</span>
            </h2>
          </div>
          <p>
            The technologies and tools I use to create, improve and deliver
            web experiences.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <article className="skill-card reveal" key={group.title}>
              <div className="skill-card-heading">
                <span>0{index + 1}</span>
                <span className="skill-symbol">
                  {["✳", "⌘", "◈", "✦"][index]}
                </span>
              </div>

              <h3>{group.title}</h3>
              <p>{group.description}</p>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
