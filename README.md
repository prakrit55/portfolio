# GCP Platform & DevSecOps Engineer: Master Tech Stack & Capability Matrix

## 📋 Overview
This document consolidates and synthesizes the aggregated tools, technologies, core responsibilities, and technical competencies across enterprise DevOps, GCP Platform Engineering, DevSecOps, and AI/ML Infrastructure roles.

---

## 🛠️ Master Aggregated Tools & Technologies

### 1. Cloud Platforms & Compute Infrastructure
* **Google Cloud Platform (GCP):** Compute Engine (VMs), Google Kubernetes Engine (GKE), Cloud Run, Cloud Functions, Cloud Storage (GCS), Cloud SQL, Pub/Sub, Vertex AI / GPU & TPU Node Pools.
* **Amazon Web Services (AWS):** EC2, ELB, RDS, Lambda, VPC, EKS.
* **Workload Environments:** Multi-Environment Isolation (Dev, Test, Prod), Serverless Architectures, Virtual Machines, Multi-Tenant SaaS Systems.

### 2. Infrastructure as Code (IaC) & Configuration Management
* **Declarative IaC Frameworks:** Terraform (*Modular Architecture, Reusable Modules, GCS Remote State & Locking*), Pulumi, AWS CloudFormation, GCP Deployment Manager.
* **Package & Deployment Management:** Helm Charts.
* **Configuration Automation:** Ansible.

### 3. Kubernetes, AI/ML Workloads & Service Mesh
* **Orchestration & Autoscaling:** Kubernetes (GKE & EKS), Cluster Autoscaler, Horizontal/Vertical Pod Autoscalers, Node Pool Tuning (GPU/TPU).
* **ML Workload Orchestration:** Kubeflow, Argo Workflows.
* **Traffic & Mesh Management:** Istio Service Mesh, NGINX Ingress Controller, Envoy Proxy.

### 4. Spatial Data & High-Performance Databases
* **Geospatial Tools & Engines:** PostGIS, `pg_tileserv`.
* **Database Management Systems:** PostgreSQL, Cloud SQL, Connection Pooling (*PgBouncer*), DB Performance Tuning & Query Optimization.

### 5. GitOps, CI/CD & Pipeline Security
* **GitOps Engines:** ArgoCD.
* **Deployment Strategies:** Blue/Green Deployments, Canary Releases, Progressive Delivery.
* **Pipeline Orchestrators:** GitHub Actions, GitLab CI, Google Cloud Build, Google Cloud Deploy, AWS CodePipeline, Jenkins.
* **Pipeline Security Scanning (Shift-Left):** SonarQube, Trivy, Grype, Checkov, Tfsec, Snyk.

### 6. Cloud Security, Governance & CSPM
* **CSPM Platforms:** Wiz, Prisma Cloud, Orca Security, Microsoft Defender for Cloud, GCP Security Command Center (SCC).
* **Policy as Code (PaC):** Open Policy Agent (OPA), HashiCorp Sentinel, GCP Organization Policies, IAM Policy Controller.
* **Identity & Secret Management:** HashiCorp Vault, GCP Secret Manager, AWS Secrets Manager, Identity & Access Management (IAM) Least Privilege.
* **Network & Workload Protection:** VPC Security Groups, Firewall Rules, Intrusion Detection Systems (IDS), Automated Patch Management.

### 7. Observability, Metrics & Executive Reporting
* **Open Source Observability:** Prometheus, Grafana (*Monitoring the 4 Golden Signals: Latency, Traffic, Errors, Saturation*).
* **Log Aggregation & Analysis:** ELK Stack (Elasticsearch, Logstash, Kibana).
* **Native Cloud Suites:** Google Cloud Operations / Stackdriver, AWS CloudWatch.
* **Risk Visibility:** Executive Security Posture & Compliance Dashboards.

### 8. Automation Languages & Systems Engineering
* **Scripting Languages:** Python (*Advanced DevSecOps & Automation*), Bash, Shell scripting.
* **Networking & OS Internals:** VPC Architecture, Subnetting, Load Balancing (L4/L7), DNS, Linux Kernel Diagnostics & Tuning.

---

