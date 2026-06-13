import { ArrowUpRight } from 'lucide-react'
import ScrollReveal from './scroll-reveal'

interface Article {
  title: string
  snippet: string
  date: string
  url?: string
  tags: string[]
  relatedProjectId?: string
}

export default function WritingSection() {
  const articles: Article[] = [
    {
      title: 'Black Box LLMs Fail at Web3: Building a Smart Contract Transformer from Scratch',
      snippet: 'A lightweight, specialized code-generation helper built using localized neural architectures to explore fine-tuning mechanics and low-latency inference parameters.',
      date: 'December 15, 2026',
      url: 'https://medium.com/@Emmysunday/black-box-llms-fail-at-web3-building-a-smart-contract-transformer-from-scratch-353acc7f6f31',
      tags: ['Web3', 'Machine Learning', 'LLMs'],
      relatedProjectId: 'nanocopilot',
    },
    {
      title: 'The Duplicate Wall: Why I Stopped Auditing Static Repos and Built an Autonomous AI Sentinel',
      snippet: 'An autonomous, real-time fraud sentinel engineered to monitor the Ethereum mempool, detect malicious transactions, and trace complex smart contract exploits before execution.',
      date: 'November 22, 2026',
      url: 'https://medium.com/@Emmysunday/the-duplicate-wall-why-i-stopped-auditing-static-repos-and-built-an-autonomous-ai-sentinel-5402ef6305ce',
      tags: ['Web3', 'Security', 'Blockchain'],
      relatedProjectId: '0xneural-v2',
    },
    {
      title: 'The Context Window Crisis: Why Standard Tokenizers Fail Web3 Security',
      snippet: 'A highly optimized text tokenization pipeline implementing Byte-Pair Encoding (BPE) from scratch, designed to mimic the exact tokenization architectures used by modern Large Language Models (LLMs).',
      date: 'October 30, 2026',
      url: 'https://medium.com/@Emmysunday/the-context-window-crisis-why-standard-tokenizers-fail-web3-security-3cd82dfd2c1c',
      tags: ['NLP', 'LLMs', 'Text Processing'],
      relatedProjectId: 'tokenizer-bpe',
    },
    {
      title: 'I Built an Autograd Engine from Scratch in Pure Python — It Exploded a Lot',
      snippet: 'A deep dive into the mathematical foundations of backpropagation. We implement a complete autograd engine in Python, exploring computational graphs, chain rule applications, and gradient computation.',
      date: 'March 25, 2026',
      url: 'https://medium.com/@Emmysunday/i-built-an-autograd-engine-from-scratch-in-pure-python-it-exploded-a-lot-c986123717d1',
      tags: ['Machine Learning', 'Deep Learning', 'Mathematics'],
      relatedProjectId: 'autograd-engine',
    },
    {
      title: 'I Ditched the Clean Datasets and Took on 48 Messy Government Files — Here’s What Happened',
      snippet: 'An end-to-end data intelligence pipeline that categorizes corporate expenditures, maps anomalies, and flags operational spend leakage using advanced ML classification.',
      date: 'April 18, 2026',
      url: 'https://medium.com/@Emmysunday/i-ditched-the-clean-datasets-and-took-on-48-messy-government-files-heres-what-happened-2b114e53312e',
      tags: ['FinTech', 'Machine Learning', 'Data Science'],
      relatedProjectId: 'spend-analysis',
    },
    {
      title: 'I Looked into the Financial Future of 30,000 People — Here’s What I Saw',
      snippet: 'A machine learning model engineered to evaluate creditworthiness and loan default probabilities, optimizing credit risk matrices for complex fintech applications.',
      date: 'May 10, 2026',
      url: 'https://medium.com/@Emmysunday/i-looked-into-the-financial-future-of-30-000-people-heres-what-i-saw-3ea195f7ed39',
      tags: ['FinTech', 'Predictive Analytics', 'Risk Modeling'],
      relatedProjectId: 'credit-scoring',
    },
    {
      title: 'I Created 40,000 Bank Customers to Predict the Future',
      snippet: 'A continuous retention modeling engine that isolates key behavioral churn indicators, allowing platforms to intercept dropping user metrics proactively.',
      date: 'June 5, 2026',
      url: 'https://medium.com/@Emmysunday/i-created-40-000-bank-customers-to-predict-the-future-42bdbbf9e682',
      tags: ['Data Science', 'Predictive Analytics', 'User Behavior'],
      relatedProjectId: 'churn-analysis',
    },
  ]

  return (
    <section
      id="writing"
      className="w-full bg-background px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl space-y-16">
        <ScrollReveal>
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              Writing & Building in Public
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Technical articles, research documentation, and deep dives into ML, security, and systems design.
            </p>
          </div>
        </ScrollReveal>

        <div className="space-y-4">
          {articles.map((article, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <a
                key={index}
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-lg border border-border bg-card/30 p-6 md:p-8 hover:border-accent/50 hover:bg-card/50 transition-all hover:shadow-lg hover:shadow-accent/10 hover:scale-[1.01]"
              >
                <div className="space-y-3">
                  {/* Header with date */}
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <h3 className="text-xl md:text-2xl font-semibold text-foreground group-hover:text-accent transition-colors max-w-2xl">
                      {article.title}
                    </h3>
                    <span className="text-sm text-muted-foreground font-medium whitespace-nowrap">
                      {article.date}
                    </span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {article.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className="inline-block px-2.5 py-1 rounded text-xs font-medium bg-accent/10 text-accent border border-accent/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Snippet */}
                  <p className="text-muted-foreground leading-relaxed">
                    {article.snippet}
                  </p>

                  {/* Read more indicator */}
                  <div className="flex items-center gap-2 text-sm font-medium text-accent pt-2">
                    Read Article
                    <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
