import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "developer-status-links.custom-filters.v1";

const services = [
  [1, "GitHub", "https://www.githubstatus.com/", "DevOps", "Git, Actions, PR, Packages", ["git", "ci", "actions"]],
  [
    2,
    "Cloudflare",
    "https://www.cloudflarestatus.com/",
    "Edge / DNS",
    "DNS, CDN, Workers, R2, Pages",
    ["dns", "cdn", "workers"],
  ],
  [
    3,
    "OpenAI / ChatGPT",
    "https://status.openai.com/",
    "AI",
    "ChatGPT, API, Codex, model availability",
    ["ai", "chatgpt", "api"],
  ],
  [
    4,
    "Google Cloud",
    "https://status.cloud.google.com/",
    "Cloud",
    "Cloud Run, IAM, Secret Manager, regional cloud services",
    ["gcp", "cloud run", "iam"],
  ],
  [
    5,
    "Vercel",
    "https://www.vercel-status.com/",
    "Hosting",
    "Next.js hosting, previews, functions, builds",
    ["nextjs", "hosting", "deploy"],
  ],
  [
    6,
    "Netlify",
    "https://www.netlifystatus.com/",
    "Hosting",
    "Static deploys, functions, forms, builds",
    ["hosting", "deploy", "functions"],
  ],
  [
    7,
    "Supabase",
    "https://status.supabase.com/",
    "DB / BaaS",
    "Postgres, Auth, Storage, Realtime, Edge Functions",
    ["postgres", "auth", "baas"],
  ],
  [
    8,
    "Stripe",
    "https://status.stripe.com/",
    "Payments",
    "Checkout, Billing, subscriptions, webhooks",
    ["payments", "billing", "webhooks"],
  ],
  [
    9,
    "npm",
    "https://status.npmjs.org/",
    "Packages",
    "Registry, package installs, CI dependency",
    ["npm", "packages", "registry"],
  ],
  [
    10,
    "Docker",
    "https://www.dockerstatus.com/",
    "DevOps",
    "Docker Hub, image pulls, container workflows",
    ["docker", "containers", "registry"],
  ],
  [
    11,
    "Google AI Studio / Gemini API",
    "https://aistudio.google.com/status",
    "AI",
    "Gemini API, model availability, AI Studio",
    ["ai", "gemini", "llm"],
  ],
  [
    12,
    "Google Maps Platform",
    "https://status.cloud.google.com/maps-platform/",
    "Maps",
    "Maps, Places, Routes, Geocoding",
    ["maps", "places", "routes"],
  ],
  [
    13,
    "Anthropic / Claude",
    "https://status.claude.com/",
    "AI",
    "Claude app, API, model availability",
    ["ai", "claude", "api"],
  ],
  [
    14,
    "Cursor",
    "https://status.cursor.com/",
    "AI Dev Tools",
    "AI editor, CLI, cloud agents, automations",
    ["ai editor", "ide", "agents"],
  ],
  [
    15,
    "AWS",
    "https://health.aws.amazon.com/",
    "Cloud",
    "Compute, storage, networking, managed services",
    ["aws", "cloud", "s3"],
  ],
  [
    16,
    "Azure",
    "https://azure.status.microsoft/",
    "Cloud",
    "Azure services, identity, enterprise cloud",
    ["azure", "microsoft", "cloud"],
  ],
  [
    17,
    "Firebase",
    "https://status.firebase.google.com/",
    "DB / BaaS",
    "Auth, Firestore, Hosting, Functions, FCM",
    ["firebase", "auth", "firestore"],
  ],
  [
    18,
    "Clerk",
    "https://status.clerk.com/",
    "Auth",
    "Authentication, sessions, organizations, webhooks",
    ["auth", "sessions", "users"],
  ],
  [
    19,
    "Resend",
    "https://resend-status.com/",
    "Email",
    "Transactional email and delivery pipeline",
    ["email", "transactional"],
  ],
  [
    20,
    "Sentry",
    "https://status.sentry.io/",
    "Observability",
    "Error monitoring, performance, issue ingestion",
    ["errors", "monitoring"],
  ],
  [
    21,
    "Slack",
    "https://slack-status.com/",
    "Communication",
    "Team chat, workflows, notifications",
    ["chat", "team", "alerts"],
  ],
  [
    22,
    "Linear",
    "https://linearstatus.com/",
    "Project management",
    "Issues, planning, roadmap, product ops",
    ["issues", "planning"],
  ],
  [23, "Notion", "https://www.notion-status.com/", "Docs", "Docs, wiki, planning, knowledge base", ["docs", "wiki"]],
  [
    24,
    "Turso",
    "https://status.turso.tech/",
    "DB / BaaS",
    "SQLite/libSQL database and edge replicas",
    ["sqlite", "database", "edge"],
  ],
  [
    25,
    "Deno",
    "https://status.deno.com/",
    "Runtime / Registry",
    "Deno Deploy, module registry, websites",
    ["deno", "runtime", "deploy"],
  ],
  [
    26,
    "Convex",
    "https://status.convex.dev/",
    "DB / BaaS",
    "Realtime backend, database, dashboard",
    ["realtime", "backend"],
  ],
  [27, "Neon", "https://neonstatus.com/", "DB / BaaS", "Serverless Postgres and branching", ["postgres", "database"]],
  [
    28,
    "Prisma Data Platform",
    "https://www.prisma-status.com/",
    "DB / BaaS",
    "Prisma platform and managed Postgres",
    ["prisma", "orm"],
  ],
  [29, "Railway", "https://status.railway.com/", "Hosting", "App hosting, databases, deploys", ["hosting", "database"]],
  [30, "Render", "https://status.render.com/", "Hosting", "Web services, workers, databases", ["hosting", "workers"]],
  [31, "Fly.io", "https://status.flyio.net/", "Hosting", "Global app hosting and machines", ["hosting", "regions"]],
  [
    32,
    "DigitalOcean",
    "https://status.digitalocean.com/",
    "Cloud",
    "Droplets, databases, App Platform",
    ["cloud", "droplets"],
  ],
  [
    33,
    "PostHog",
    "https://www.posthogstatus.com/",
    "Analytics",
    "Product analytics, feature flags, replay",
    ["analytics", "events"],
  ],
  [
    34,
    "Inngest",
    "https://status.inngest.com/",
    "Workflow / Jobs",
    "Event-driven functions and background jobs",
    ["jobs", "events"],
  ],
  [
    35,
    "Trigger.dev",
    "https://status.trigger.dev/",
    "Workflow / Jobs",
    "Cloud tasks and long-running jobs",
    ["jobs", "tasks"],
  ],
  [36, "Upstash", "https://status.upstash.com/", "DB / BaaS", "Redis, QStash, Vector, queues", ["redis", "queue"]],
  [
    37,
    "MongoDB Cloud / Atlas",
    "https://status.mongodb.com/",
    "DB / BaaS",
    "Atlas clusters, search, data APIs",
    ["mongodb", "atlas"],
  ],
  [38, "PlanetScale", "https://www.planetscalestatus.com/", "DB / BaaS", "Managed MySQL/Vitess", ["mysql", "database"]],
  [
    39,
    "Pinecone",
    "https://status.pinecone.io/",
    "Vector DB",
    "Managed vector database and indexes",
    ["vector", "rag"],
  ],
  [
    40,
    "Algolia",
    "https://status.algolia.com/",
    "Search",
    "Hosted search, indexing, recommendations",
    ["search", "indexing"],
  ],
  [
    41,
    "Hugging Face",
    "https://status.huggingface.co/",
    "AI Infra",
    "Model hub, inference, spaces, datasets",
    ["ai", "models"],
  ],
  [
    42,
    "Replicate",
    "https://status.replicate.com/",
    "AI Infra",
    "Hosted model inference and predictions",
    ["ai", "inference"],
  ],
  [43, "Groq", "https://status.groq.com/", "AI Infra", "GroqCloud inference and console", ["ai", "llm"]],
  [
    44,
    "Together AI",
    "https://status.together.ai/",
    "AI Infra",
    "Open model inference and endpoints",
    ["ai", "models"],
  ],
  [
    45,
    "Cohere",
    "https://status.cohere.com/",
    "AI Infra",
    "Command models, embeddings, reranking",
    ["ai", "embeddings"],
  ],
  [46, "Deepgram", "https://status.deepgram.com/", "AI Infra", "Speech-to-text and audio AI APIs", ["speech", "audio"]],
  [
    47,
    "ElevenLabs",
    "https://status.elevenlabs.io/",
    "AI Infra",
    "Voice generation and text-to-speech",
    ["voice", "tts"],
  ],
  [
    48,
    "Windsurf",
    "https://status.windsurf.com/",
    "AI Dev Tools",
    "AI coding IDE and agent workflows",
    ["ai editor", "coding"],
  ],
  [49, "GitLab", "https://status.gitlab.com/", "DevOps", "Repositories, CI/CD, issues", ["git", "ci"]],
  [50, "CircleCI", "https://status.circleci.com/", "CI / CD", "CI jobs, runners, workflows", ["ci", "pipeline"]],
  [51, "Buildkite", "https://status.buildkite.com/", "CI / CD", "Pipelines, agents, test analytics", ["ci", "builds"]],
  [52, "Travis CI", "https://www.traviscistatus.com/", "CI / CD", "Classic CI builds and queues", ["ci", "builds"]],
  [
    53,
    "BrowserStack",
    "https://status.browserstack.com/",
    "Testing",
    "Browser and device cloud testing",
    ["testing", "browsers"],
  ],
  [54, "Expo", "https://status.expo.dev/", "Mobile", "EAS Build, Submit, Update, push", ["mobile", "react native"]],
  [55, "Sanity", "https://www.sanity-status.com/", "CMS", "Content Lake, Studio, APIs", ["cms", "content"]],
  [56, "Contentful", "https://status.contentful.com/", "CMS", "Content APIs, delivery, management", ["cms", "content"]],
  [57, "Mux", "https://status.mux.com/", "Video", "Video, live streaming, player, analytics", ["video", "streaming"]],
  [
    58,
    "Statsig",
    "https://status.statsig.com/",
    "Feature flags",
    "Feature flags, experiments, analytics",
    ["flags", "experiments"],
  ],
  [
    59,
    "LaunchDarkly",
    "https://status.launchdarkly.com/",
    "Feature flags",
    "Feature flags and release control",
    ["flags", "release"],
  ],
  [60, "WorkOS", "https://status.workos.com/", "Auth", "SSO, Directory Sync, Audit Logs", ["auth", "sso"]],
  [61, "Auth0", "https://status.auth0.com/", "Auth", "Identity, SSO, OAuth/OIDC", ["auth", "oauth"]],
  [62, "Twilio", "https://status.twilio.com/", "Messaging", "SMS, verification, voice APIs", ["sms", "voice"]],
  [63, "SendGrid", "https://status.sendgrid.com/", "Email", "Email delivery and sending APIs", ["email", "delivery"]],
  [
    64,
    "Postmark",
    "https://status.postmarkapp.com/",
    "Email",
    "Transactional email and message streams",
    ["email", "transactional"],
  ],
  [65, "Mailgun", "https://status.mailgun.com/", "Email", "Email API and deliverability", ["email", "api"]],
  [
    66,
    "Datadog",
    "https://status.datadoghq.com/",
    "Observability",
    "Metrics, logs, APM, dashboards",
    ["monitoring", "logs"],
  ],
  [
    67,
    "New Relic",
    "https://status.newrelic.com/",
    "Observability",
    "APM, logs, infrastructure monitoring",
    ["apm", "logs"],
  ],
  [
    68,
    "Grafana Cloud",
    "https://status.grafana.com/",
    "Observability",
    "Dashboards, metrics, logs, alerts",
    ["grafana", "metrics"],
  ],
  [
    69,
    "Better Stack",
    "https://status.betterstack.com/",
    "Observability",
    "Uptime, logs, incident management",
    ["uptime", "logs"],
  ],
  [70, "Axiom", "https://status.axiom.co/", "Observability", "Logs, events, datasets, query API", ["logs", "events"]],
  [
    71,
    "Plausible Analytics",
    "https://status.plausible.io/",
    "Analytics",
    "Privacy-friendly web analytics",
    ["analytics", "privacy"],
  ],
  [72, "Figma", "https://status.figma.com/", "Design", "Design files, FigJam, collaboration", ["design", "figma"]],
  [
    73,
    "Discord",
    "https://discordstatus.com/",
    "Communication",
    "Communities, bots, support servers",
    ["chat", "community"],
  ],
  [
    74,
    "Google Workspace",
    "https://www.google.com/appsstatus/dashboard/",
    "Productivity",
    "Gmail, Drive, Docs, Calendar",
    ["gmail", "drive"],
  ],
  [
    75,
    "Microsoft 365",
    "https://status.cloud.microsoft/",
    "Productivity",
    "Teams, Exchange, Office, enterprise services",
    ["microsoft", "teams"],
  ],
  [
    76,
    "Atlassian",
    "https://status.atlassian.com/",
    "Project management",
    "Jira, Confluence, Bitbucket, Trello",
    ["jira", "confluence"],
  ],
  [
    77,
    "Bitbucket",
    "https://bitbucket.status.atlassian.com/",
    "DevOps",
    "Repositories, pull requests, pipelines",
    ["git", "ci"],
  ],
  [78, "Heroku", "https://status.heroku.com/", "Hosting", "Dynos, Postgres, add-ons", ["paas", "hosting"]],
  [
    79,
    "CodeSandbox",
    "https://status.codesandbox.io/",
    "Dev Tools",
    "Cloud IDE, sandboxes, previews",
    ["cloud ide", "sandbox"],
  ],
  [
    80,
    "StackBlitz",
    "https://status.stackblitz.com/",
    "Dev Tools",
    "WebContainers, browser IDE, previews",
    ["web ide", "webcontainers"],
  ],
  [
    81,
    "Browserbase",
    "https://status.browserbase.com/",
    "AI Infra",
    "Serverless browsers and automation",
    ["browser", "automation"],
  ],
  [
    82,
    "Snyk",
    "https://status.snyk.io/",
    "Security",
    "Security scanning and vulnerability database",
    ["security", "supply chain"],
  ],
  [
    83,
    "Shopify",
    "https://status.shopify.com/",
    "Commerce",
    "Storefronts, checkout, admin, APIs",
    ["commerce", "checkout"],
  ],
  [
    84,
    "Google Search Status Dashboard",
    "https://status.search.google.com/",
    "SEO",
    "Search crawling, indexing, ranking",
    ["seo", "search"],
  ],
  [
    85,
    "Google Ads / Publisher Status",
    "https://ads.google.com/status/publisher/",
    "Ads / Monetization",
    "AdSense and publisher status",
    ["ads", "adsense"],
  ],
  [
    87,
    "Microsoft Azure OpenAI",
    "https://status.openai.azure.com/",
    "AI",
    "Azure OpenAI service, models, API availability",
    ["ai", "azure", "openai"],
  ],
  [
    88,
    "Google Vertex AI",
    "https://status.cloud.google.com/vertex-ai/",
    "AI",
    "Vertex AI models, endpoints, training",
    ["ai", "vertex", "google"],
  ],
  [
    89,
    "Vercel KV",
    "https://vercel-status.com/",
    "DB / BaaS",
    "Redis-compatible database, caching, sessions",
    ["redis", "vercel", "database"],
  ],
  [
    90,
    "PlanetScale Insights",
    "https://planetscale-status.com/",
    "DB / BaaS",
    "MySQL database, branching, insights",
    ["mysql", "planetscale", "database"],
  ],
  [
    91,
    "Stripe Connect",
    "https://status.stripe.com/",
    "Payments",
    "Platform payments, onboarding, payouts",
    ["payments", "stripe", "connect"],
  ],
  [
    92,
    "Twilio SendGrid",
    "https://status.sendgrid.com/",
    "Email",
    "Transactional email, marketing campaigns",
    ["email", "sendgrid", "marketing"],
  ],
  [
    93,
    "Datadog APM",
    "https://status.datadoghq.com/",
    "Observability",
    "Application performance monitoring, traces",
    ["apm", "datadog", "monitoring"],
  ],
  [
    94,
    "Sentry Performance",
    "https://status.sentry.io/",
    "Observability",
    "Error tracking, performance monitoring",
    ["sentry", "performance", "errors"],
  ],
  [
    95,
    "Linear API",
    "https://linearstatus.com/",
    "Project management",
    "Issues API, webhooks, integrations",
    ["linear", "api", "issues"],
  ],
  [
    96,
    "Figma API",
    "https://status.figma.com/",
    "Design",
    "Design files API, webhooks, plugins",
    ["figma", "api", "design"],
  ],
].map(([rank, name, url, category, description, tags]) => ({
  rank,
  name,
  url,
  category,
  description,
  tags,
}));

