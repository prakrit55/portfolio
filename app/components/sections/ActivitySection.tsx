import React, { useState, useEffect } from "react";
import { Linkedin, Rss, ArrowUpRight, Calendar, Award, Code, GraduationCap, Loader2 } from "lucide-react";

interface BlogPost {
  title: string;
  pubDate: string;
  link: string;
  description: string;
  categories: string[];
}

interface LinkedInPost {
  title: string;
  date: string;
  link: string;
  text: string;
  type: "certification" | "project" | "community";
  image?: string;
}

const MEDIUM_USERNAME = "prakritimandal611";

const DEFAULT_STATIC_BLOGS: BlogPost[] = [
  {
    title: "Automating Multi-Region EKS Deployments with Terraform and GitLab CI",
    pubDate: "2026-05-12",
    link: "https://medium.com/@prakritimandal611",
    description: "A comprehensive guide on deploying highly available, production-grade Amazon EKS clusters across multiple AWS regions using Terraform configurations, custom modules, and automated GitLab CI/CD pipelines.",
    categories: ["AWS", "Kubernetes", "Terraform", "GitOps"],
  },
  {
    title: "Securing GKE Clusters with Kyverno Policies",
    pubDate: "2026-03-24",
    link: "https://medium.com/@prakritimandal611",
    description: "Learn how to enforce policy as code in GKE using Kyverno. This post covers configuring mutating/validating policies, securing workload defaults, and generating compliance reports.",
    categories: ["GCP", "Kubernetes", "Kyverno", "Security"],
  },
  {
    title: "Optimizing Cloud Costs: Reducing AWS and GCP Expenses by 45%",
    pubDate: "2026-01-15",
    link: "https://medium.com/@prakritimandal611",
    description: "A walkthrough of our cloud optimization audit. We explore automated resource scaling, spot instances scheduling, serverless migrations, and Postgres/Qdrant database query tuning.",
    categories: ["Cost Optimization", "AWS", "GCP", "Postgres"],
  }
];

const LINKEDIN_POSTS: LinkedInPost[] = [
  {
    title: "Certified Kubernetes Administrator (CKA)",
    date: "November 2026",
    link: "https://www.credly.com/badges/69fd2f7e-3c2e-46a9-a47f-d6b875f07774/linked_in_profile",
    text: "Excited to share that I have earned the Certified Kubernetes Administrator (CKA) certification from the Cloud Native Computing Foundation (CNCF)! Issued November 3, 2026 (valid through November 2, 2028).",
    type: "certification",
    image: "/kubernetes-cka-color.png"
  },
  {
    title: "Google Cloud Certified: Professional Cloud Architect",
    date: "Recently",
    link: "https://www.credly.com/earner/earned/badge/b9c427b4-8093-4bdc-90e5-930142324b1c",
    text: "Thrilled to share that I have successfully achieved the Google Cloud Certified Professional Cloud Architect certification! Ready to leverage this to design, develop, and manage robust, secure, scalable, highly available, and dynamic Google Cloud solutions.",
    type: "certification",
    image: "/professional-cloud-architect-certification.png"
  },
  {
    title: "Automating Secret Rotation for Zero-Downtime ECS Deployments",
    date: "1 week ago",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7479217387527913472/",
    text: "Implemented a fully automated credential rotation workflow using AWS Secrets Manager, CloudTrail, EventBridge Rules, and AWS Lambda to rotate RDS database passwords with zero-downtime rolling deployments on ECS.",
    type: "project",
    image: "/aws_secret_rotation.png"
  },
  {
    title: "Production-Grade GCP Cloud Infrastructure with Terraform",
    date: "2 weeks ago",
    link: "https://www.linkedin.com/posts/prakriti-mandal-030239239_terraform-gcp-cloudrun-share-7476341918550056960-ZkPb/",
    text: "Designed and provisioned a highly available GCP architecture using Terraform modules, featuring Cloud Run serverless services, Cloud SQL Postgres database instances, Secret Manager, Container Registry, and Cloud DNS behind an HTTPS Load Balancer.",
    type: "project",
    image: "/gcp_terraform.png"
  },
  {
    title: "Shift-Left Security: Building a Modern DevSecOps Pipeline in GitHub Actions",
    date: "3 weeks ago",
    link: "https://www.linkedin.com/posts/prakriti-mandal-030239239_devsecops-githubactions-cloudsecurity-share-7474120358716043264-3S2b/",
    text: "Designed and implemented a comprehensive DevSecOps pipeline in GitHub Actions using Shift-Left security practices. The pipeline integrates automated code linting, SAST (Static Application Security Testing), SCA (Software Composition Analysis), Docker container vulnerability scanning, and automated deployment.",
    type: "project",
    image: "/devsecops_pipeline.png"
  },
];