## 📊 Complete Technical Capability Matrix

| Functional Domain | GCP Native Solutions | AWS Native Solutions | Open-Source / Agnostic Standards |
| :--- | :--- | :--- | :--- |
| **Infrastructure as Code** | Cloud Deployment Manager | CloudFormation | **Terraform (Modules + GCS State), Helm, Pulumi** |
| **Container & ML Workloads** | GKE (GPU/TPU Pools) | EKS | **Kubeflow, Argo Workflows, Istio, Docker** |
| **Databases & Spatial** | Cloud SQL for PostgreSQL | Aurora PostgreSQL | **PostGIS, pg_tileserv, PgBouncer** |
| **GitOps & Delivery Pipelines**| Cloud Build, Cloud Deploy | CodePipeline | **ArgoCD, GitHub Actions, GitLab CI, Jenkins** |
| **Security & Policy as Code** | Security Command Center | Security Hub | **Wiz, Prisma Cloud, OPA, Sentinel, Checkov** |
| **Secret & Identity Management**| Secret Manager, GCP IAM | Secrets Manager, AWS IAM | **HashiCorp Vault, Least-Privilege Roles** |
| **Observability & Logging** | Cloud Operations (Stackdriver) | CloudWatch | **Prometheus, Grafana, ELK Stack** |
| **Automation & Systems** | — | — | **Python, Bash, Linux Diagnostics, VPC/DNS** |

---

## 🎯 Role-Specific Core Competency Breakdown

### A. GCP Platform Engineering
* Designing and maintaining multi-tenant, multi-environment GCP foundations (Dev/Test/Prod).
* Standardizing infrastructure delivery via modular Terraform repositories with GCS remote state backends.
* Managing core platform primitives: VPC topologies, IAM roles/policies, Cloud Storage, and Compute Engine.

### B. DevSecOps & Cloud Security Automation
* Shifting security left by embedding SAST/DAST, container scanning, and IaC linting directly into CI/CD pipelines.
* Implementing Policy as Code (PaC) using Open Policy Agent (OPA) and Sentinel to block non-compliant deployments.
* Deploying Cloud Security Posture Management (CSPM) suites like Wiz or Prisma Cloud for real-time risk posture monitoring.

### C. Cloud-Native AI/ML & Spatial Data Infrastructure
* Provisioning and tuning GKE clusters with GPU/TPU node pools for AI model inference and training.
* Orchestrating spatial data pipelines using PostGIS, `pg_tileserv`, and connection poolers like PgBouncer.
* Operating GitOps workflows with ArgoCD and progressive deployment strategies (Canary / Blue-Green).

---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
## 📅 Month 1: GCP Core, Production Python & Modular IaC

**Goal:** Build a robust foundation in GCP networking/compute, master Python scripting for real-world tasks, and write enterprise-grade Terraform modules.

### Week 1: Linux, Networking & GCP Foundations
* **Focus Topics:** GCP VPC design, Custom Subnets, Firewall Rules, IAM Least-Privilege, Compute Engine, Linux Kernel Basics, SSH, and System Diagnostics.
* **🐍 Python Skill:** Python fundamentals (`sys`, `os`, `subprocess` modules, handling CLI arguments using `argparse`).
* **🔬 Practical Lab / Experiment:**
  * Build a 2-tier architecture (Public Web Subnet + Private App Subnet) on GCP using Google Cloud Console and `gcloud` CLI.
  * **Python Project:** Write a Python script (`gcp_inventory.py`) using `google-cloud-compute` SDK that lists all running VMs across all regions and exports their details (IP, Status, Machine Type) to a CSV file.

### Week 2: Infrastructure as Code (Terraform) Essentials
* **Focus Topics:** HCL Syntax, Providers, Resources, Variables, Outputs, State File Management, and GCP Remote State in Cloud Storage (GCS) with State Locking using Service Accounts.
* **🐍 Python Skill:** File I/O, JSON/YAML parsing, handling API requests using the `requests` library.
* **🔬 Practical Lab / Experiment:**
  * Provision a multi-region VPC, Cloud Storage bucket, and Service Account purely through Terraform.
  * Store the Terraform state file in a GCS bucket.

