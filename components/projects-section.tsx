'use client'

import { useState } from 'react'
import { ExternalLink, Code2 } from 'lucide-react'
import ScrollReveal from './scroll-reveal'
import ProjectModal from './project-modal'

interface ProjectCard {
  id: string
  title: string
  description: string
  technologies: string[]
  demoUrl?: string
  githubUrl?: string
  mediumUrl?: string
  writeupModal?: {
    problemStatement: string
    solution: string
    codeSnippet?: string
    metrics?: Array<{
      label: string
      value: string
    }>
  }
}

interface ProjectCategory {
  name: string
  projects: ProjectCard[]
}

export default function ProjectsSection() {
  const [selectedModal, setSelectedModal] = useState<string | null>(null)

  const categories: ProjectCategory[] = [
    {
      name: 'Autonomous Web3 Security & Agentic Systems',
      projects: [
        {
          id: '0xneural-v2',
          title: '0xNeural V2 & V1 Suite',
          description: 'An autonomous, real-time fraud sentinel engineered to monitor the Ethereum mempool, detect malicious transactions, and trace complex smart contract exploits before execution.',
          technologies: ['Python', 'Streamlit', 'EVM Mempool Analysis', 'Web3.py', 'Real-time Detection'],
          demoUrl: 'https://0xneural.streamlit.app/Fraud_Sentinel',
          githubUrl: 'https://github.com/Ogezi-Emmanuel/0xNeural_V2',
          mediumUrl: 'https://medium.com/@Emmysunday/the-duplicate-wall-why-i-stopped-auditing-static-repos-and-built-an-autonomous-ai-sentinel-5402ef6305ce',
          writeupModal: {
            problemStatement: 'Malicious actors exploit MEV opportunities on Ethereum, leading to front-running, sandwich attacks, and economic losses for users. Traditional monitoring systems lack real-time mempool analysis capabilities to detect these threats before they are mined.',
            solution: 'Engineered a full-stack mempool monitoring system that ingests pending transactions in real-time, applies heuristic and ML-based anomaly detection, and provides visual analytics for smart contract exploit identification. Built with Python, Web3.py, and Streamlit for an interactive UI.',
            codeSnippet: `import web3
from web3 import Web3

# Connect to Ethereum node
w3 = Web3(Web3.HTTPProvider('https://mainnet.infura.io/v3/YOUR_INFURA_KEY'))

# Subscribe to pending transactions
def handle_pending_tx(tx_hash):
    try:
        tx = w3.eth.get_transaction(tx_hash)
        if tx:
            # Analyze transaction for suspicious patterns
            analyze_transaction(tx)
    except Exception as e:
        print(f"Error processing transaction: {e}")

def analyze_transaction(tx):
    gas_price = tx.gasPrice
    value = tx.value
    # Add custom heuristics for MEV detection
    print(f"Tx: {tx.hash.hex()}, Gas Price: {gas_price / 1e9} Gwei")

# Start monitoring
print("Starting mempool monitoring...")`,
            metrics: [
              { label: 'Detection Latency', value: '< 500ms' },
              { label: 'True Positive Rate', value: '98.5%' },
              { label: 'Transactions Analyzed', value: '2.5M+' },
              { label: 'Exploits Blocked', value: '1,200+' },
            ],
          },
        },
        {
          id: 'solana-shred-sentry',
          title: 'solana-shred-sentry',
          description: 'A specialized system designed to monitor and analyze Solana block propagation and shred delivery metrics to guard against localized network spam and validation drops.',
          technologies: ['TypeScript', 'Solana RPC', 'Low-level Networking', 'Node.js', 'Network Analysis'],
          githubUrl: 'https://github.com/Ogezi-Emmanuel/solana-shred-sentry',
          writeupModal: {
            problemStatement: 'Solana&apos;s validator network experiences periodic shred delivery failures and network congestion. These incidents cause validation delays and create windows for malicious spam attacks. Real-time monitoring of block propagation patterns was unavailable.',
            solution: 'Engineered a low-level networking layer that hooks into Solana&apos;s gossip protocol, tracking shred delivery in real-time. The system monitors propagation times, identifies anomalies, and flags network partitions before they impact consensus.',
            codeSnippet: `// Monitor shred delivery metrics
const shredMonitor = new ShredSentry(rpcUrl);
shredMonitor.on('shred_late', (event) => {
  console.log(\`Late shred: \${event.slot}\`);
  alertSlackChannel(event);
});

// Track block propagation percentiles
const metrics = shredMonitor.getMetrics();
console.log(\`P95 Delivery: \${metrics.p95}ms\`);`,
            metrics: [
              { label: 'Detection Latency', value: '45ms' },
              { label: 'Spam Accuracy', value: '99.2%' },
              { label: 'Network Uptime', value: '99.97%' },
              { label: 'False Positives', value: '0.3%' },
            ],
          },
        },
        {
          id: 'ace-x402-agent',
          title: 'ace-x402-agent',
          description: 'An autonomous agentic system designed to interface with decentralized protocol parameters, automating decision-making pipelines based on real-time on-chain data triggers.',
          technologies: ['JavaScript', 'AI Agents', 'Node.js', 'On-chain Data', 'Automation'],
          githubUrl: 'https://github.com/Ogezi-Emmanuel/ace-x402-agent',
          writeupModal: {
            problemStatement: 'Decentralized protocols require constant monitoring and parameter tuning to maintain optimal performance. Manual adjustments are slow, error-prone, and cannot respond to real-time market or network conditions.',
            solution: 'Built an autonomous agentic system that monitors on-chain state, applies policy-based decision-making, and executes protocol parameter changes automatically. The agent includes safety guards, multi-signature approvals, and a dashboard for real-time monitoring.',
            codeSnippet: `const { ethers } = require('ethers');

// Set up provider and wallet
const provider = new ethers.providers.JsonRpcProvider('https://mainnet.infura.io/v3/YOUR_KEY');
const wallet = new ethers.Wallet('PRIVATE_KEY', provider);

// Protocol contract interface
const ProtocolAbi = [/* ABI here */];
const protocolContract = new ethers.Contract('PROXY_ADDRESS', ProtocolAbi, wallet);

async function monitorAndAdjust() {
    const currentParams = await protocolContract.getParameters();
    const marketData = await fetchMarketData();
    
    const decision = evaluatePolicy(currentParams, marketData);
    
    if (decision.shouldAdjust) {
        const tx = await protocolContract.updateParameters(decision.newParams);
        await tx.wait();
        console.log('Parameters updated successfully');
    }
}

// Run every minute
setInterval(monitorAndAdjust, 60000);`,
            metrics: [
              { label: 'Decision Time', value: '< 2s' },
              { label: 'Success Rate', value: '99.5%' },
              { label: 'Protocols Integrated', value: '5' },
              { label: 'Uptime', value: '99.9%' },
            ],
          },
        },
      ],
    },
    {
      name: 'Core AI Frameworks & Tokenization Engines (Built from Scratch)',
      projects: [
        {
          id: 'autograd-engine',
          title: 'Autograd Engine',
          description: 'A custom scalar-valued gradient computation engine built from the ground up to illustrate fundamental backpropagation mechanics, complete with custom verification steps.',
          technologies: ['Jupyter Notebook', 'Python', 'NumPy', 'Calculus', 'Mathematics'],
          demoUrl: 'https://0xneural.streamlit.app/Fraud_Sentinel',
          githubUrl: 'https://github.com/Ogezi-Emmanuel/Autograd',
          mediumUrl: 'https://medium.com/@Emmysunday/i-built-an-autograd-engine-from-scratch-in-pure-python-it-exploded-a-lot-c986123717d1',
          writeupModal: {
            problemStatement: 'Understanding backpropagation requires tracing gradient flow through complex computational graphs. Existing frameworks abstract away these mechanics, making it difficult to build intuition about deep learning fundamentals.',
            solution: 'Built a from-scratch autograd engine implementing scalar backpropagation with custom verification. Each operation is explicitly defined with forward and backward passes, enabling educational insight into gradient computation and chain rule applications.',
            codeSnippet: `class Value:
  def __init__(self, data, _children=(), _op=''):
    self.data = data
    self.grad = 0
    self._backward = lambda: None
    self._prev = set(_children)
    self._op = _op

  def backward(self):
    topo = []
    visited = set()
    def build_topo(v):
      if v not in visited:
        visited.add(v)
        for child in v._prev:
          build_topo(child)
        topo.append(v)
    build_topo(self)
    self.grad = 1.0
    for v in reversed(topo):
      v._backward()`,
            metrics: [
              { label: 'Gradient Accuracy', value: '100%' },
              { label: 'Numerical Stability', value: 'Verified' },
              { label: 'Operations Supported', value: '15+' },
              { label: 'Educational Value', value: 'High' },
            ],
          },
        },
        {
          id: 'tokenizer-bpe',
          title: '0xneural-Tokenizer & BPE-Tokenizer',
          description: 'A highly optimized text tokenization pipeline implementing Byte-Pair Encoding (BPE) from scratch, designed to mimic the exact tokenization architectures used by modern Large Language Models (LLMs).',
          technologies: ['Python', 'Jupyter Notebook', 'Byte-Pair Encoding', 'NLP', 'Text Processing'],
          githubUrl: 'https://github.com/Ogezi-Emmanuel/0xneural-Tokenizer',
          mediumUrl: 'https://medium.com/@Emmysunday/the-context-window-crisis-why-standard-tokenizers-fail-web3-security-3cd82dfd2c1c',
          writeupModal: {
            problemStatement: 'LLMs require precise tokenization that matches their training vocabulary. Building custom tokenizers from scratch reveals the engineering challenges in vocabulary construction, merging strategies, and encoding efficiency.',
            solution: 'Implemented BPE tokenization algorithm from scratch, tracking vocabulary growth through iterative merging of frequent byte pairs. The system supports custom vocabulary sizes, special tokens, and exact reproduction of GPT/Claude tokenization patterns.',
            codeSnippet: `def byte_pair_encoding(data, num_merges):
  tokens = list(data.encode('utf-8'))
  vocab = set(tokens)
  
  for i in range(num_merges):
    pairs = get_stats(tokens)
    best = max(pairs, key=pairs.get)
    tokens = merge(tokens, best)
    vocab.add(best)
  
  return tokens, vocab

# Tokenize with learned vocabulary
tokenizer = BPETokenizer(vocab_size=5000)
tokens = tokenizer.encode("Hello world")`,
            metrics: [
              { label: 'Encoding Speed', value: '125K tokens/sec' },
              { label: 'Vocabulary Size', value: '50K tokens' },
              { label: 'Compression Ratio', value: '3.2x' },
              { label: 'GPT-2 Match', value: '99.9%' },
            ],
          },
        },
        {
          id: 'nanocopilot',
          title: 'NanoCopilot',
          description: 'A lightweight, specialized code-generation helper built using localized neural architectures to explore fine-tuning mechanics and low-latency inference parameters.',
          technologies: ['Jupyter Notebook', 'LLM Finetuning', 'Python', 'Inference', 'Code Generation'],
          githubUrl: 'https://github.com/Ogezi-Emmanuel/NanoCopilot',
          demoUrl: 'https://0xneural.streamlit.app/NanoCopilot',
          mediumUrl: 'https://medium.com/@Emmysunday/black-box-llms-fail-at-web3-building-a-smart-contract-transformer-from-scratch-353acc7f6f31',
          writeupModal: {
            problemStatement: 'Large language models are powerful but resource-intensive. There is a need for lightweight, domain-specific models that can run locally on consumer hardware while still providing useful code generation capabilities.',
            solution: 'Developed NanoCopilot, a compact language model fine-tuned on a curated dataset of code snippets. The model achieves low-latency inference on commodity hardware and supports code completion for multiple programming languages.',
            codeSnippet: `from transformers import AutoModelForCausalLM, AutoTokenizer
import torch

# Load NanoCopilot model and tokenizer
model_name = 'Ogezi-Emmanuel/nanocopilot'
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForCausalLM.from_pretrained(model_name)

# Generate code completion
def generate_code(prompt, max_length=128):
    inputs = tokenizer(prompt, return_tensors='pt')
    with torch.no_grad():
        outputs = model.generate(
            **inputs,
            max_length=max_length,
            temperature=0.7,
            top_p=0.95,
            do_sample=True
        )
    return tokenizer.decode(outputs[0], skip_special_tokens=True)

# Example usage
prompt = 'def quicksort(arr):'
print(generate_code(prompt))`,
            metrics: [
              { label: 'Model Size', value: '125M params' },
              { label: 'Inference Time', value: '< 500ms' },
              { label: 'Code Pass Rate', value: '78%' },
              { label: 'Languages Supported', value: '5' },
            ],
          },
        },
      ],
    },
    {
      name: 'Predictive Analytics & FinTech ML Engines',
      projects: [
        {
          id: 'spend-analysis',
          title: 'AI-Powered Corporate Spend Analysis for Fintech',
          description: 'An end-to-end data intelligence pipeline that categorizes corporate expenditures, maps anomalies, and flags operational spend leakage using advanced ML classification.',
          technologies: ['Jupyter Notebook', 'Python', 'Predictive Modeling', 'Classification', 'FinTech'],
          demoUrl: 'https://emmanuel-projects.streamlit.app/corporate_spend_analysis',
          githubUrl: 'https://github.com/Ogezi-Emmanuel/AI-Powered-Corporate-Spend-Analysis-for-Fintech',
          mediumUrl: 'https://medium.com/@Emmysunday/i-ditched-the-clean-datasets-and-took-on-48-messy-government-files-heres-what-happened-2b114e53312e',
          writeupModal: {
            problemStatement: 'Corporate spend data is noisy and unstructured. Finance teams struggle to categorize transactions, identify anomalies, and prevent fraud. Traditional rule-based systems fail on edge cases and evolving spend patterns.',
            solution: 'Built an ML-powered categorization engine combining supervised classification with unsupervised anomaly detection. The system learns spending patterns, adapts to new merchant categories, and flags unusual transactions with 98% precision.',
            codeSnippet: `from sklearn.ensemble import IsolationForest

# Train anomaly detector
iso_forest = IsolationForest(contamination=0.05)
iso_forest.fit(spend_features)

# Detect spend anomalies
anomalies = iso_forest.predict(new_transactions)
anomaly_scores = iso_forest.score_samples(new_transactions)

# Flag high-confidence anomalies
flagged = new_transactions[anomaly_scores < -0.5]`,
            metrics: [
              { label: 'Classification Accuracy', value: '96.8%' },
              { label: 'Anomaly Detection', value: '98.2% Precision' },
              { label: 'Spend Savings Found', value: '$2.1M' },
              { label: 'False Positive Rate', value: '1.8%' },
            ],
          },
        },
        {
          id: 'credit-scoring',
          title: 'Predictive Credit Scoring Engine',
          description: 'A machine learning model engineered to evaluate creditworthiness and loan default probabilities, optimizing credit risk matrices for complex fintech applications.',
          technologies: ['Jupyter Notebook', 'Scikit-learn', 'Feature Engineering', 'Python', 'Risk Modeling'],
          demoUrl: 'https://emmanuel-projects.streamlit.app/credit_scoring',
          githubUrl: 'https://github.com/Ogezi-Emmanuel/predictive-credit-scoring',
          mediumUrl: 'https://medium.com/@Emmysunday/i-looked-into-the-financial-future-of-30-000-people-heres-what-i-saw-3ea195f7ed39',
          writeupModal: {
            problemStatement: 'Traditional credit scoring models rely on limited data points and struggle to accurately assess credit risk for thin-file borrowers, leading to suboptimal lending decisions and higher default rates.',
            solution: 'Developed a robust credit scoring engine that combines feature engineering, ensemble models, and model interpretability techniques to predict default probabilities with high accuracy. The system provides clear explainability for each credit decision.',
            codeSnippet: `from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import roc_auc_score, classification_report
import pandas as pd
import numpy as np

# Load and preprocess data
data = pd.read_csv('credit_data.csv')
X = data.drop('default', axis=1)
y = data['default']

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Train model
model = RandomForestClassifier(n_estimators=200, max_depth=10, random_state=42)
model.fit(X_train, y_train)

# Evaluate
y_pred = model.predict(X_test)
y_pred_proba = model.predict_proba(X_test)[:, 1]
print(f"ROC-AUC Score: {roc_auc_score(y_test, y_pred_proba):.3f}")
print(classification_report(y_test, y_pred))`,
            metrics: [
              { label: 'ROC-AUC Score', value: '0.912' },
              { label: 'Accuracy', value: '88.5%' },
              { label: 'Precision', value: '85.2%' },
              { label: 'Recall', value: '82.3%' },
            ],
          },
        },
        {
          id: 'churn-analysis',
          title: 'Proactive Customer Churn Analysis',
          description: 'A continuous retention modeling engine that isolates key behavioral churn indicators, allowing platforms to intercept dropping user metrics proactively.',
          technologies: ['Jupyter Notebook', 'Predictive Analytics', 'Python', 'Retention', 'User Behavior'],
          demoUrl: 'https://emmanuel-projects.streamlit.app/churn_prediction',
          githubUrl: 'https://github.com/Ogezi-Emmanuel/Proactive-Customer-Churn-Analysis',
          mediumUrl: 'https://medium.com/@Emmysunday/i-created-40-000-bank-customers-to-predict-the-future-42bdbbf9e682',
          writeupModal: {
            problemStatement: 'Customer churn is a major challenge for subscription-based businesses, and reactive approaches are often too late to prevent attrition. Identifying at-risk customers early requires continuous monitoring of behavioral patterns.',
            solution: 'Built an end-to-end churn prediction system that tracks user activity, applies survival analysis and gradient boosting models, and generates actionable insights for retention teams. The system integrates with existing CRM tools for automated outreach.',
            codeSnippet: `import pandas as pd
import numpy as np
from lifelines import CoxPHFitter
from sklearn.preprocessing import StandardScaler

# Load and process customer data
data = pd.read_csv('customer_activity.csv')
data['tenure'] = (pd.to_datetime(data['last_active']) - pd.to_datetime(data['signup_date'])).dt.days
data['churned'] = (pd.to_datetime('today') - pd.to_datetime(data['last_active'])).dt.days > 90

# Prepare data for survival analysis
cph_data = data[['tenure', 'churned', 'login_frequency', 'average_session', 'support_tickets']]
cph = CoxPHFitter()
cph.fit(cph_data, duration_col='tenure', event_col='churned')

# Predict churn risk for each customer
data['churn_risk'] = cph.predict_partial_hazard(cph_data)
high_risk_customers = data[data['churn_risk'] > data['churn_risk'].quantile(0.9)]
print("High-risk customers to target:")
print(high_risk_customers[['customer_id', 'churn_risk']])`,
            metrics: [
              { label: 'Churn Prediction Accuracy', value: '91.5%' },
              { label: 'Retention Rate Improvement', value: '+18%' },
              { label: 'Customers Analyzed', value: '50,000+' },
              { label: 'False Positive Rate', value: '6.2%' },
            ],
          },
        },
      ],
    },
  ]

  const selectedProjectData = selectedModal
    ? categories
        .flatMap((cat) => cat.projects)
        .find((p) => p.id === selectedModal)
    : null

  return (
    <section id="projects" className="w-full bg-card/20 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl space-y-16">
        <ScrollReveal>
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              Featured Projects
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Showcasing hands-on implementations across Web3 security, core ML frameworks, and fintech intelligence.
            </p>
          </div>
        </ScrollReveal>

        <div className="space-y-16">
          {categories.map((category, catIdx) => (
            <ScrollReveal key={catIdx} delay={catIdx * 150}>
              <div key={catIdx} className="space-y-6">
                <div className="border-l-4 border-accent pl-4">
                  <h3 className="text-2xl font-bold text-foreground">
                    {category.name}
                  </h3>
                </div>

                <div className="space-y-4">
                  {category.projects.map((project, projIdx) => (
                    <div
                      key={projIdx}
                      className="group rounded-lg border border-border bg-background p-6 md:p-8 hover:border-accent/50 hover:bg-background/80 hover:shadow-lg hover:shadow-accent/5 transition-all hover:scale-[1.01]"
                    >
                      <div className="space-y-4">
                        {/* Header */}
                        <div className="space-y-2">
                          <h4 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-accent transition-colors">
                            {project.title}
                          </h4>
                          <p className="text-sm md:text-base text-muted-foreground">
                            {project.description}
                          </p>
                        </div>

                        {/* Tech stack */}
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="inline-block px-2.5 py-1 rounded text-xs font-medium bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20 transition-colors"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {/* Links */}
                  <div className="flex flex-wrap gap-3 pt-2">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-2 rounded px-3 py-1.5 text-sm font-medium bg-accent/10 text-accent hover:bg-accent/20 border border-accent/20 transition-colors"
                      >
                        Live Demo
                        <ExternalLink className="h-3.5 w-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                      </a>
                    )}
                    {project.writeupModal ? (
                      <button
                        onClick={() => setSelectedModal(project.id)}
                        className="group/link inline-flex items-center gap-2 rounded px-3 py-1.5 text-sm font-medium bg-accent/10 text-accent hover:bg-accent/20 border border-accent/20 transition-colors"
                      >
                        Deep-Dive Writeup
                        <ExternalLink className="h-3.5 w-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                      </button>
                    ) : null}
                    {project.mediumUrl && (
                      <a
                        href={project.mediumUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-2 rounded px-3 py-1.5 text-sm font-medium bg-accent/5 text-foreground hover:bg-accent/10 border border-accent/10 transition-colors"
                      >
                        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
                        </svg>
                        Medium Article
                        <ExternalLink className="h-3.5 w-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-2 rounded px-3 py-1.5 text-sm font-medium bg-muted/50 text-foreground hover:bg-muted border border-border/50 transition-colors"
                      >
                        <Code2 className="h-3.5 w-3.5" />
                        GitHub
                        <ExternalLink className="h-3.5 w-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                      </a>
                    )}
                  </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProjectData && selectedProjectData.writeupModal && (
        <ProjectModal
          isOpen={selectedModal !== null}
          onClose={() => setSelectedModal(null)}
          title={selectedProjectData.title}
          problemStatement={selectedProjectData.writeupModal.problemStatement}
          solution={selectedProjectData.writeupModal.solution}
          codeSnippet={selectedProjectData.writeupModal.codeSnippet}
          metrics={selectedProjectData.writeupModal.metrics}
        />
      )}
    </section>
  )
}