const categoryStyles = {
  AI: "bg-violet-50 text-violet-700 ring-violet-200",
  "AI Dev Tools": "bg-purple-50 text-purple-700 ring-purple-200",
  "AI Infra": "bg-fuchsia-50 text-fuchsia-700 ring-fuchsia-200",
  "Edge / DNS": "bg-orange-50 text-orange-700 ring-orange-200",
  Cloud: "bg-sky-50 text-sky-700 ring-sky-200",
  Hosting: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  "DB / BaaS": "bg-indigo-50 text-indigo-700 ring-indigo-200",
  "Vector DB": "bg-cyan-50 text-cyan-700 ring-cyan-200",
  Payments: "bg-green-50 text-green-700 ring-green-200",
  Packages: "bg-amber-50 text-amber-700 ring-amber-200",
  DevOps: "bg-slate-100 text-slate-700 ring-slate-200",
  "CI / CD": "bg-zinc-100 text-zinc-700 ring-zinc-200",
  Auth: "bg-blue-50 text-blue-700 ring-blue-200",
  Email: "bg-rose-50 text-rose-700 ring-rose-200",
  Observability: "bg-cyan-50 text-cyan-700 ring-cyan-200",
  Analytics: "bg-pink-50 text-pink-700 ring-pink-200",
  Communication: "bg-purple-50 text-purple-700 ring-purple-200",
  "Workflow / Jobs": "bg-orange-50 text-orange-700 ring-orange-200",
  Search: "bg-teal-50 text-teal-700 ring-teal-200",
  CMS: "bg-blue-50 text-blue-700 ring-blue-200",
  Security: "bg-red-50 text-red-700 ring-red-200",
};