### Week 3: Advanced & Modular Terraform Architecture
* **Focus Topics:** Reusable Terraform Modules, Workspaces (Dev/Test/Prod separation), Dynamic Blocks, `for_each`, and Terraform State Manipulation (`terraform import`, `state mv`).
* **🐍 Python Skill:** Error handling (`try/except`), structured logging using Python’s `logging` module.
* **🔬 Practical Lab / Experiment:**
  * Build a custom, reusable Terraform module for GCP Compute Engine and Cloud SQL with automated backups.
  * **Python Project:** Write a Python script that parses Terraform output files (`terraform output -json`) and dynamically generates an `Ansible` or SSH inventory file.

### Week 4: CI/CD Foundations with Terraform & GitHub Actions
* **Focus Topics:** GitHub Actions, Google Cloud Build, Workload Identity Federation (Keyless GCP authentication from GitHub), `fmt`, `validate`, and `tflint`.
* **🐍 Python Skill:** Interacting with REST APIs, handling JSON payloads.
* **🔬 Practical Lab / Experiment:**
  * Create a GitHub Actions pipeline that triggers on Pull Requests to run `terraform fmt`, `terraform validate`, `tflint`, and `terraform plan`.
  * Automatically post the `terraform plan` output as a comment on the GitHub Pull Request using a Python script.

---

## 📅 Month 2: Kubernetes (GKE), Spatial Data & GitOps Workflows

**Goal:** Master container orchestration, deploy high-performance spatial databases, and implement GitOps delivery pipelines.

### Week 5: Containerization & Docker Mastery
* **Focus Topics:** Dockerfile best practices, multi-stage builds, image optimization, security vulnerability scanning (`Trivy`), and Docker Compose.
* **🐍 Python Skill:** Building lightweight web servers/APIs using `FastAPI` or `Flask`.
* **🔬 Practical Lab / Experiment:**
  * Containerize a Python FastAPI application with a multi-stage Dockerfile to keep image sizes under 50MB.
  * Scan the Docker image with `Trivy` in a local CI/CD pipeline and fail the build if high/critical vulnerabilities are detected.

### Week 6: Google Kubernetes Engine (GKE) Fundamentals
* **Focus Topics:** GKE Cluster Architecture, Autopilot vs. Standard Clusters, Pods, Deployments, Services (ClusterIP, NodePort, LoadBalancer), Ingress Controllers, and ConfigMaps/Secrets.
* **🐍 Python Skill:** Kubernetes Python Client SDK (`kubernetes` library).
* **🔬 Practical Lab / Experiment:**
  * Provision a GKE cluster using your Terraform modules from Month 1.
  * **Python Project:** Write a Python script (`k8s_pod_cleaner.py`) using the Kubernetes Python Client to automatically find and clean up Evicted or `CrashLoopBackOff` pods across namespaces.

### Week 7: Helm & GitOps with ArgoCD
* **Focus Topics:** Helm Templating, `values.yaml`, Helm Chart Release Management, GitOps Principles, and ArgoCD Installation & Configuration.
* **🐍 Python Skill:** Manipulating YAML files using `PyYAML`.
* **🔬 Practical Lab / Experiment:**
  * Package a microservice application into a Helm chart.
  * Deploy ArgoCD onto your GKE cluster and set up an ArgoCD Application pointing to a GitHub repo (GitOps pull model) to automatically deploy changes upon commit.

### Week 8: Spatial Data Infrastructure (PostGIS & pg_tileserv)
* **Focus Topics:** Cloud SQL for PostgreSQL, PostGIS extension enablement, spatial query tuning, connection pooling with `PgBouncer`, and vector tile serving with `pg_tileserv`.
* **🐍 Python Skill:** Database connectivity using Python (`psycopg2`, `SQLAlchemy`, `GeoPandas`).
* **🔬 Practical Lab / Experiment:**
  * Deploy a Cloud SQL PostgreSQL database with PostGIS extensions via Terraform.
  * Run `pg_tileserv` in GKE to serve spatial vector tiles.
  * **Python Project:** Write a Python ETL script that ingests geospatial JSON/GeoJSON data, runs spatial transformations using `GeoPandas`, and writes it into PostGIS.

