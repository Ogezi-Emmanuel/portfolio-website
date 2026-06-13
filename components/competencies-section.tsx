import { Brain, BarChart3, Shield, Zap } from 'lucide-react'
import ScrollReveal from './scroll-reveal'

interface CompetencyCard {
  title: string
  description: string
  icon: React.ReactNode
  skills: string[]
}

export default function CompetenciesSection() {
  const competencies: CompetencyCard[] = [
    {
      title: 'Machine Learning Engineering',
      description: 'Designing and deploying production ML systems with focus on scalability, reliability, and real-time inference.',
      icon: <Brain className="h-8 w-8 text-accent" />,
      skills: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'Hugging Face', 'MLOps'],
    },
    {
      title: 'Data Science',
      description: 'Statistical analysis, predictive modeling, and data-driven insights from complex datasets.',
      icon: <BarChart3 className="h-8 w-8 text-accent" />,
      skills: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Statistical Analysis'],
    },
    {
      title: 'Web3 Security Architecture',
      description: 'Building secure smart contract systems and analyzing blockchain vulnerabilities.',
      icon: <Shield className="h-8 w-8 text-accent" />,
      skills: ['Solidity', 'Smart Contracts', 'Security Audits', 'Ethereum', 'Web3'],
    },
    {
      title: 'Deep Learning Frameworks',
      description: 'Advanced neural architectures, computer vision, NLP, and multimodal models.',
      icon: <Zap className="h-8 w-8 text-accent" />,
      skills: ['CNNs', 'Transformers', 'LLMs', 'Computer Vision', 'NLP'],
    },
  ]

  return (
    <section
      id="competencies"
      className="w-full bg-background px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl space-y-16">
        <ScrollReveal>
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              Core Technical Competencies
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Expertise across machine learning, data science, and blockchain security with deep mathematical foundations.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8">
          {competencies.map((competency, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <div
                className="group rounded-lg border border-border bg-card/30 p-8 hover:border-accent/50 hover:bg-card/50 transition-all hover:shadow-lg hover:shadow-accent/10"
              >
                <div className="flex items-start gap-4">
                  <div className="rounded-lg p-2 bg-accent/10 group-hover:bg-accent/20 transition-colors">
                    {competency.icon}
                  </div>
                  <div className="flex-1 space-y-4">
                    <h3 className="text-xl font-semibold text-foreground group-hover:text-accent transition-colors">
                      {competency.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {competency.description}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {competency.skills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
