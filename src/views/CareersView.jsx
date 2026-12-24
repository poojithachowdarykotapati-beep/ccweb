import React, { useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Clock,
  Target,
  ArrowUpRight,
  ExternalLink,
  Award,
  BookOpen,
  Compass,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { INTERNSHIPS, JOB_ROLES } from '../data/libraryData';
import Modal from '../components/Modal';

const INTERNSHIP_DETAILS = {
  'int-ds-python': {
    provider: 'Skill Nexis (Online Internship)',
    mode: 'Remote • 6 Weeks • Verified Certificate',
    certificateUrl: './certificates/Skill_Nexis_Data_Science_Python_Internship.jpg',
    responsibilities: [
      'Ingested structured & semi-structured datasets (CSV, Excel, JSON, HTML) into clean Python pipelines.',
      'Performed missing-value imputation, outlier detection, regex cleaning, and normalization with Pandas & NumPy.',
      'Built exploratory data visualizations (histograms, box plots, correlation heatmaps, time series) using Matplotlib & Seaborn.',
      'Trained and evaluated foundational machine learning models including K-Means clustering and text classification.',
    ],
    outcomes: [
      'End-to-end EDA notebooks documented cleanly on GitHub.',
      'Hands-on mastery of reproducible Python analytics workflows.',
      'Verified 6-week completion credential awarded 12 Dec 2026.',
    ],
    roadmap: [
      'Week 1–2: Python fundamentals, NumPy arrays & Pandas DataFrames',
      'Week 3: Data cleaning, feature scaling & descriptive statistics',
      'Week 4–5: Visualization storytelling & Scikit-Learn ML basics',
      'Week 6: Capstone analytics project & final internship report',
    ],
    resources: [
      { label: 'Kaggle Learn – Data Science', url: 'https://www.kaggle.com/learn' },
      { label: 'Pandas Official Tutorials', url: 'https://pandas.pydata.org/docs/getting_started/index.html' },
    ],
  },
  'int-1': {
    provider: 'AWS / Azure / GCP Partner & Startup Teams',
    mode: 'Hybrid / Remote • 8–12 Weeks',
    responsibilities: [
      'Provision EC2/Azure VMs, configure VPC subnets, route tables, Internet Gateways, and Security Groups.',
      'Manage Amazon S3 buckets, IAM least-privilege policies, encryption, and static website hosting.',
      'Automate server deployments with shell scripts, Docker containers, and GitHub Actions CI/CD.',
      'Monitor uptime, latency, and cloud spend using CloudWatch dashboards and billing alarms.',
    ],
    outcomes: [
      'Production experience deploying multi-tier cloud apps safely.',
      'Confidence with Linux administration, SSH keys, and cloud networking.',
      'Strong portfolio evidence mapped directly to CC Lab Experiments 1–7.',
    ],
    roadmap: [
      'Stage 1: Linux CLI, networking (CIDR, DNS, HTTP) & VirtualBox/VM basics',
      'Stage 2: AWS Free Tier (EC2, VPC, S3, IAM, CloudWatch)',
      'Stage 3: Docker containerization & GitHub Actions CI/CD',
      'Stage 4: Terraform basics & apply via LinkedIn / Internshala / AWS Educate',
    ],
    resources: [
      { label: 'AWS Skill Builder (Free)', url: 'https://skillbuilder.aws/' },
      { label: 'Microsoft Learn – Azure Fundamentals', url: 'https://learn.microsoft.com/training/azure/' },
      { label: 'Internshala – Cloud Internships', url: 'https://internshala.com/internships/cloud-computing-internship/' },
    ],
  },
  'int-2': {
    provider: 'Analytics Teams / FinTech / E-Commerce',
    mode: 'Remote / On-site • 8–16 Weeks',
    responsibilities: [
      'Write optimized SQL queries (JOINs, CTEs, window functions) to extract KPIs from relational warehouses.',
      'Clean raw business tables, detect anomalies, and create executive Excel / BI dashboards.',
      'Develop churn, demand-forecast, or customer-segmentation prototypes with Scikit-Learn.',
      'Present actionable findings clearly to non-technical stakeholders.',
    ],
    outcomes: [
      'Real-world KPI storytelling and SQL fluency.',
      'Portfolio dashboards showing measurable business impact.',
    ],
    roadmap: [
      'Stage 1: SQLBolt + HackerRank SQL Gold badge',
      'Stage 2: EDA & feature engineering on 2 real Kaggle datasets',
      'Stage 3: Power BI / Tableau or Matplotlib executive report',
      'Stage 4: Prepare case-study walkthroughs for interviews',
    ],
    resources: [
      { label: 'SQLBolt – Interactive SQL', url: 'https://sqlbolt.com/' },
      { label: 'Google Data Analytics Resources', url: 'https://www.coursera.org/professional-certificates/google-data-analytics' },
    ],
  },
  'int-3': {
    provider: 'Cloud-Native & SaaS Engineering Teams',
    mode: 'Hybrid • 12 Weeks',
    responsibilities: [
      'Containerize backend services (Flask/Node/Java) using multi-stage Dockerfiles.',
      'Write GitHub Actions or Jenkins pipelines for automated lint, test, and deploy stages.',
      'Inspect Kubernetes pods, deployments, services, and ConfigMaps in staging clusters.',
      'Create log alerts and cost-optimization scripts for idle cloud resources.',
    ],
    outcomes: [
      'End-to-end CI/CD & container orchestration literacy.',
      'Directly reinforces Udemy Kubernetes & Coursera Linux DevOps certificates.',
    ],
    roadmap: [
      'Stage 1: Linux shell scripting & Git branching workflows',
      'Stage 2: Docker & Docker Compose multi-service apps',
      'Stage 3: Kubernetes basics (Pods, Services, Ingress, Helm)',
      'Stage 4: CI/CD automation & Prometheus/Grafana observability',
    ],
    resources: [
      { label: 'Kubernetes Official Tutorials', url: 'https://kubernetes.io/docs/tutorials/' },
      { label: 'Docker Get Started Guide', url: 'https://docs.docker.com/get-started/' },
    ],
  },
  'int-4': {
    provider: 'AI Startups & Research Labs',
    mode: 'Remote • 8–12 Weeks',
    responsibilities: [
      'Preprocess text corpora (tokenization, lemmatization, stopwords, TF-IDF vectorization).',
      'Build sentiment analysis, topic modeling, or intent classification pipelines.',
      'Wrap trained ML/NLP models inside FastAPI REST endpoints with clean validation.',
      'Benchmark precision, recall, F1-score, and inference latency.',
    ],
    outcomes: [
      'Hands-on model evaluation & API deployment skills.',
      'Applied NLP portfolio aligned with Data Science Lab Experiments 8–10.',
    ],
    roadmap: [
      'Stage 1: Scikit-Learn supervised/unsupervised pipelines',
      'Stage 2: NLP with NLTK, VADER & Hugging Face Transformers',
      'Stage 3: Deploy inference API via FastAPI + Docker',
      'Stage 4: Share live demo on Hugging Face Spaces / GitHub',
    ],
    resources: [
      { label: 'Hugging Face NLP Course', url: 'https://huggingface.co/learn/nlp-course' },
      { label: 'FastAPI Official Tutorial', url: 'https://fastapi.tiangolo.com/tutorial/' },
    ],
  },
};

const ROLE_DETAILS = {
  'job-1': {
    responsibilities: [
      'Provision, secure, and operate compute VMs, VPC networks, load balancers, and cloud storage.',
      'Automate infrastructure using Terraform / CloudFormation and Python/Bash scripts.',
      'Enforce IAM least privilege, MFA, TLS encryption, and regular security patching.',
    ],
    projects: ['Online Bookstore on AWS (EC2 + S3 + CloudFront)', 'Custom VPC Multi-AZ Lab', 'Dockerized Flask API on Cloud'],
    interviewTopics: ['OSI & VPC CIDR subnetting', 'IaaS vs PaaS vs SaaS', 'IAM roles vs policies', 'S3 storage classes & EBS snapshots', 'Linux permissions & SSH'],
    certifications: ['AWS Certified Cloud Practitioner / Solutions Architect Associate', 'Microsoft AZ-900 / AZ-104'],
    prepUrl: 'https://skillbuilder.aws/',
    prepLabel: 'AWS Skill Builder',
  },
  'job-2': {
    responsibilities: [
      'Design resilient, fault-tolerant, multi-AZ & multi-region cloud reference architectures.',
      'Balance cost, performance, security, and operational excellence (Well-Architected Framework).',
      'Lead migration strategies from on-premises systems to hybrid or cloud-native microservices.',
    ],
    projects: ['Serverless S3 + Lambda + DynamoDB Pipeline', 'CloudAnalyst Load Balancing Benchmark Report'],
    interviewTopics: ['Well-Architected 6 Pillars', 'High availability & DR (RTO/RPO)', 'Microservices vs Monolith', 'CDN & Caching strategies'],
    certifications: ['AWS Solutions Architect – Associate', 'Google Cloud Associate Cloud Engineer'],
    prepUrl: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html',
    prepLabel: 'AWS Well-Architected Docs',
  },
  'job-3': {
    responsibilities: [
      'Perform exploratory data analysis (EDA) and statistical hypothesis testing on large datasets.',
      'Train, tune, validate, and interpret classification, regression, and clustering models.',
      'Communicate findings clearly through notebooks, charts, and business recommendations.',
    ],
    projects: ['Global Superstore Sales Analysis', 'Mall Customer K-Means Segmentation', 'Product Review Sentiment Pipeline'],
    interviewTopics: ['Bias-variance tradeoff', 'Cross-validation & precision/recall/ROC-AUC', 'Feature engineering & scaling', 'SQL JOINs & aggregations'],
    certifications: ['AWS Machine Learning Specialty / Google Data Analytics'],
    prepUrl: 'https://www.kaggle.com/learn',
    prepLabel: 'Kaggle Learn',
  },
  'job-4': {
    responsibilities: [
      'Productionize ML/DL models into scalable REST/gRPC APIs with sub-100ms latency.',
      'Automate training pipelines, experiment tracking (MLflow), and drift monitoring.',
      'Optimize batch/real-time inference across GPUs and cloud AI endpoints.',
    ],
    projects: ['Dockerized NLP Sentiment API', 'Automated Training & Evaluation CI Pipeline'],
    interviewTopics: ['Model serving & quantization', 'Docker + Kubernetes for ML', 'Data/model drift detection', 'PyTorch / TensorFlow fundamentals'],
    certifications: ['AWS Certified Machine Learning – Specialty', 'DeepLearning.AI MLOps Specialization'],
    prepUrl: 'https://ml-ops.org/',
    prepLabel: 'MLOps Guide',
  },
  'job-5': {
    responsibilities: [
      'Build reliable ETL/ELT ingestion pipelines connecting APIs, databases, and streaming topics.',
      'Model star/snowflake schemas in cloud warehouses (BigQuery, Snowflake, Redshift).',
      'Guarantee data quality, lineage, partitioning, and low-cost object storage (Parquet).',
    ],
    projects: ['Google Cloud Pub/Sub Ingestion Lab', 'SQL Analytics Warehouse over Superstore Data'],
    interviewTopics: ['Batch vs Streaming (Pub/Sub, Kafka)', 'SQL window functions & indexing', 'OLTP vs OLAP', 'Data Lakes vs Warehouses'],
    certifications: ['Google Associate Data Practitioner / AWS Data Engineer Associate'],
    prepUrl: 'https://www.cloudskillsboost.google/',
    prepLabel: 'Google Cloud Skills Boost',
  },
  'job-6': {
    responsibilities: [
      'Build CI/CD automation pipelines for zero-downtime blue/green and canary deployments.',
      'Manage container orchestration (Kubernetes), Ingress, auto-scaling, and secrets.',
      'Track SLIs, SLOs, logs, and alerts with Prometheus, Grafana, and CloudWatch.',
    ],
    projects: ['Poojitha Digital Library CI/CD (GitHub Actions -> Pages)', 'Kubernetes Multi-Pod Deployment Lab'],
    interviewTopics: ['Docker layers & networking', 'Kubernetes Pods, Services & HPA', 'Terraform state management', 'SLI / SLO / Error Budgets'],
    certifications: ['CKA (Certified Kubernetes Administrator)', 'HashiCorp Terraform Associate'],
    prepUrl: 'https://roadmap.sh/devops',
    prepLabel: 'DevOps Roadmap',
  },
};

export default function CareersView() {
  const [section, setSection] = useState('all');
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [selectedRole, setSelectedRole] = useState(null);

  const intExtra = selectedInternship ? INTERNSHIP_DETAILS[selectedInternship.id] || {} : {};
  const roleExtra = selectedRole ? ROLE_DETAILS[selectedRole.id] || {} : {};

  return (
    <div className="space-y-6 animate-view">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-700 dark:text-accent-200 font-semibold">
          Career Pathways
        </p>
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-ink dark:text-ink-dark">
          Internships &amp; Target Job Roles
        </h1>
        <p className="mt-1.5 text-sm text-ink-secondary dark:text-ink-darkSecondary max-w-2xl">
          Click any internship or job role card to explore responsibilities, preparation roadmaps, interview topics, certificates, and free learning resources.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'all', label: `All Careers (${INTERNSHIPS.length + JOB_ROLES.length})` },
          { id: 'internships', label: `Internships (${INTERNSHIPS.length})` },
          { id: 'roles', label: `Job Roles (${JOB_ROLES.length})` },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setSection(t.id)}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
              section === t.id
                ? 'bg-accent-700 text-white'
                : 'bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-800 text-ink-secondary dark:text-ink-darkSecondary'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {(section === 'all' || section === 'internships') && (
        <section className="space-y-4">
          <h2 className="font-display text-lg font-bold text-ink dark:text-ink-dark flex items-center gap-2">
            <Briefcase className="h-4 w-4 text-accent-700 dark:text-accent-200" />
            Internship Experience &amp; Tracks
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {INTERNSHIPS.map((item) => {
              const completed = item.status === 'Completed';
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedInternship(item)}
                  className={`editorial-card editorial-card-hover p-5 text-left flex flex-col justify-between gap-3 group ${
                    completed ? 'border-emerald-300/80 dark:border-emerald-800/70' : ''
                  }`}
                >
                  <div className="space-y-3 w-full">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-mono text-accent-700 dark:text-accent-200 font-semibold">
                          {item.domain}
                        </span>
                        <h3 className="mt-0.5 font-display text-base font-bold text-ink dark:text-ink-dark group-hover:text-accent-700 dark:group-hover:text-accent-300 transition-colors">
                          {item.role}
                        </h3>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold shrink-0 ${
                          completed
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : 'bg-surface-muted text-ink-muted dark:bg-surface-darkMuted dark:text-ink-darkSecondary'
                        }`}
                      >
                        {completed ? <CheckCircle2 className="h-3 w-3" /> : <Target className="h-3 w-3" />}
                        {item.status}
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-1.5 text-[11px] text-ink-muted dark:text-ink-darkSecondary">
                      <Clock className="h-3 w-3" /> {item.duration}
                    </div>

                    <p className="text-xs leading-relaxed text-ink-secondary dark:text-ink-darkSecondary">
                      {item.desc}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-surface-muted dark:bg-surface-darkMuted px-2 py-0.5 font-mono text-[10px] text-ink-secondary dark:text-ink-darkSecondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex w-full items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-accent-700 dark:text-accent-300">
                    <span>{completed ? 'View Experience & Certificate' : 'View Roadmap & Apply Tips'}</span>
                    <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {(section === 'all' || section === 'roles') && (
        <section className="space-y-4">
          <h2 className="font-display text-lg font-bold text-ink dark:text-ink-dark flex items-center gap-2">
            <Target className="h-4 w-4 text-accent-700 dark:text-accent-200" />
            Target Job Roles
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {JOB_ROLES.map((role) => (
              <button
                key={role.id}
                onClick={() => setSelectedRole(role)}
                className="editorial-card editorial-card-hover p-5 text-left flex flex-col justify-between gap-4 group"
              >
                <div className="w-full">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[10px] font-semibold text-accent-700 dark:text-accent-200">
                      {role.domain}
                    </span>
                    <span className="rounded bg-surface-muted dark:bg-surface-darkMuted px-2 py-0.5 text-[10px] text-ink-muted">
                      {role.level}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold text-ink dark:text-ink-dark group-hover:text-accent-700 dark:group-hover:text-accent-300 transition-colors">
                    {role.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-secondary dark:text-ink-darkSecondary">
                    {role.description}
                  </p>
                </div>

                <div className="w-full space-y-3">
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-gray-100 dark:border-gray-800">
                    {role.technologies.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-surface-muted dark:bg-surface-darkMuted px-2 py-0.5 font-mono text-[10px] text-ink-secondary dark:text-ink-darkSecondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-semibold text-accent-700 dark:text-accent-300">
                    <span>Explore Role Guide</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Internship Detail Modal */}
      <Modal
        open={Boolean(selectedInternship)}
        onClose={() => setSelectedInternship(null)}
        title={selectedInternship?.role || ''}
        subtitle={
          selectedInternship
            ? `${selectedInternship.domain} • ${intExtra.mode || selectedInternship.duration}`
            : ''
        }
      >
        {selectedInternship && (
          <div className="space-y-5 text-[13px]">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                  selectedInternship.status === 'Completed'
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'bg-accent-50 text-accent-800 dark:bg-accent-900/40 dark:text-accent-200'
                }`}
              >
                {selectedInternship.status === 'Completed' ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Target className="h-3.5 w-3.5" />}
                {selectedInternship.status}
              </span>
              {intExtra.provider && (
                <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-[11px] font-medium text-ink-secondary dark:text-ink-darkSecondary">
                  {intExtra.provider}
                </span>
              )}
            </div>

            <p className="leading-relaxed text-ink-secondary dark:text-ink-darkSecondary">
              {selectedInternship.desc}
            </p>

            {intExtra.certificateUrl && (
              <a
                href={intExtra.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 px-4 py-3 text-xs font-semibold text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100/70"
              >
                <span className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4" />
                  View Verified Internship Certificate
                </span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}

            {Array.isArray(intExtra.responsibilities) && (
              <div>
                <h4 className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2 flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5" /> Key Responsibilities &amp; Work
                </h4>
                <ul className="space-y-1.5">
                  {intExtra.responsibilities.map((r) => (
                    <li key={r} className="flex items-start gap-2 rounded-lg bg-slate-50 dark:bg-slate-800/50 px-3 py-2 text-xs text-ink-secondary dark:text-ink-darkSecondary">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {Array.isArray(intExtra.roadmap) && (
              <div>
                <h4 className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2 flex items-center gap-1.5">
                  <Compass className="h-3.5 w-3.5" /> Preparation Roadmap
                </h4>
                <ol className="space-y-1.5">
                  {intExtra.roadmap.map((step, i) => (
                    <li key={step} className="flex items-start gap-2.5 text-xs text-ink-secondary dark:text-ink-darkSecondary">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-100 dark:bg-accent-900/50 font-mono text-[10px] font-bold text-accent-800 dark:text-accent-200">
                        {i + 1}
                      </span>
                      <span className="pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2">
                Core Technologies
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedInternship.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-accent-50 dark:bg-accent-900/40 px-2.5 py-1 font-mono text-[11px] font-medium text-accent-800 dark:text-accent-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {Array.isArray(intExtra.resources) && (
              <div>
                <h4 className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2 flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5" /> Recommended Links &amp; Platforms
                </h4>
                <div className="flex flex-wrap gap-2">
                  {intExtra.resources.map((res) => (
                    <a
                      key={res.url}
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-medium text-ink dark:text-ink-dark hover:border-accent-400"
                    >
                      {res.label} <ExternalLink className="h-3 w-3 text-accent-600" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Job Role Detail Modal */}
      <Modal
        open={Boolean(selectedRole)}
        onClose={() => setSelectedRole(null)}
        title={selectedRole?.title || ''}
        subtitle={selectedRole ? `${selectedRole.domain} • ${selectedRole.level}` : ''}
      >
        {selectedRole && (
          <div className="space-y-5 text-[13px]">
            <p className="leading-relaxed text-ink-secondary dark:text-ink-darkSecondary">
              {selectedRole.description}
            </p>

            {Array.isArray(roleExtra.responsibilities) && (
              <div>
                <h4 className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2">
                  What You Do Day-to-Day
                </h4>
                <ul className="space-y-1.5">
                  {roleExtra.responsibilities.map((r) => (
                    <li key={r} className="flex items-start gap-2 rounded-lg bg-slate-50 dark:bg-slate-800/50 px-3 py-2 text-xs text-ink-secondary dark:text-ink-darkSecondary">
                      <CheckCircle2 className="h-3.5 w-3.5 text-accent-600 shrink-0 mt-0.5" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {Array.isArray(roleExtra.interviewTopics) && (
              <div>
                <h4 className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2">
                  Key Interview Focus Topics
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {roleExtra.interviewTopics.map((t) => (
                    <span key={t} className="rounded-md bg-amber-50 dark:bg-amber-950/40 border border-amber-200/70 dark:border-amber-800/60 px-2.5 py-1 text-[11px] font-medium text-amber-800 dark:text-amber-300">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {Array.isArray(roleExtra.projects) && (
              <div>
                <h4 className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2">
                  Portfolio Projects That Stand Out
                </h4>
                <div className="space-y-1.5">
                  {roleExtra.projects.map((p) => (
                    <div key={p} className="rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-medium text-ink dark:text-ink-dark">
                      • {p}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {Array.isArray(roleExtra.certifications) && (
              <div>
                <h4 className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2 flex items-center gap-1.5">
                  <Award className="h-3.5 w-3.5" /> Helpful Certifications
                </h4>
                <ul className="space-y-1 text-xs text-ink-secondary dark:text-ink-darkSecondary">
                  {roleExtra.certifications.map((c) => (
                    <li key={c}>• {c}</li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2">
                Core Tech Stack
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedRole.technologies.map((tech) => (
                  <span key={tech} className="rounded-md bg-accent-50 dark:bg-accent-900/40 px-2.5 py-1 font-mono text-[11px] font-medium text-accent-800 dark:text-accent-200">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {roleExtra.prepUrl && (
              <a
                href={roleExtra.prepUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-aurora inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-white"
              >
                Start Preparing on {roleExtra.prepLabel} <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