---

## 📅 Month 3: DevSecOps, Policy as Code, CSPM & AI/ML Workloads

**Goal:** Embed security into every stage of the pipeline, automate compliance, and optimize Kubernetes for AI/ML workloads.

### Week 9: Shift-Left Security in CI/CD & Secret Management
* **Focus Topics:** Static Application Security Testing (SAST), IaC Security Scanning (`Checkov`, `Tfsec`), GCP Secret Manager, and HashiCorp Vault integration with GKE via Workload Identity.
* **🐍 Python Skill:** Automating security report generation and notification alerts (Slack/Teams webhooks).
* **🔬 Practical Lab / Experiment:**
  * Integrate `Checkov` and `Snyk` into your GitHub Actions pipeline to block Terraform PRs that contain open firewall rules or unencrypted storage buckets.
  * **Python Project:** Write a Python script that parses `Checkov` JSON reports and sends formatted Slack notifications for failed security checks.

### Week 10: Policy as Code (PaC) & GCP Governance
* **Focus Topics:** Open Policy Agent (OPA), Rego language, GCP Organization Policies, and HashiCorp Sentinel.
* **🐍 Python Skill:** Parsing complex nested JSON/YAML objects and string manipulation.
* **🔬 Practical Lab / Experiment:**
  * Write OPA Rego policies that enforce rules such as: "All Cloud Storage buckets must have uniform bucket-level access enabled" and "No EC2/Compute Engine instances can have public IP addresses."
  * Test OPA policies against Terraform `plan` output JSON files before running `terraform apply`.

### Week 11: CSPM & Cloud Risk Posture Management
* **Focus Topics:** Cloud Security Posture Management (CSPM) concepts, GCP Security Command Center (SCC), integrations with tools like Wiz/Prisma Cloud, and Automated Remediation.
* **🐍 Python Skill:** Event-driven automation using GCP Cloud Functions (Python runtime).
* **🔬 Practical Lab / Experiment:**
  * Configure GCP Security Health Analytics in SCC.
  * **Python Project:** Create a serverless Cloud Function (in Python) triggered by Pub/Sub that automatically revokes public access from any Cloud Storage bucket flagged as "Publicly Accessible" by SCC.

### Week 12: AI/ML Infrastructure on GKE (GPUs/TPUs)
* **Focus Topics:** GPU/TPU Node Pools in GKE, NVIDIA CUDA Drivers on Kubernetes, Cluster Autoscaler with GPU workloads, and Argo Workflows / Kubeflow basics.
* **🐍 Python Skill:** Working with machine learning libraries/frameworks (`torch`, `tensorflow`, or model API wrappers).
* **🔬 Practical Lab / Experiment:**
  * Create a dedicated GKE GPU node pool (e.g., NVIDIA T4 GPUs) with autoscaling set to 0 when idle.
  * Deploy an ML inference workload (e.g., a HuggingFace model container) wrapped in a Python API that scales up GPU nodes dynamically when request traffic spikes.

---

## 📅 Month 4: Advanced Observability, Performance Tuning & Architecture Capstone

**Goal:** Implement full-stack observability, optimize for performance and cost, and build an end-to-end production platform capstone project.

### Week 13: Full-Stack Observability (Prometheus, Grafana & Golden Signals)
* **Focus Topics:** Prometheus Operator, Grafana Dashboards, Google Cloud Operations (Stackdriver), Log Aggregation, and the 4 Golden Signals (Latency, Traffic, Errors, Saturation).
* **🐍 Python Skill:** Exposing custom application metrics using the `prometheus_client` Python SDK.
* **🔬 Practical Lab / Experiment:**
  * Deploy Prometheus & Grafana via Helm onto GKE.
  * Instrument a Python FastAPI app to export custom metrics (e.g., request count, DB query latency) and visualize them on a custom Grafana dashboard.

