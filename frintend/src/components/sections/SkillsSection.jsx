import { usePortfolio } from '../../hooks/usePortfolio'
import SkillCard from '../cards/SkillCard'

const featuredSkills = ['React.js', 'Next.js', 'Node.js', 'Express.js', 'TypeScript', 'PostgreSQL']

function SkillsSection() {
  const { skills } = usePortfolio()

  return (
    <section id="skills" aria-label="Technologies" className="scroll-mt-24">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {skills
          .filter((skill) => featuredSkills.includes(skill.name))
          .map((skill) => <SkillCard key={skill.name} skill={skill} />)}
      </div>
    </section>
  )
}

export default SkillsSection