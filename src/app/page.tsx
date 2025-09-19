export default function Page() {
  const futureAiSkills = [
    { title: "Artificial General Intelligence (AGI)", text: "AGI ke concepts aur research samajhna jo AI ko human-level banayenge." },
    { title: "Quantum AI", text: "Quantum computing ke sath AI ka integration future me fast problem-solving ke liye." },
    { title: "AI + Robotics", text: "Humanoid robots aur automation me AI ka role seekhna." },
    { title: "Edge AI", text: "AI ko directly devices (IoT, mobiles, sensors) par run karna." },
    { title: "AI in Healthcare", text: "Precision medicine, drug discovery aur smart diagnosis tools." },
    { title: "AI for Cybersecurity", text: "AI se hacking detect aur prevent karna ek zaroori skill banegi." },
    { title: "Creative AI", text: "Music, art aur content generation ke liye generative AI mastery." },
    { title: "AI Ethics & Policy", text: "Global AI regulations aur ethical frameworks ka knowledge." },
    { title: "AI + Climate Tech", text: "Climate change solutions aur renewable energy optimization." },
    { title: "Human-AI Collaboration", text: "Future me humans aur AI ek sath kaam karenge — iske liye soft skills + AI knowledge dono zaroori honge." }
  ];

  return (
    <main>
      <header>
        <h1>🚀 Future AI Skills</h1>
        <p>Wo skills jo agle 5-10 saalon me sabse zyada demand me hongi</p>
      </header>

      <section className="cards">
        {futureAiSkills.map((skill, index) => (
          <article key={index} className="card">
            <h2>{skill.title}</h2>
            <p>{skill.text}</p>
          </article>
        ))}
      </section>

      <footer>
        <p>© 2025 Future AI Learning Hub</p>
      </footer>
    </main>
  );
}
