import React from "react";
import Card from "../Card";
import { Cloud, ShieldCheck, Boxes, Activity } from "lucide-react";

const ProjectsSection: React.FC = () => {
  return (
    <div className="animate-fade-in-up">
      <div className=" text-center p-3">
        <h2 className="text-2xl font-permanent">Projects and Case Studies</h2>
      </div>

      <hr className="h-px m-6 bg-neutral-quaternary" />

      <div className="p-4 m-4 border border-amber-200/60 bg-amber-50/30 rounded-2xl shadow-sm">
        <div className="">
          <Card
            title="Multi-Cloud Microservices & Serverless Platform"
            icon={<Cloud size={24} color="#ffffff" />}
            iconTitle="Architecture Design"
            iconColor="bg-blue-500"
            elements={["AWS Lambda", "ECS Fargate", "CloudFront", "GCP Cloud Run", "GKE", "Terraform", "AWS CDK"]}>
            <p className="text-justify mb-4 text-stone-600">
              Designed and provisioned resilient microservices infrastructures across both <b>AWS</b> and <b>GCP</b>. 
              Utilized modular Infrastructure as Code to ensure reproducible staging and production environments, while setting up 
              Global HTTPS Load Balancers with edge-terminated SSL to secure endpoints.
            </p>
          </Card>

          <Card
            title="Automated DevSecOps Pipeline"
            icon={<ShieldCheck size={24} color="#ffffff" />}
            iconTitle="Security Automation"
            iconColor="bg-emerald-500"
            elements={["GitHub Actions", "OWASP Dependency Check", "Semgrep", "Trivy", "OWASP ZAP", "GitLab CI"]}>
            <p className="text-justify mb-4 text-stone-600">
              Engineered security-first Git/CI pipelines that automate <b>SCA, SAST, container scanning, and DAST</b> 
              vulnerability gates before application deployment. Used secure secret ingestion mechanisms to avoid hardcoded credentials.
            </p>
          </Card>

          <Card
            title="High-Availability GitOps & Kubernetes Orchestration"
            icon={<Boxes size={24} color="#ffffff" />}
            iconTitle="Container Orchestration"
            iconColor="bg-pink-500"
            elements={["AWS EKS", "GKE", "ArgoCD", "Helm", "Kustomize", "Ingress Controllers"]}>
            <p className="text-justify mb-4 text-stone-600">
              Deployed enterprise containerized applications on EKS and GKE clusters. Automated releases and state synchronization 
              between repositories and cluster environments via <b>Helm charts and ArgoCD GitOps pipelines</b>, optimizing traffic 
              routing through Kubernetes Ingresses.
            </p>
          </Card>

          <Card
            title="Observability Stack & Cost Optimization Engines"
            icon={<Activity size={24} color="#ffffff" />}
            iconTitle="Telemetry & Cost Auditing"
            iconColor="bg-amber-500"
            elements={["Prometheus", "Grafana", "CloudWatch", "Python Automation", "ElastiCache"]}>
            <p className="text-justify mb-4 text-stone-600">
              Set up comprehensive metrics collection and dashboards for real-time application health monitoring. 
              Developed automated Python scripts that audit multi-cloud setups for idle resources, generating cost savings 
              of <b>15% to 60%</b> across AWS and GCP systems.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProjectsSection;
