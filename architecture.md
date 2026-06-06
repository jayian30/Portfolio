# System Architecture & DevOps Documentation

This document describes the hosting architecture, continuous integration and deployment (CI/CD) pipelines, frameworks, security practices, and optimizations implemented for this Next.js web portfolio.

---

## 1. System Architecture Overview

The portfolio is designed as a modern, JAMstack-inspired static/hybrid application. It leverages a global Content Delivery Network (CDN) for fast asset delivery, managed DNS for DDoS protection and routing, and automated serverless environments.

```mermaid
graph TD
    %% User Traffic
    User([User Browser]) -->|HTTPS Request| CF[Cloudflare DNS & CDN]
    CF -->|Edge Cache / Routing| Vercel[Vercel Serverless Platform]
    
    %% Hosting & Infrastructure
    subgraph Hosting Infrastructure (Vercel & CDN)
        Vercel -->|Serves| Assets[Optimized Static HTML / CSS / JS / Images]
        Vercel -->|Serverless Functions| API[Next.js Serverless API Routes / Dynamic Rendering]
    end

    %% Developer / Git Workflow
    Dev[IT Engineer / Developer] -->|Git Push / PR| GitHub[GitHub Repository]
    
    %% Automation Pipelines
    subgraph CI/CD Pipelines
        GitHub -->|Trigger Workflow| GHA[GitHub Actions CI]
        GHA -->|Lint & Build Validation| TestReport[Build Validation Passed]
        
        GitHub -->|Webhook Trigger| VercelDeploy[Vercel Automated CD]
        VercelDeploy -->|Install & Build| DeployProd[Production Deployment]
    end
    
    %% Connections
    TestReport -.->|Prerequisite| DeployProd
```

---

## 2. Technology Stack & Rationale

| Layer | Technology | Selection Rationale |
| :--- | :--- | :--- |
| **Frontend Framework** | **Next.js** | React framework offering hybrid Static Site Generation (SSG) and Server-Side Rendering (SSR). Optimizes bundle sizes, includes built-in routing, and provides robust image optimization. |
| **Styling** | **Tailwind CSS** | A utility-first CSS framework for rapid UI styling. Minimizes CSS bloat using built-in purging of unused styles, producing a highly optimized stylesheet. |
| **Hosting & Platform** | **Vercel** | The native hosting platform for Next.js. Offers global edge deployment, automatic SSL management, preview deployments on pull requests, and a developer-friendly free tier. |
| **DNS, CDN & Security** | **Cloudflare** | Provides global proxying, edge caching, DDoS protection, Web Application Firewall (WAF) rules, and custom domain management. |
| **CI/CD** | **GitHub Actions** | Automated CI pipeline to validate code health (formatting, linting, and compilation checks) before code merges into the production branch. |

---

## 3. CI/CD Deployment Pipeline

The application features a dual-pipeline approach to ensure code quality (CI) and automated delivery (CD).

### A. Continuous Integration (GitHub Actions)
Every `push` or `pull_request` targeting the `main` branch triggers the pipeline defined in `.github/workflows/deploy.yml`:
1. **Dependency Installation**: Uses lockfile caching (`package-lock.json`, `yarn.lock`, or `pnpm-lock.yaml`) to reduce install times.
2. **Linting & Code Style**: Runs `next lint` to enforce React and Next.js quality standards.
3. **Build Compilation**: Executes `next build` to verify there are no TypeScript, compilation, or static generation errors.
4. **Build Caching**: Caches `.next/cache` between runs to accelerate compilation times by up to 70%.

### B. Continuous Deployment (Vercel Integration)
* **Preview Environments**: Any commit to a non-main branch generates a unique Vercel preview URL. This allows testing changes in a production-like environment before merging.
* **Production Deployments**: When code is merged into `main` and passes the GitHub Actions checks, Vercel automatically builds and deploys the update to the live site.

---

## 4. Security & Hardening Checklist

To protect client data and ensure high availability, the following security practices are active:

* **Environment Variable Isolation**: Critical API keys and configuration secrets are strictly isolated from the code. Local configuration uses `.env.local` (git-ignored), while production variables are injected securely at runtime via Vercel's Environment Variables manager.
* **Cloudflare Security Proxying**:
  * **SSL/TLS**: Set to *Full (Strict)* encryption mode, enforcing modern TLS 1.3.
  * **Automated HTTPS Redirection**: Enforces HSTS (HTTP Strict Transport Security).
  * **DDoS & WAF**: Managed rulesets to filter malicious bots, SQL injections, and cross-site scripting (XSS) attacks.
* **Security Headers**: Custom HTTP response headers configured via `next.config.js` to mitigate browser-level vulnerabilities:
  * `Content-Security-Policy` (CSP) to restrict unauthorized script execution.
  * `X-Frame-Options: DENY` to prevent clickjacking.
  * `X-Content-Type-Options: nosniff` to prevent MIME-sniffing.
  * `Referrer-Policy: strict-origin-when-cross-origin` to protect user privacy.

---

## 5. Performance & Optimization

* **Static Site Generation (SSG)**: Pages are pre-rendered to HTML at build time, yielding near-instantaneous page loads (high Core Web Vitals score) and excellent SEO.
* **Next.js Image Optimization**: The `<Image />` component automatically optimizes formats (serving WebP/AVIF), resizes images depending on user screen size, and implements lazy loading.
* **Asset Caching**: Static assets (fonts, images, compiled JS/CSS) are served with long-lived `Cache-Control` headers, maximizing edge and browser cache hits.
