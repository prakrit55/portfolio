"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ResumePage() {
  React.useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    const originalHeight = document.body.style.height;

    document.body.style.overflow = "auto";
    document.body.style.height = "auto";

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.height = originalHeight;
    };
  }, []);

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 py-8 px-4 sm:px-6 lg:px-8 print:bg-white print:py-0 print:px-0">
      {/* Top Header Controls - Hidden during Print */}
      <header className="max-w-[800px] mx-auto flex justify-between items-center mb-6 print:hidden">
        <Link
          href="/"
          className="flex items-center gap-2 text-stone-600 hover:text-stone-900 font-medium transition-colors group text-sm"
          style={{ fontFamily: "sans-serif" }}
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
          Back to Portfolio
        </Link>
        <a
          href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/docs/resumeprakriti.pdf`}
          download="Prakriti_Mandal_Resume.pdf"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs font-semibold shadow-sm transition-colors"
          style={{ fontFamily: "sans-serif" }}
        >
          Download PDF
        </a>
      </header>

      {/* A4 Clean Document Sheet */}
      <main 
        className="max-w-[800px] mx-auto bg-white border border-stone-200 shadow-md p-8 sm:p-12 md:p-16 text-black print:border-none print:shadow-none print:p-0"
        style={{ fontFamily: "'Times New Roman', Times, serif" }}
      >
        {/* Name and Header */}
        <div className="text-center mb-6">
          <h1 className="text-[28px] font-bold text-black mb-1">Prakriti Mandal</h1>
          <div className="text-[13px] text-stone-900 flex flex-wrap justify-center gap-x-2 gap-y-0.5">
            <span>Kolkata, West Bengal</span>
            <span>|</span>
            <span>+91 8617443575</span>
            <span>|</span>
            <a href="mailto:prakritimandal611@gmail.com" className="hover:underline">prakritimandal611@gmail.com</a>
            <span>|</span>
            <a href="https://www.linkedin.com/in/prakriti-mandal-030239239/" target="_blank" rel="noopener noreferrer" className="hover:underline">
              linkedin.com/in/prakriti-mandal
            </a>
          </div>
        </div>

        {/* Summary */}
        <section className="mb-5">
          <h2 className="text-[14px] font-bold uppercase text-black border-b border-black pb-0.5 mb-2">
            Summary
          </h2>
          <p className="text-[13px] leading-[1.4] text-justify text-stone-900">
            DevOps Engineer with extensive experience deploying and securing multi-cloud microservices platforms across AWS and GCP. Proficient in scaling environments using Terraform, AWS CDK, and ArgoCD while maintaining strict least-privilege security architectures. Proven track record of cutting deployment times by 50% and driving a 15% reduction in infrastructure spend.
          </p>
        </section>

        {/* Technical Skills */}
        <section className="mb-5">
          <h2 className="text-[14px] font-bold uppercase text-black border-b border-black pb-0.5 mb-2">
            Technical Skills
          </h2>
          <div className="text-[13px] leading-[1.4] text-stone-900 space-y-1">
            <p>
              <strong>Cloud Platforms:</strong> AWS (EC2, EKS, ECS, Lambda, RDS, CloudFront, S3, Route53, VPC, CloudWatch), GCP (VPC, VMs, IAM, GCP Monitoring, GCS, CloudRun, Cloud Run Functions, Cloud SQL, Secrets Manager, GKE)
            </p>
            <p>
              <strong>Container & Orchestration:</strong> Kubernetes, Docker, GKE, EKS, ECS, Rancher, K9s, Helm, Kustomize, K8sgpt
            </p>
            <p>
              <strong>CI/CD & GitOps:</strong> AWS CodePipeline/CodeBuild/CodeDeploy, Bitbucket Pipelines, GitLab CI, GitHub Actions, ArgoCD
            </p>
            <p>
              <strong>Infrastructure as Code:</strong> Terraform, Packer, CDK
            </p>
            <p>
              <strong>Monitoring & Observability:</strong> Prometheus, Grafana, CloudWatch, Fluentbit, Loki, Thanos, Grafana Tempo
            </p>
            <p>
              <strong>Security & Compliance:</strong> Trivy, Snyk, SonarQube, OWASP Dependency Check, Zap
            </p>
            <p>
              <strong>Databases:</strong> RDS (PostgreSQL/MySQL), DynamoDB, Cloud SQL, ElasticSearch
            </p>
          </div>
        </section>

        {/* Experience */}
        <section className="mb-5">
          <h2 className="text-[14px] font-bold uppercase text-black border-b border-black pb-0.5 mb-3">
            Experience
          </h2>

          {/* Job 1 */}
          <div className="mb-5">
            <div className="flex justify-between items-baseline text-[13px] font-bold text-black mb-0.5">
              <span>OneBillionIdeas</span>
              <span className="font-normal text-stone-900">Kolkata, West Bengal, India</span>
            </div>
            <div className="flex justify-between items-baseline text-[12.5px] italic text-stone-800 mb-1.5">
              <span>DevOps Engineer</span>
              <span className="not-italic font-medium">December 2025 – Present</span>
            </div>
            <ul className="list-disc list-outside ml-4 pl-1 text-[12.5px] leading-[1.4] text-stone-900 space-y-1.5 text-justify">
              <li>
                Architected and spearheaded microservices deployments utilizing AWS serverless and containerized services, including Lambda, API Gateway, CloudFront, and ECS Fargate; optimized configurations to mitigate latency issues and resolve complex CORS policies.
              </li>
              <li>
                Hardened AWS infrastructure security by implementing the principle of least privilege via granular IAM policies, restricting inbound/outbound traffic for EC2 and Lambda via Security Groups, and securely managing sensitive credentials using GitHub Secrets and AWS Secrets Manager.
              </li>
              <li>
                Accelerated multi-environment provisioning via Infrastructure as Code (Terraform, AWS CDK), and optimized CI/CD pipelines to cut deployment times by 50% by restructuring microservices workflows to run in parallel.
              </li>
              <li>
                Reduced monthly AWS infrastructure spend by 15% within a single billing cycle by engineering a custom Python automation script to audit and remediate underutilized resources across multi-cloud environments.
              </li>
              <li>
                Engineered a fully automated microservices platform on GCP utilizing modular Terraform with GCS remote state locking to manage isolated frontend/backend stacks for reliable environment staging and team collaboration.
              </li>
              <li>
                Secured network architecture and application endpoints by designing a custom VPC with Cloud NAT, enforcing ingress-locking on Cloud Run (v2) to route all external traffic through a Global HTTPS Load Balancer with edge-terminated SSL.
              </li>
              <li>
                Engineered a secure, matrix-based GitHub Actions CI/CD pipeline automating SCA (OWASP), SAST (Semgrep), container scanning (Trivy), and DAST (OWASP ZAP) gates before deploying containerized microservices to Google Cloud Run.
              </li>
              <li>
                Streamlined release management via a GitHub Actions CI/CD pipeline targeting Artifact Registry, using Secret Manager to dynamically inject IAM-scoped environment variables without hardcoded credentials.
              </li>
              <li>
                Deployed and managed microservices on the EKS platform, exposing applications through Ingress and utilizing Helm and ArgoCD for deployment.
              </li>
            </ul>
          </div>

          {/* Job 2 */}
          <div className="mb-4">
            <div className="flex justify-between items-baseline text-[13px] font-bold text-black mb-0.5">
              <span>Codelogicx</span>
              <span className="font-normal text-stone-900">Kolkata, West Bengal, India</span>
            </div>
            <div className="flex justify-between items-baseline text-[12.5px] italic text-stone-800 mb-1.5">
              <span>DevOps Engineer</span>
              <span className="not-italic font-medium">March 2025 – July 2025</span>
            </div>
            <ul className="list-disc list-outside ml-4 pl-1 text-[12.5px] leading-[1.4] text-stone-900 space-y-1.5 text-justify">
              <li>
                Architected company-wide DevOps strategy for hybrid Linux environments (Ubuntu, Amazon Linux), establishing CI/CD best practices and infrastructure automation standards.
              </li>
              <li>
                Achieved 60% infrastructure cost reduction by migrating frontend to CloudFront, containerizing backend on ECS, implementing ElastiCache for caching, optimizing cross-region RDS deployments, and leveraging ECR for artifacts.
              </li>
              <li>
                Migrated RabbitMQ from EC2 to EKS cluster, reducing operational costs while improving scalability and reliability of message queuing infrastructure.
              </li>
              <li>
                Engineered automated CI/CD pipelines using Bitbucket, AWS CodePipeline, CodeBuild, and CodeDeploy, configuring NPM-compatible EC2 environments with Nginx and Caddy reverse proxies.
              </li>
              <li>
                Implemented comprehensive observability stack using CloudWatch, Prometheus, and Grafana for real-time monitoring and alerting.
              </li>
              <li>
                Configured Kubernetes ingress controllers with SSL certificates using AWS ACM for secure service-to-service communication.
              </li>
              <li>
                Deployed Qdrant Vector DB on EC2 to enable AI/ML vector search capabilities within production applications.
              </li>
            </ul>
          </div>
        </section>

        {/* Education */}
        <section className="mb-5">
          <h2 className="text-[14px] font-bold uppercase text-black border-b border-black pb-0.5 mb-2">
            Education
          </h2>
          <div>
            <div className="flex justify-between items-baseline text-[13px] font-bold text-black mb-0.5">
              <span>Maulana Abul Kalam Azad University of Technology (MAKAUT)</span>
              <span className="font-normal text-stone-900">West Bengal, India</span>
            </div>
            <div className="flex justify-between items-baseline text-[12.5px] text-stone-800">
              <span className="italic">Bachelor of Technology in Computer Science and Engineering</span>
              <span className="font-medium">July 2021 – July 2025</span>
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section>
          <h2 className="text-[14px] font-bold uppercase text-black border-b border-black pb-0.5 mb-2">
            Certifications
          </h2>
          <div className="text-[13px] leading-[1.4] text-stone-900">
            <p>
              Certified Kubernetes Administrator (CKA) | Google Certified: Professional Cloud Architect | Microsoft Certified: Azure Administrator Associate | Fundamentals for Kyverno
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
