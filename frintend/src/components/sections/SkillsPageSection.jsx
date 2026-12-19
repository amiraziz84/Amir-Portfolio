import { usePortfolio } from '../../hooks/usePortfolio'
import AdditionalSkillChip from '../cards/AdditionalSkillChip'
import LearningCard from '../cards/LearningCard'
import SkillCard from '../cards/SkillCard'

function SkillsPageSection() {
  const { additionalSkills, skills } = usePortfolio()

  return (
    <section id="skills" className="scroll-mt-24 space-y-8 py-10 sm:space-y-10 sm:py-14">
      <div>
        <span className="text-xs font-bold text-fuchsia-400">My Skills</span>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-sky-100 sm:text-3xl">
          Technologies I Work With
        </h1>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {skills.map((skill) => <SkillCard key={skill.name} skill={skill} />)}
        </div>
      </div>

      <div>
        <h2 className="text-base font-bold text-white sm:text-lg">Additional Skills</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {additionalSkills.map((name) => <AdditionalSkillChip key={name} name={name} />)}
        </ul>
      </div>

      <LearningCard />
    </section>
  )
}

export default SkillsPageSection
