# Infrastructure and subprocessor providers

This list describes the infrastructure environment, subprocessors and other entities material to the Replicated products and services.

Prior to engaging any third party, Replicated performs diligence to evaluate their privacy, security and confidentiality practices. Whenever possible, Replicated uses encryption for data at rest and in motion so that all information is not available to these third parties. 

Replicated does not engage in the business of selling or trading personal information. Any personally identifiable information Replicated might possibly hold is data that a customer has provided to us. 

The fields that Replicated may possess as identifiable to a physical person may include:
- Name
- Email
- Phone Number
- Job Title
- Business Address
- GitHub Username

Note: This does not imply that all these fields are collected for each person. It also does not mean all these data points are used with each declared provider.

Replicated might use the entities in the following sections to deliver our products and services.

## Infrastructure and hosting {#replicated-infrastructure-providers}

| Entity Name | Purpose | Country where Infrastructure Resides | Notes |
|-------------|---------|--------------------------------------|-------|
| Amazon Web Services | Various IaaS | United States | Vendor Portal, registry, API, and supporting infrastructure services. Also hosts optional [EKS clusters](/vendor/testing-supported-clusters#eks) that vendors create with Compatibility Matrix (CMX). |
| Google Cloud | Optional CMX clusters | United States | Hosts optional [GKE clusters](/vendor/testing-supported-clusters#gke) that vendors create with Compatibility Matrix (CMX). |
| Microsoft Azure | Optional CMX clusters | United States | Hosts optional [AKS clusters](/vendor/testing-supported-clusters#aks) that vendors create with Compatibility Matrix (CMX). |
| Oracle Cloud Infrastructure | Optional CMX clusters | United States | Hosts optional [OKE clusters](/vendor/testing-supported-clusters#oke-deprecated) that vendors create with Compatibility Matrix (CMX). |
| Latitude.sh | Various IaaS | United States | Vendor Portal, registry, API, and supporting infrastructure services. |
| Hetzner | Dedicated servers | Finland, United States | Dedicated servers used by Compatibility Matrix (CMX) and SecureBuild. |
| PlanetScale | Managed database hosting | United States | |
| Cloudflare | Network security, DDoS mitigation, DNS | United States | |
| Datadog | Performance monitoring | United States | |

## Data and analytics

| Entity Name | Purpose | Country where Infrastructure Resides | Notes |
|-------------|---------|--------------------------------------|-------|
| Snowflake | Usage data analysis and transformation | United States | |
| DBT Labs | Data transformation or migration | United States | |
| FiveTran | Data transformation or migration | United States | |
| Hex | Data transformation or migration | United States | |
| Omni Analytics | Product usage metrics | United States | |

## AI and LLM services

| Entity Name | Purpose | Country where Infrastructure Resides | Notes |
|-------------|---------|--------------------------------------|-------|
| OpenAI | Platform level services and LLMs | United States | |
| FireworksAI | Platform level services and LLMs | United States | |
| Groq | Platform level services and LLMs | United States | Powers the Ask AI assistant in the Enterprise Portal. Receives end-customer questions and the portal content that the asking customer is entitled to see, including any customer name, email address, ID, or channel name that template variables render into that content. |

## Communication and customer support

| Entity Name | Purpose | Country where Infrastructure Resides | Notes |
|-------------|---------|--------------------------------------|-------|
| Postmark | Transactional emails from Vendor Portal. Marketing related communications. | United States | |
| GitHub | Customer support | United States | Replicated's customers may engage with our customer support team using GitHub issues in a private repo. |
| Slack | Customer and internal communication | United States | |

## Business operations

| Entity Name | Purpose | Country where Infrastructure Resides | Notes |
|-------------|---------|--------------------------------------|-------|
| Google Workspace | Email, calendar, docs/drive | United States | |
| Attio | Customer and sales relationship management | United States | |

Last modified December 12, 2026
