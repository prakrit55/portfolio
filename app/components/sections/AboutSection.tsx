import React from "react";
import Image from "next/image";
import Card from "../Card";
import { Timeline, TimelineItem } from "../Timeline";
import { Briefcase } from "lucide-react";

const AboutSection: React.FC = () => {
  return (
    <div className="animate-fade-in-up">
      <div className="flex flex-col md:flex-row justify-evenly items-center gap-6 rounded-lg p-3 text-center md:text-left">
        <div className="">
          <h2 className="mb-4 text-xl font-permanent">Who am I ?</h2>
          <p className="text-2xl md:text-3xl">Prakriti Mandal</p>
          <p className="text-xl md:text-2xl">DevOps Engineer</p>
        </div>
        <div>
          <Image
            className="w-[120px] h-[120px] md:w-[150px] md:h-[150px] rounded-full border-4 border-emerald-500 shadow-md object-cover"
            src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/prakriti_profile_male.png`}
            alt="Photo of Prakriti Mandal"
            width="150"
            height="150"
          />
        </div>
      </div>

      <hr className="h-px m-6 bg-neutral-quaternary" />

      <div className="p-4 m-4 border border-cyan-200/60 bg-cyan-50/30 rounded-2xl shadow-sm">
        <h2 className="mb-4 text-2xl font-permanent text-cyan-800">Presentation</h2>
        <p className="text-justify">
          Hello there and welcome to my portfolio! <br />
          <br />
          I am a passionate <b>DevOps Engineer</b> with extensive experience deploying, automating, and securing multi-cloud microservices platforms across <b>AWS</b> and <b>GCP</b>. I specialize in scaling environments using <b>Terraform</b>, <b>AWS CDK</b>, and <b>ArgoCD</b> while maintaining strict least-privilege security architectures. <br />
          I have a proven track record of reducing monthly infrastructure spend by up to 15% and cutting deployment times by 50% by leveraging custom Python automation scripts and optimizing CI/CD workflows. I love learning new tools, building resilient systems, and streamlining development pipelines. <br />
          <br />
          <span className="text-xl">-&gt; Download: &nbsp;</span>
          <a
            href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/resume`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline text-xl font-bold">
            Here
          </a>
        </p>
      </div>

      <hr className="h-px m-10 bg-neutral-quaternary" />

      <div className="p-4 m-4 border border-emerald-200/60 bg-emerald-50/30 rounded-2xl shadow-sm">
        <h2 className="mb-4 text-2xl font-permanent text-emerald-800">My work experience</h2>
        <Timeline>
          <TimelineItem date="December 2025 - Present">
            <Card
              title="DevOps Engineer"
              icon={<Briefcase size={24} color="#ffffff" />}
              iconTitle="OneBillionIdeas"
              iconColor="bg-emerald-500">
              <p>
                <b>Architected multi-cloud microservices</b> and secured containerized platforms on AWS & GCP.
              </p>
              <ul className="list-disc list-inside pl-5 mt-4 space-y-2 text-stone-600">
                <li>
                  Spearheaded microservices deployments utilizing AWS serverless (Lambda, API Gateway, CloudFront, ECS Fargate), resolving complex CORS and latency issues.
                </li>
                <li>
                  Hardened infrastructure security using IAM policies, Security Groups, GitHub Secrets, and AWS Secrets Manager.
                </li>
                <li>
                  Accelerated provisioning via Infrastructure as Code (Terraform, AWS CDK) and cut deployment times by <b>50%</b> with parallel pipelines.
                </li>
                <li>
                  Reduced monthly AWS infrastructure spend by <b>15%</b> through a custom Python script auditing underutilized resources.
                </li>
                <li>
                  Engineered automated microservices platform on GCP utilizing modular Terraform, GKE, Cloud Run, Cloud NAT, and Global HTTPS Load Balancer.
                </li>
                <li>
                  Secured GitHub Actions CI/CD pipelines integrating SCA (OWASP), SAST (Semgrep), Trivy, and OWASP ZAP gates.
                </li>
              </ul>
            </Card>
          </TimelineItem>
          <TimelineItem date="March 2025 - July 2025">
            <Card
              title="DevOps Engineer"
              icon={<Briefcase size={24} color="#ffffff" />}
              iconTitle="Codelogicx"
              iconColor="bg-blue-400">
              <p>
                <b>DevOps strategy</b> and infrastructure cost reduction in hybrid Linux environments.
              </p>
              <ul className="list-disc list-inside pl-5 mt-4 space-y-2 text-stone-600">
                <li>
                  Achieved a <b>60% infrastructure cost reduction</b> by migrating frontend to CloudFront, containerizing backend on ECS, implementing ElastiCache, and optimizing RDS deployments.
                </li>
                <li>
                  Migrated RabbitMQ from standalone EC2 instances to an EKS cluster, enhancing scalability and reliability.
                </li>
                <li>
                  Engineered automated CI/CD pipelines using Bitbucket, AWS CodePipeline, CodeBuild, and CodeDeploy.
                </li>
                <li>
                  Implemented comprehensive observability stack using CloudWatch, Prometheus, and Grafana for real-time alerting.
                </li>
                <li>
                  Deployed Qdrant Vector DB on EC2 to support AI/ML capabilities.
                </li>
              </ul>
            </Card>
          </TimelineItem>
        </Timeline>
      </div>
    </div>
  );
};

export default AboutSection;