const iconPaths = {
  alert: "M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z M12 9v4 M12 17h.01",
  bookmark: "M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z",
  check: "M20 6 9 17l-5-5",
  copy: "M8 8h11a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2Z M4 16H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v1",
  external: "M14 3h7v7 M10 14 21 3 M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5",
  filter: "M22 3H2l8 9.46V19l4 2v-8.54L22 3Z",
  edit: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7 M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z",
  plus: "M12 5v14 M5 12h14",
  search: "M21 21 16.65 16.65 M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16Z",
  trash: "M3 6h18 M8 6V4h8v2 M6 6l1 16h10l1-16 M10 11v6 M14 11v6",
  x: "M18 6 6 18 M6 6l12 12",
};

function Icon({ name, className = "h-4 w-4" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

function getHostname(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

function createFilterId(name) {
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${slug || "filter"}-${Date.now().toString(36)}`;
}

function normalizeFilters(value) {
  if (!Array.isArray(value)) return [];

  return value
    .filter((item) => item && typeof item.name === "string")
    .map((item) => ({
      id: typeof item.id === "string" ? item.id : createFilterId(item.name),
      name: item.name.trim().slice(0, 32) || "Untitled",
      serviceNames: Array.isArray(item.serviceNames) ? [...new Set(item.serviceNames.filter(Boolean))] : [],
    }));
}

function loadFilters() {
  if (typeof window === "undefined") return [];

  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value ? normalizeFilters(JSON.parse(value)) : [];
  } catch {
    return [];
  }
}

function serviceMatchesQuery(service, query) {
  if (!query) return true;
  const target = [service.name, service.url, service.category, service.description, ...service.tags]
    .join(" ")
    .toLowerCase();
  return target.includes(query.toLowerCase());
}

function toMarkdown(items, title) {
  return [`# ${title}`, "", ...items.map((service) => `- ${service.rank}. ${service.name}: ${service.url}`)].join("\n");
}

function createFilter(filters, name) {
  const trimmedName = name.trim();
  if (!trimmedName) return filters;

  const alreadyExists = filters.some((filter) => filter.name.toLowerCase() === trimmedName.toLowerCase());
  if (alreadyExists) return filters;

  return [...filters, { id: createFilterId(trimmedName), name: trimmedName.slice(0, 32), serviceNames: [] }];
}

function toggleService(filters, filterId, serviceName) {
  return filters.map((filter) => {
    if (filter.id !== filterId) return filter;

    const serviceNames = new Set(filter.serviceNames);
    if (serviceNames.has(serviceName)) {
      serviceNames.delete(serviceName);
    } else {
      serviceNames.add(serviceName);
    }

    return { ...filter, serviceNames: [...serviceNames] };
  });
}

function ServiceCard({ service, activeFilter, isSelected, onToggleService, isManageMode }) {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(service.url);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch {
      // Fallback or error handling
    }
  };

  const categoryClass = categoryStyles[service.category] || "bg-slate-100 text-slate-700 ring-slate-200";

  return (
    <article
      className={cx(
        "group overflow-hidden rounded-3xl border p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl",
        isManageMode && isSelected
          ? "border-violet-500 bg-violet-50/30 shadow-violet-100"
          : "border-slate-200 bg-white hover:shadow-slate-200/70"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span
              className={cx(
                "grid h-8 min-w-8 place-items-center rounded-2xl px-2 text-xs font-black text-white transition",
                isManageMode && isSelected ? "bg-violet-600" : "bg-slate-950"
              )}
            >
              {service.rank}
            </span>
            <h3 className="truncate text-lg font-black tracking-tight text-slate-950">{service.name}</h3>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-600">{service.description}</p>
        </div>
        <span className={cx("shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ring-1", categoryClass)}>
          {service.category}
        </span>
      </div>

      <div className="mt-4 rounded-2xl bg-slate-50 px-3 py-2 font-mono text-xs text-slate-600 ring-1 ring-slate-100">
        {getHostname(service.url)}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {service.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
            #{tag}
          </span>
        ))}
      </div>

      {activeFilter && isManageMode ? (
        <button
          className={cx(
            "mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl px-3 py-2.5 text-sm font-black ring-1 transition",
            isSelected
              ? "bg-violet-600 text-white ring-violet-600 hover:bg-violet-700"
              : "bg-white text-slate-700 ring-slate-200 hover:bg-slate-50"
          )}
          onClick={() => onToggleService(service.name)}
          type="button"
        >
          <Icon className="h-4 w-4" name={isSelected ? "check" : "plus"} />
          {isSelected ? `Saved in ${activeFilter.name}` : `Add to ${activeFilter.name}`}
        </button>
      ) : null}

      <div className="mt-4 grid grid-cols-4 gap-2">
        <a
          className="col-span-3 inline-flex items-center justify-center gap-2 rounded-2xl border border-black bg-white px-3 py-3 text-sm font-bold text-black transition hover:bg-slate-950 hover:!text-white"
          href={service.url}
          rel="noreferrer"
          target="_blank"
        >
          View Status <Icon className="h-4 w-4" name="external" />
        </a>
        <button
          aria-label={`Copy ${service.name} status URL`}
          className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-3 py-3 text-slate-700 transition hover:bg-slate-50"
          onClick={handleCopy}
          type="button"
        >
          <Icon className="h-4 w-4" name={isCopied ? "check" : "copy"} />
        </button>
      </div>
    </article>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [activeView, setActiveView] = useState("all");
  const [filters, setFilters] = useState(loadFilters);
  const [newFilterName, setNewFilterName] = useState("");
  const [manageMode, setManageMode] = useState(false);
  const [copiedText, setCopiedText] = useState("");

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(filters));
    } catch {
      // LocalStorage can be unavailable in private or sandboxed environments.
    }
  }, [filters]);

  const categories = useMemo(() => ["All", ...new Set(services.map((service) => service.category))].sort(), []);

  const activeFilter = useMemo(
    () => filters.find((f) => activeView === `custom:${f.id}`) || null,
    [filters, activeView]
  );
  const shouldManageCustomFilter = Boolean(activeFilter) && manageMode;

  const visibleServices = useMemo(() => {
    // 1. Determine base services based on mode
    let baseServices = [];
    const isCustomView = activeView.startsWith("custom:");

    if (isCustomView) {
      if (!activeFilter) {
        // ID mismatch or deleted filter: show nothing
        baseServices = [];
      } else if (manageMode) {
        // Edit mode: show all to allow picking
        baseServices = services;
      } else {
        // View mode: strict DB mapping + PRESERVE ORDER
        // Map from LocalStorage names to service objects, preserving the user's order
        baseServices = activeFilter.serviceNames
          .map((name) => services.find((s) => s.name === name))
          .filter((s) => s !== undefined);
      }
    } else if (activeView === "critical") {
      baseServices = services.filter((s) => s.rank <= 12);
    } else {
      // "All" view
      baseServices = services;
    }

    // 2. Apply global search/category filters
    const trimmedQuery = query.trim().toLowerCase();
    return baseServices.filter((service) => {
      const matchesQuery = !trimmedQuery || serviceMatchesQuery(service, trimmedQuery);
      const matchesCategory = category === "All" || service.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [activeFilter, activeView, manageMode, query, category]);

  const selectedServiceNames = useMemo(() => new Set(activeFilter?.serviceNames || []), [activeFilter]);
  const markdownTitle = activeFilter ? `${activeFilter.name} Status Links` : "Developer Status Links";
  const markdown = useMemo(() => toMarkdown(visibleServices, markdownTitle), [markdownTitle, visibleServices]);

  async function copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedText("Copied");
    } catch {
      setCopiedText("Copy failed");
    }
  }

  function handleCreateFilter(event) {
    event.preventDefault();
    const nextFilters = createFilter(filters, newFilterName);
    setFilters(nextFilters);

    if (nextFilters.length > filters.length) {
      const createdFilter = nextFilters[nextFilters.length - 1];
      setActiveView(`custom:${createdFilter.id}`);
      setManageMode(true);
      setNewFilterName("");
      setQuery("");
      setCategory("All");
    }
  }

  function handleDeleteFilter(filterId) {
    setFilters((currentFilters) => currentFilters.filter((filter) => filter.id !== filterId));
    if (activeView === `custom:${filterId}`) {
      setActiveView("all");
      setManageMode(false);
      setQuery("");
      setCategory("All");
    }
  }

  function handleToggleService(serviceName) {
    if (!activeFilter) return;
    setFilters((currentFilters) => toggleService(currentFilters, activeFilter.id, serviceName));
  }

  function handleViewChange(view) {
    if (activeView === view) {
      setActiveView("all");
    } else {
      setActiveView(view);
    }
    setManageMode(false);
    setQuery("");
    setCategory("All");
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,#e0f2fe_0,#f8fafc_35%,#fff_78%)] text-slate-950">
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <header className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-2xl shadow-slate-200/70 backdrop-blur md:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-black text-slate-800 shadow-sm">
                <Icon className="h-4 w-4" name="alert" /> Developer outage quick links
              </span>
              <h1 className="mt-5 text-4xl font-black tracking-[-0.04em] sm:text-5xl lg:text-6xl">
                Developer Status Links
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                A static link hub summarizing official status pages of services commonly used by developers. Supports
                search, categories, critical display, custom filters, and Markdown copy.
              </p>
              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                <div className="rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-sm">
                  <p className="text-3xl font-black">{services.length}</p>
                  <p className="mt-1 text-xs font-black uppercase tracking-wide text-slate-500">links</p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-sm">
                  <p className="text-3xl font-black">{filters.length}</p>
                  <p className="mt-1 text-xs font-black uppercase tracking-wide text-slate-500">custom filters</p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-sm">
                  <p className="text-3xl font-black">{categories.length - 1}</p>
                  <p className="mt-1 text-xs font-black uppercase tracking-wide text-slate-500">categories</p>
                </div>
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-slate-900 bg-slate-950 p-5 text-white shadow-2xl">
              {activeFilter ? (
                // Custom Filter Summary View
                <div className="flex h-full flex-col justify-center">
                  <div className="mb-2 flex items-center justify-between gap-4">
                    <p className="text-sm font-bold text-slate-300">Active Custom Filter</p>
                    <Icon className="h-5 w-5 text-violet-400" name="bookmark" />
                  </div>
                  <h3 className="text-2xl font-black text-white">{activeFilter.name}</h3>
                  <p className="mt-2 text-sm text-slate-400">{activeFilter.serviceNames.length} saved services</p>
                  {shouldManageCustomFilter && (
                    <p className="mt-4 rounded-xl bg-violet-500/20 px-3 py-2 text-xs font-bold text-violet-300">
                      Currently in Edit Mode
                    </p>
                  )}
                </div>
              ) : (
                // Default Global Top 12 View
                <>
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <p className="text-sm font-bold text-slate-300">First places to check</p>
                    <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-black text-slate-300">
                      Top 12
                    </span>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {services.slice(0, 8).map((service) => (
                      <a
                        className="flex items-center justify-between rounded-2xl bg-white/10 px-3 py-3 text-sm font-bold transition hover:bg-white/15"
                        href={service.url}
                        key={service.url}
                        rel="noreferrer"
                        target="_blank"
                      >
                        <span className="truncate">
                          {service.rank}. {service.name}
                        </span>
                        <Icon className="h-4 w-4 shrink-0 text-slate-300" name="external" />
                      </a>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        <section className="sticky top-3 z-10 mt-6 rounded-[1.75rem] border border-white/70 bg-white/90 p-3 shadow-xl shadow-slate-200/50 backdrop-blur-xl">
          <div className="grid gap-3 lg:grid-cols-[1fr_230px_auto] lg:items-center">
            <label className="relative block">
              <Icon
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                name="search"
              />
              <input
                className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-sm font-medium outline-none transition focus:border-slate-400 focus:bg-white"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search: GitHub, AI, database, maps, email..."
                value={query}
              />
            </label>

            <label className="relative block">
              <Icon
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                name="filter"
              />
              <select
                className="h-12 w-full appearance-none rounded-2xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm font-bold outline-none transition focus:border-slate-400 focus:bg-white"
                onChange={(event) => setCategory(event.target.value)}
                value={category}
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <div className="flex gap-2 overflow-x-auto pb-1 lg:pb-0">
              <button
                className={cx(
                  "h-12 shrink-0 rounded-2xl px-4 text-sm font-black ring-1 transition",
                  activeView === "all"
                    ? "bg-slate-950 text-white ring-slate-950"
                    : "bg-white text-slate-700 ring-slate-200"
                )}
                onClick={() => handleViewChange("all")}
                type="button"
              >
                All
              </button>
              <button
                className={cx(
                  "inline-flex h-12 shrink-0 items-center gap-2 rounded-2xl px-4 text-sm font-black ring-1 transition",
                  activeView === "critical"
                    ? "bg-slate-950 text-white ring-slate-950"
                    : "bg-white text-slate-700 ring-slate-200"
                )}
                onClick={() => handleViewChange("critical")}
                type="button"
              >
                <Icon className="h-4 w-4" name="alert" /> Critical
              </button>
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-[320px_1fr]">
          <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[1.75rem] border border-slate-200 bg-white/90 p-5 shadow-sm backdrop-blur">
              <h2 className="flex items-center gap-2 text-sm font-black text-slate-950">
                <Icon className="h-4 w-4" name="bookmark" /> Custom filters
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Examples: My App, AI dependencies, Billing. Created filters are saved to LocalStorage.
              </p>

              <form className="mt-4 flex gap-2" onSubmit={handleCreateFilter}>
                <input
                  className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium outline-none transition focus:border-slate-400 focus:bg-white"
                  onChange={(event) => setNewFilterName(event.target.value)}
                  placeholder="New filter name"
                  value={newFilterName}
                />
                <button
                  aria-label="Create custom filter"
                  className="inline-flex items-center justify-center rounded-2xl bg-slate-950 px-3 py-2.5 text-white transition hover:bg-slate-800"
                  type="submit"
                >
                  <Icon className="h-5 w-5" name="plus" />
                </button>
              </form>

              <div className="mt-4 space-y-2">
                {filters.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm leading-6 text-slate-600">
                    No custom filters yet. Start by creating one like "My App".
                  </div>
                ) : null}

                {filters.map((filter) => {
                  const isActive = activeView === `custom:${filter.id}`;
                  return (
                    <div
                      className={cx(
                        "flex items-center gap-1 rounded-2xl p-1 ring-1 transition",
                        isActive ? "bg-slate-950 text-white ring-slate-950" : "bg-white text-slate-700 ring-slate-200"
                      )}
                      key={filter.id}
                    >
                      <button
                        className="flex min-w-0 flex-1 items-center gap-2 px-3 py-2 text-left text-sm font-bold"
                        onClick={() => handleViewChange(`custom:${filter.id}`)}
                        type="button"
                      >
                        <Icon className="h-4 w-4 shrink-0" name="bookmark" />
                        <span className="truncate">{filter.name}</span>
                        <span
                          className={cx(
                            "ml-auto rounded-full px-2 py-0.5 text-xs",
                            isActive ? "bg-white/15 text-white" : "bg-slate-100 text-slate-500"
                          )}
                        >
                          {filter.serviceNames.length}
                        </span>
                      </button>
                      {isActive && !manageMode && (
                        <button
                          aria-label={`Edit ${filter.name}`}
                          className="rounded-xl p-2 text-white/70 transition hover:bg-white/10"
                          onClick={() => setManageMode(true)}
                          type="button"
                        >
                          <Icon className="h-4 w-4" name="edit" />
                        </button>
                      )}
                      <button
                        aria-label={`Delete ${filter.name}`}
                        className={cx(
                          "mr-1 rounded-xl p-2 transition",
                          isActive ? "text-white/70 hover:bg-white/10" : "text-slate-400 hover:bg-slate-100"
                        )}
                        onClick={() => handleDeleteFilter(filter.id)}
                        type="button"
                      >
                        <Icon className="h-4 w-4" name="trash" />
                      </button>
                    </div>
                  );
                })}
              </div>

              {activeFilter ? (
                <div className="mt-4 rounded-2xl bg-slate-50 p-3 ring-1 ring-slate-200">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-black text-slate-950">
                        {shouldManageCustomFilter ? "Editing" : "Filter active"}: {activeFilter.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">{activeFilter.serviceNames.length} services saved</p>
                    </div>
                    <button
                      className={cx(
                        "rounded-xl px-3 py-2 text-xs font-black ring-1 transition",
                        shouldManageCustomFilter
                          ? "bg-slate-950 text-white ring-slate-950"
                          : "bg-white text-slate-700 ring-slate-200"
                      )}
                      onClick={() => setManageMode((value) => !value)}
                      type="button"
                    >
                      {shouldManageCustomFilter ? "Done" : "Edit"}
                    </button>
                  </div>
                </div>
              ) : null}
            </div>

            <div className="rounded-[1.75rem] border border-slate-200 bg-white/90 p-5 shadow-sm backdrop-blur">
              <h2 className="text-sm font-black text-slate-950">Export</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">Copy the current display results as a collection.</p>
              <div className="mt-4 flex flex-col gap-2">
                <button
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-black text-white transition hover:bg-slate-800"
                  onClick={() => copyToClipboard(markdown)}
                  type="button"
                >
                  <Icon className="h-4 w-4" name="copy" /> Copy as Markdown
                </button>
                <button
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-black text-slate-700 transition hover:bg-slate-50"
                  onClick={() => copyToClipboard(JSON.stringify(visibleServices, null, 2))}
                  type="button"
                >
                  <Icon className="h-4 w-4" name="copy" /> Copy as JSON
                </button>
              </div>
              {copiedText ? (
                <div className="mt-3 flex items-center gap-2 text-xs font-bold text-violet-600 animate-in fade-in zoom-in-95 duration-300">
                  <Icon className="h-3 w-3" name="check" /> {copiedText}
                </div>
              ) : null}
            </div>
          </aside>

          <div>
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-[2rem] border border-slate-200 bg-white/50 p-4">
              <div className="flex items-center gap-3">
                <div
                  className={cx(
                    "flex h-10 w-10 items-center justify-center rounded-xl",
                    activeFilter ? "bg-violet-600 text-white" : "bg-slate-950 text-white"
                  )}
                >
                  <Icon className="h-5 w-5" name={activeFilter ? "bookmark" : "filter"} />
                </div>
                <div>
                  <h2 className="text-xl font-black tracking-tight text-slate-950">
                    {activeFilter
                      ? activeFilter.name
                      : activeView === "critical"
                        ? "Critical Services"
                        : "All Services"}
                  </h2>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    {visibleServices.length} results matching current criteria
                  </p>
                </div>
              </div>

              {(query || category !== "All") && (
                <button
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 text-xs font-black text-slate-600 transition hover:bg-slate-200"
                  onClick={() => {
                    setQuery("");
                    setCategory("All");
                  }}
                  type="button"
                >
                  <Icon className="h-3 w-3" name="x" /> Clear search/category
                </button>
              )}
            </div>

            {shouldManageCustomFilter && (
              <div className="mb-6 flex animate-in fade-in slide-in-from-top-4 duration-500 items-center justify-between gap-4 rounded-[2rem] border-2 border-dashed border-violet-200 bg-violet-50/50 p-6 backdrop-blur-sm">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 animate-pulse items-center justify-center rounded-2xl bg-violet-600 text-white shadow-lg shadow-violet-200">
                    <Icon className="h-6 w-6" name="edit" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-violet-950">Editing "{activeFilter.name}"</h3>
                    <p className="text-sm font-medium text-violet-700">
                      Select services below to add or remove them from this filter.
                    </p>
                  </div>
                </div>
                <button
                  className="rounded-2xl bg-violet-600 px-6 py-3 text-sm font-black text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700 hover:shadow-violet-300 active:scale-95"
                  onClick={() => setManageMode(false)}
                  type="button"
                >
                  Save & Done
                </button>
              </div>
            )}

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {visibleServices.map((service) => (
                <ServiceCard
                  activeFilter={activeFilter}
                  isManageMode={shouldManageCustomFilter}
                  isSelected={selectedServiceNames.has(service.name)}
                  key={`${service.rank}-${service.url}`}
                  onToggleService={handleToggleService}
                  service={service}
                />
              ))}
            </div>

            {visibleServices.length === 0 ? (
              <div className="rounded-[1.75rem] border border-dashed border-slate-300 bg-white/80 p-10 text-center shadow-sm">
                <p className="text-lg font-black text-slate-950">
                  {activeFilter && activeFilter.serviceNames.length === 0 && !manageMode
                    ? "This filter is empty"
                    : "No matching services"}
                </p>
                <p className="mt-2 text-sm text-slate-600">
                  {activeFilter && activeFilter.serviceNames.length === 0 && !manageMode
                    ? "Click 'Edit' in the sidebar to add services to this filter."
                    : "Try changing the search term, category, or custom filter."}
                </p>
              </div>
            ) : null}
          </div>
        </section>
      </section>
    </main>
  );
}
