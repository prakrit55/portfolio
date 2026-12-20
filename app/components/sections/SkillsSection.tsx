import React from "react";
import Card from "../Card";
import { Timeline, TimelineItem } from "../Timeline";
import { Server, Wallpaper, Database, Shield, GraduationCap, Award, Terminal, Cloud } from "lucide-react";

const SkillsSection: React.FC = () => {
  return (
    <div className="animate-fade-in-up">
      <div className=" text-center p-3">
        <h2 className="text-2xl font-permanent">Skills and Education</h2>
      </div>

      <hr className="h-px m-6 bg-neutral-quaternary" />

      <div className="skills-shit p-4 m-4 border border-indigo-200/60 bg-indigo-50/30 rounded-2xl shadow-sm">
        <h2 className="pb-4 text-2xl font-permanent text-indigo-800">My Skills</h2>
        <div className="lg:grid lg:grid-cols-2">
          <Card
            title="Programming"
            icon={<Terminal size={24} strokeWidth={1.75} color="#ffffff" />}
            elements={["Golang", "Python", "Bash/Shell scripting", "JavaScript", "TypeScript"]}
            iconColor="bg-indigo-500"
          />
          <Card
            title="Cloud Platforms"
            icon={<Cloud size={24} strokeWidth={1.75} color="#ffffff" />}
            elements={["AWS", "GCP"]}
            iconColor="bg-blue-400"
          />
          <Card
            title="Containers & Orchestration"
            icon={<Server size={24} strokeWidth={1.75} color="#ffffff" />}
            elements={["Kubernetes", "Docker", "GKE", "EKS", "ECS", "Rancher"]}
            iconColor="bg-teal-500"
          />
          <Card
            title="CI/CD & GitOps"
            icon={<Wallpaper size={24} strokeWidth={1.75} color="#ffffff" />}
            elements={["GitHub Actions", "GitLab CI", "Bitbucket Pipelines", "AWS CodePipeline", "ArgoCD", "Helm", "Kustomize"]}
            iconColor="bg-emerald-500"
          />
          <Card
            title="Infrastructure as Code & Security"
            icon={<Shield size={24} strokeWidth={1.75} color="#ffffff" />}
            elements={["Terraform", "AWS CDK", "Packer", "Trivy", "Snyk", "SonarQube", "OWASP ZAP"]}
            iconColor="bg-pink-500"
          />
          <Card
            title="Observability & Databases"
            icon={<Database size={24} strokeWidth={1.75} color="#ffffff" />}
            elements={["Prometheus", "Grafana", "CloudWatch", "FluentD", "PostgreSQL", "DynamoDB", "Cloud SQL", "Qdrant DB"]}
            iconColor="bg-amber-500"
          />
        </div>
      </div>

      <hr className="h-px m-10 bg-neutral-quaternary" />

      <div className="Education-shit p-4 m-4 border border-purple-200/60 bg-purple-50/30 rounded-2xl shadow-sm">
        <h2 className="pb-4 text-2xl font-permanent text-purple-800">My Education & Certifications</h2>
        <Timeline>
          <TimelineItem date="July 2021 - July 2025">
            <Card
              title="Bachelor of Technology in Computer Science and Engineering"
              icon={<GraduationCap size={24} color="#ffffff" />}
              iconTitle="MAKAUT (Maulana Abul Kalam Azad University of Technology)"
              text="West Bengal, India"
              elements={["Software Engineering", "Cloud Computing", "Computer Networks", "Database Systems"]}
              iconColor="bg-purple-500"
            />
          </TimelineItem>
          <TimelineItem date="Certifications">
            <Card
              title="Professional Certifications"
              icon={<Award size={24} color="#ffffff" />}
              iconTitle="Verified Badges"
              iconColor="bg-orange-500">
              <ul className="list-disc list-inside pl-2 space-y-1 text-stone-600 font-bold">
                <li>Certified Kubernetes Administrator (CKA)</li>
                <li>Google Cloud Certified: Professional Cloud Architect</li>
                <li>Microsoft Certified: Azure Administrator Associate</li>
                <li>Fundamentals for Kyverno</li>
              </ul>
            </Card>
          </TimelineItem>
        </Timeline>
      </div>
    </div>
  );
};

export default SkillsSection;