### Week 14: Traffic Management & Service Mesh (Istio)
* **Focus Topics:** Service Mesh architecture, Istio Installation, VirtualServices, DestinationRules, Gateway Resources, Blue/Green Deployments, and Canary Releases.
* **🐍 Python Skill:** Automation scripts for traffic splitting and validation.
* **🔬 Practical Lab / Experiment:**
  * Install Istio on GKE and configure mTLS (Mutual TLS) between microservices.
  * Execute a zero-downtime **Canary Release** (90% traffic to v1, 10% traffic to v2) and write a Python script to monitor error rates and automatically trigger a rollback if v2 errors exceed 1%.

### Week 15: FinOps, Cost Optimization & Performance Tuning
* **Focus Topics:** GCP Billing export to BigQuery, Cost Optimization strategies (Preemptible/Spot VMs, Reserved Instances), GKE Resource Requests vs Limits, and Horizontal Pod Autoscaler (HPA) tuning.
* **🐍 Python Skill:** Data querying with Google BigQuery Python SDK (`google-cloud-bigquery`).
* **🔬 Practical Lab / Experiment:**
  * **Python Project:** Write a Python script (`finops_notifier.py`) that queries GCP Billing data in BigQuery, identifies the top 5 most expensive resources over the last 7 days, and flags underutilized GKE nodes or idle VMs.

### Week 16: End-to-End Production Capstone Project
* **Focus Topics:** Multi-environment architecture, complete automation, documentation, and executive dashboarding.
* **🔬 Capstone Project Execution:**
  * **Objective:** Build an enterprise-grade, fully automated Spatial AI platform on GCP from scratch.
  * **Deliverables:**
    1. **IaC:** Terraform modules provisioning multi-region VPC, GKE (with GPU pool), Cloud SQL (PostGIS), GCS, and IAM.
    2. **CI/CD & DevSecOps:** GitHub Actions executing `Checkov`, OPA policies, and automated Terraform apply.
    3. **GitOps:** ArgoCD deploying microservices, `pg_tileserv`, and Python AI inference workloads via Helm.
    4. **Security & Observability:** Strict secret management with Secret Manager, Prometheus/Grafana monitoring, and automated Python incident response handlers.

---

## 🐍 Dedicated Python Growth Cheat Sheet for Platform Engineers