const ActivitySection: React.FC = () => {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@${MEDIUM_USERNAME}`);
        const data = await res.json();
        
        if (data.status === "ok" && data.items && data.items.length > 0) {
          // Parse HTML content from description to text summary
          const parsedItems = data.items.map((item: any) => {
            // strip HTML tags to make a clean description snippet
            const cleanText = item.description
              ? item.description.replace(/<[^>]*>/g, "").substring(0, 160) + "..."
              : "";
            return {
              title: item.title,
              pubDate: item.pubDate ? item.pubDate.split(" ")[0] : "",
              link: item.link,
              description: cleanText,
              categories: item.categories || ["DevOps", "Tech"],
            };
          });
          setBlogs(parsedItems.slice(0, 3));
        } else {
          setBlogs(DEFAULT_STATIC_BLOGS);
        }
      } catch (err) {
        setBlogs(DEFAULT_STATIC_BLOGS);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  const getLinkedInIcon = (type: string) => {
    switch (type) {
      case "certification":
        return <Award size={20} className="text-amber-600" />;
      case "project":
        return <Code size={20} className="text-emerald-600" />;
      default:
        return <GraduationCap size={20} className="text-indigo-600" />;
    }
  };

  return (
    <div className="animate-fade-in-up">
      <div className="text-center p-3">
        <h2 className="text-2xl font-permanent text-stone-850">Activity & Blog</h2>
      </div>
      <hr className="h-px m-6 bg-neutral-quaternary" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-4">
        {/* Left Column: Medium Blogs */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 pb-2">
            <Rss size={24} className="text-orange-500" />
            <h3 className="text-xl font-permanent text-stone-800">Medium Articles</h3>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center p-8 bg-orange-50/20 border border-orange-200/50 rounded-2xl animate-pulse">
              <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
              <span className="ml-2 text-stone-600 font-medium">Fetching recent articles...</span>
            </div>
          ) : (
            <div className="space-y-4">
              {blogs.map((blog, idx) => (
                <a
                  key={idx}
                  href={blog.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-4 border border-orange-200/60 bg-orange-50/20 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 group">
                  <div className="flex justify-between items-start gap-2 mb-1">
                    <h4 className="font-bold text-stone-800 group-hover:text-orange-600 transition-colors duration-200 text-base">
                      {blog.title}
                    </h4>
                    <ArrowUpRight size={18} className="text-stone-400 group-hover:text-orange-600 shrink-0 transition-colors" />
                  </div>
                  
                  <div className="flex items-center gap-1.5 text-xs text-stone-500 mb-2.5">
                    <Calendar size={13} />
                    <span>{blog.pubDate}</span>
                  </div>

                  <p className="text-xs text-stone-600 mb-3 line-clamp-3 leading-relaxed">
                    {blog.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {blog.categories.slice(0, 3).map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className="px-2 py-0.5 text-[10px] font-semibold bg-orange-100/55 text-orange-800 border border-orange-200/30 rounded-md capitalize">
                        {tag}
                      </span>
                    ))}
                  </div>
                </a>
              ))}
              
              <a
                href={`https://medium.com/@${MEDIUM_USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 p-3 border border-orange-200/60 bg-white hover:bg-orange-50/30 text-orange-700 font-bold rounded-2xl shadow-sm text-sm transition-all duration-200">
                View all Medium Blogs <ArrowUpRight size={16} />
              </a>
            </div>
          )}
        </div>

        {/* Right Column: LinkedIn highlights */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 pb-2">
            <Linkedin size={24} className="text-blue-600" />
            <h3 className="text-xl font-permanent text-stone-800">LinkedIn Feed</h3>
          </div>

          <div className="space-y-4">
            {LINKEDIN_POSTS.map((post, idx) => (
              <a
                key={idx}
                href={post.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-4 border border-blue-200/60 bg-blue-50/20 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 group">
                <div className="flex items-start gap-2.5 mb-1.5">
                  <div className="p-1.5 bg-white rounded-lg shadow-sm border border-stone-100 shrink-0">
                    {getLinkedInIcon(post.type)}
                  </div>
                  <div className="flex justify-between items-start gap-2 w-full">
                    <h4 className="font-bold text-stone-800 group-hover:text-blue-600 transition-colors duration-200 text-base leading-snug">
                      {post.title}
                    </h4>
                    <ArrowUpRight size={18} className="text-stone-400 group-hover:text-blue-600 shrink-0 transition-colors" />
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-stone-500 mb-2.5 ml-9">
                  <Calendar size={13} />
                  <span>{post.date}</span>
                </div>

                <p className="text-xs text-stone-600 leading-relaxed ml-9">
                  {post.text}
                </p>

                {post.image && (
                  <div className="mt-3 ml-9 rounded-lg overflow-hidden border border-stone-200/50 max-h-36 shadow-sm bg-white flex items-center justify-center">
                    <img
                      src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${post.image}`}
                      alt={post.title}
                      className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = "none";
                      }}
                    />
                  </div>
                )}
              </a>
            ))}

            <a
              href="https://www.linkedin.com/in/prakriti-mandal-030239239/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-3 border border-blue-200/60 bg-white hover:bg-blue-50/30 text-blue-700 font-bold rounded-2xl shadow-sm text-sm transition-all duration-200">
              View LinkedIn Profile <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivitySection;