| Application Domain | Key Python Libraries to Master | Practical Use Case |
| :--- | :--- | :--- |
| **GCP SDKs** | `google-cloud-compute`, `google-cloud-storage`, `google-cloud-secret-manager` | Provisioning, auditing, and inspecting cloud assets programmatically |
| **Kubernetes API** | `kubernetes` | Writing custom K8s controllers, operators, and pod clean-up scripts |
| **System & CLI** | `os`, `sys`, `subprocess`, `argparse`, `click` | Wrapping Linux utilities, executing shell commands, building custom CLIs |
| **Data & APIs** | `requests`, `pyyaml`, `json`, `pandas` | Parsing Terraform states, converting security scanner logs, API integrations |
| **Observability** | `prometheus_client`, `logging` | Instrumenting custom apps with metrics and structured JSON logs |
"""
# AWS Competency Matrix: Senior SRE vs. Senior DevOps / Platform Engineer

A practical guide and domain comparison for Senior Site Reliability Engineers (SRE) and Senior DevOps / Platform Engineers navigating Amazon Web Services (AWS).

---

## 1. Executive Summary: Core Philosophy & Focus

While both roles operate at the intersection of systems architecture, software engineering, and infrastructure operations, their primary optimization targets differ:

* **Senior Site Reliability Engineer (SRE):** Optimizes for **system availability, resilience, observability, and incident mitigation**. Focuses on the production lifecycle, failure domains, degradation boundaries, capacity limits, and RTO/RPO targets.
* **Senior DevOps / Platform Engineer:** Optimizes for **developer velocity, self-service autonomy, delivery pipelines, and governance guardrails**. Focuses on building the "internal developer platform" (IDP), standardizing golden paths, automating deployments, and maintaining multi-account cloud foundations.

---

## 2. Comparative Matrix: Focus by AWS Service Domain

| Domain | AWS Service / Tooling | Senior SRE Focus | Senior DevOps / Platform Engineer Focus |
| :--- | :--- | :--- | :--- |
| **Compute & Orchestration** | **Amazon EKS** | Node autoscaling (Karpenter), CNI IP limits, CoreDNS tuning, pod disruptions (PDBs), disaster recovery, failover. | Cluster lifecycle automation, GitOps integration (ArgoCD/Flux), multi-tenant namespace isolation, developer templates. |
| | **Amazon ECS / Fargate** | Task networking performance, capacity providers, circuit-breaker rollbacks, container drain timeouts. | Task definition templating, deployment configurations, developer push-to-deploy workflows. |
| | **AWS Lambda** | Cold start monitoring, concurrency limits, DLQs, provisioned concurrency, circuit breaking. | Serverless CI/CD, packaging pipelines, layer distribution, event-driven orchestration templates. |
| **Observability & Telemetry** | **Amazon CloudWatch** | Metric math, custom SLI/SLO burn-rate alerting, Container Insights, composite alarms, anomaly detection. | Log retention rules, log forwarding pipelines, standardized dashboard provisioning via IaC, audit metric collection. |
| | **AWS X-Ray / OpenSearch** | Distributed trace bottleneck analysis, latency profiling, microservice dependency health. | Telemetry agent injection sidecars, collector daemonsets (ADOT), cluster-wide logging infrastructure. |
| | **Managed Prometheus & Grafana** | High-cardinality metric alerting, operational runbooks, real-time telemetry triage during SEV1/SEV2 incidents. | Managed service provisioning, RBAC/SSO integration for dashboards, centralized workspace standardization. |
| **Delivery & Deployment** | **CodePipeline / CodeDeploy / CodeBuild** | Canary/blue-green traffic shift health gates, automated rollback metrics, deployment error budgeting. | Multi-stage pipeline architecture, runner autoscaling, artifact caching, container build optimization. |
| | **Amazon ECR** | Pull-rate throttling resilience, cross-region replication lag, image availability during regional events. | Image vulnerability scanning automation (Inspector), immutable tagging policies, lifecycle cleanup rules. |
| | **AWS CodeArtifact** | Upstream failure mitigation, private package dependency uptime. | Centralized repository management, package access controls, cross-account sharing via RAM. |
| **Infrastructure as Code & Landing Zones** | **AWS CloudFormation / AWS CDK** | Evaluating IaC drift detection, blast radius of infrastructure updates, rollbacks on failed stack updates. | Reusable construct/module development, pipeline self-service integration, stack policy guardrails. |
| | **Control Tower / Organizations** | Account-level isolation for blast radius containment, logging account aggregation. | Multi-account provisioning, Service Control Policies (SCPs), Account Factory automation, organizational units (OUs). |
| | **AWS Service Catalog** | Auditing self-service service boundaries for resilience violations. | Curating golden path templates for product teams, self-service infrastructure governance. |
| **Networking & Traffic Control** | **VPC & Transit Gateway** | MTU sizing, route table limits, NAT Gateway egress exhaustion, cross-AZ traffic latency analysis. | Hub-and-spoke network topology, IP address management (IPAM), subnet tier architecture, VPC sharing via RAM. |
| | **Route 53 & CloudFront** | Multi-region failover, latency/weighted routing, health check configs, origin shield resilience. | Edge routing rules, DNS record automation via external-dns, SSL/TLS certificate automation via ACM. |
| | **Elastic Load Balancing (ALB/NLB)** | Target deregistration delays, connection draining, surge handling, cross-zone balancing bottlenecks. | Ingress controller integration, mTLS configuration, path-based routing rule modularization. |
| **Storage & Databases** | **Amazon RDS & Aurora** | Aurora Global Database replication lag, failover testing, RDS Proxy connection pooling, point-in-time recovery (PITR). | Automated database provisioning modules, parameter group standardization, maintenance window orchestration. |
| | **Amazon ElastiCache** | Cluster eviction rates, failover drill validation, memory saturation thresholds. | Provisioning self-healing Redis/Valkey clusters, client connection policy standardization. |
| | **Amazon S3** | S3 prefix request rate limits, cross-region replication health, object lock policies. | Bucket lifecycle rules, intelligent tiering cost policies, cross-account access and bucket policies. |
| **Security, Secrets & Identity** | **IAM & IAM Identity Center** | Break-glass emergency access policies, audit trails during investigations. | Least-privilege permission boundaries, SSO/IdP federation, dynamic role assumption workflows. |
| | **Secrets Manager & SSM Parameter Store** | Runtime availability during credential retrieval, cache-aside strategies for secrets. | Automated credential rotation lambdas, parameter hierarchy architecture, developer access patterns. |
| | **AWS KMS** | Throughput limit monitoring (cryptographic operations/sec), key policy auditability. | Multi-region CMK management, envelope encryption standardization across platform pipelines. |
| **Resilience & Governance** | **AWS Fault Injection Service (FIS)** | Designing and running game days, chaos engineering, failure mode analysis. | Embedding resilience checks into pre-production automated testing stages. |
| | **AWS Systems Manager (SSM)** | Session Manager for bastionless incident debugging, Incident Manager runbooks, fleet-wide patching. | Run Command automation for configuration drift remediation, state manager compliance. |
| | **Cost Explorer / AWS Budgets / CUR** | Tracking resource cost spikes associated with scaling anomalies or incident remediations. | FinOps governance, chargeback/showback tag enforcement, reserved instance / Savings Plans planning. |

---

## 3. Detailed Architectural Responsibilities

### Compute & Runtime Platforms
* **EKS & Kubernetes Operations:**
  * **DevOps / Platform:** Builds the platform foundation using EKS Blueprints or Terraform/CDK. Configures automated worker-node patching, cluster version upgrade pipelines, admission controllers (e.g., Kyverno, OPA Gatekeeper), and GitOps tooling (ArgoCD/Flux).
  * **SRE:** Manages operational readiness. Tunes pod anti-affinity and Pod Disruption Budgets (PDBs) to withstand Availability Zone outages. Configures Karpenter consolidation policies against cluster capacity strain. Establishes cluster recovery procedures from etcd/velero snapshots.

### Traffic Flow & Edge Routing
* **Route 53, ALB/NLB, CloudFront:**
  * **DevOps / Platform:** Automates DNS records provisioning through internal modules or Kubernetes `external-dns`. Standardizes AWS Certificate Manager (ACM) wildcard issuance and automated renewal.
  * **SRE:** Implements active-passive and active-active failover topologies. Tunes ALB connection timeouts and deregistration delays to eliminate 502/504 errors during rolling deployments. Manages CloudFront Origin Shield configurations to shield backend databases from traffic surges.

### Storage & State Reliability
* **RDS / Aurora & ElastiCache:**
  * **DevOps / Platform:** Produces reusable IaC blueprints for databases. Configures automated backup schedules, parameter groups, and security group rules linking databases to application subnets.
  * **SRE:** Focuses on failure scenarios: Aurora multi-master conflicts, replica lag under write heavy loads, failover time verification, and connection storm mitigation using RDS Proxy. Validates RTO (Recovery Time Objective) and RPO (Recovery Point Objective) via simulated DR drills.

### Observability & Incident Response
* **CloudWatch, Managed Prometheus (AMP), Managed Grafana (AMG), OpenSearch:**
  * **DevOps / Platform:** Deploys telemetry collectors (AWS Distro for OpenTelemetry - ADOT) cluster-wide. Standardizes log shipping pipelines from containers to central storage, ensuring indexing rules and retention policies prevent storage bill inflation.
  * **SRE:** Owns the Service Level Indicators (SLIs) and Service Level Objectives (SLOs). Creates burn-rate alerting based on error budgets. Develops centralized dashboards for incident commander workflows and maintains operational runbooks.

---

## 4. Key Cross-Functional Overlaps

1. **Shared Ownership of Deployments:** DevOps designs the canary or blue-green pipeline; SRE defines the telemetry gates and rollback thresholds.
2. **Infrastructure as Code (IaC):** DevOps writes modular, reusable code for development squads; SRE reviews IaC for blast-radius isolation, failure mitigation, and disaster-recovery capabilities.
3. **Capacity & Cost Optimization (FinOps):** DevOps implements tagging policies and cost allocation views; SRE analyzes rightsizing to ensure capacity reductions do not compromise reliability under traffic spikes.
