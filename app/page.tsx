import Link from 'next/link'

const FREE_RECIPES = [
  { id: 'animation-scroll-reveal',      name: 'Scroll Reveal',         category: 'Animation',  desc: 'Intersection-observer scroll animations with 6 variants + stagger' },
  { id: 'animation-page-transition',    name: 'Page Transition',        category: 'Animation',  desc: 'Loading bar + fade transition for Next.js App Router' },
  { id: 'animation-shimmer',            name: 'Shimmer Effect',         category: 'Animation',  desc: 'Skeleton shimmer placeholders with TextSkeleton, CardSkeleton' },
  { id: 'animation-typewriter',         name: 'Typewriter Text',        category: 'Animation',  desc: 'Types multi-string sequences with blinking cursor' },
  { id: 'chart-simple-bar',             name: 'Simple Bar Chart',       category: 'Chart',      desc: 'CSS-only bar chart, no library required' },
  { id: 'component-enhanced-button',    name: 'Enhanced Button',        category: 'Component',  desc: 'Primary / ghost / gradient variants with loading state, FAB' },
  { id: 'component-enhanced-card',      name: 'Enhanced Card',          category: 'Component',  desc: 'Glass / glow / gradient cards with 3D tilt + mouse glow' },
  { id: 'component-enhanced-input',     name: 'Enhanced Input',         category: 'Component',  desc: 'Input + Textarea with label, error, icon, focus glow' },
  { id: 'component-loading',            name: 'Loading Components',     category: 'Component',  desc: 'Spinner, Skeleton pulse, and full-screen PageLoader' },
  { id: 'component-protected-route',    name: 'Protected Route',        category: 'Component',  desc: 'Auth-guarded route wrapper, supports plan/role requirements' },
  { id: 'component-modal',              name: 'Modal',                  category: 'Component',  desc: 'Accessible dialog with backdrop and 4 size variants' },
  { id: 'component-user-avatar',        name: 'User Avatar',            category: 'Component',  desc: 'Deterministic fallback image + 4 sizes, round or square' },
  { id: 'component-language-switcher',  name: 'Language Switcher',      category: 'Component',  desc: 'Globe-icon dropdown, reads/writes locale cookie' },
  { id: 'component-legal-consent-modal',name: 'Legal Consent Modal',    category: 'Component',  desc: 'Full-screen GDPR gate with checkbox, privacy/terms links' },
  { id: 'component-icons',              name: 'Feature Icons',          category: 'Component',  desc: 'Product feature SVG icons organised by section color' },
  { id: 'component-error-boundary',     name: 'Error Boundary',         category: 'Component',  desc: 'React class error catcher with custom fallback support' },
  { id: 'component-toast',              name: 'Toast Notification',     category: 'Component',  desc: 'Global toast system (success/error/warning/info), stackable' },
  { id: 'component-onboarding',         name: 'Onboarding Flow',        category: 'Component',  desc: 'Multi-step wizard with progress dots and skip button' },
  { id: 'component-drawer',             name: 'Drawer / Sheet',         category: 'Component',  desc: 'Slide-in side panel or bottom sheet with Escape key support' },
  { id: 'component-faq-accordion',      name: 'FAQ Accordion',          category: 'Component',  desc: 'Animated expand/collapse, single or multi-open mode' },
  { id: 'component-tabs',               name: 'Tabs',                   category: 'Component',  desc: 'Underline or pill tabs, badge support, controlled mode' },
  { id: 'component-stepper',            name: 'Stepper',                category: 'Component',  desc: 'Increment/decrement with min/max/step, compact or full size' },
  { id: 'component-floating-label',     name: 'Floating Label Input',   category: 'Component',  desc: 'Material-style floating label + password show/hide toggle' },
  { id: 'module-dashboard-layout',      name: 'Dashboard Layout',       category: 'Module',     desc: 'Sidebar + grouped nav with active state, user avatar, logout' },
  { id: 'module-header-footer',         name: 'Header & Footer',        category: 'Module',     desc: 'Fixed header with scroll-hide + backdrop blur; grid footer' },
]

const PRO_RECIPES = [
  { id: 'animation-animated-dashboard', name: 'Animated Dashboard',    category: 'Animation',  desc: 'Self-animating marketing hero with live chart draw animation' },
  { id: 'chart-recharts',               name: 'Recharts Chart',         category: 'Chart',      desc: 'Line, Bar, and Pie charts with ResponsiveContainer wrapper' },
  { id: 'component-data-table',         name: 'Data Table',             category: 'Component',  desc: 'Sortable, paginated table with type-safe column config' },
  { id: 'component-before-after-slider',name: 'Before/After Slider',   category: 'Component',  desc: 'Touch & mouse drag-to-compare for two images' },
  { id: 'module-auth-provider',         name: 'Auth Provider',          category: 'Module',     desc: 'Context provider that initialises auth from localStorage token' },
  { id: 'module-locale-provider',       name: 'Locale Provider',        category: 'Module',     desc: 'next-intl wrapper with zero-flash cookie-based locale detection' },
]

function RecipeCard({ id, name, category, desc, pro = false }: {
  id: string; name: string; category: string; desc: string; pro?: boolean
}) {
  const catColor: Record<string, string> = {
    Animation: 'text-purple-400 bg-purple-400/10',
    Chart:     'text-blue-400   bg-blue-400/10',
    Component: 'text-green-400  bg-green-400/10',
    Module:    'text-orange-400 bg-orange-400/10',
  }
  return (
    <div className={`relative rounded-xl border p-5 flex flex-col gap-2 transition-colors ${
      pro
        ? 'border-yellow-500/20 bg-yellow-500/[0.03] hover:border-yellow-500/40'
        : 'border-white/5 bg-white/[0.02] hover:border-white/10'
    }`}>
      {pro && (
        <span className="absolute top-3 right-3 text-[10px] font-bold text-yellow-500 bg-yellow-500/10 px-2 py-0.5 rounded-full">
          PRO
        </span>
      )}
      <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full self-start ${catColor[category]}`}>
        {category}
      </span>
      <h3 className="text-sm font-semibold text-white">{name}</h3>
      <p className="text-xs text-gray-500 leading-relaxed flex-1">{desc}</p>
      <code className="text-[10px] text-gray-600 mt-1 font-mono">{id}</code>
    </div>
  )
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 pt-28 pb-20 text-center">
        <div className="inline-flex items-center gap-2 text-xs text-gray-400 border border-white/10 rounded-full px-4 py-1.5 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" />
          ShipSwift-compatible MCP server for React/Next.js
        </div>

        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6 bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
          Vinance Recipes
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          {FREE_RECIPES.length + PRO_RECIPES.length} production-ready React&nbsp;/&nbsp;Next.js components,
          delivered directly to your AI coding agent.
          Animations, charts, UI patterns, and full-stack modules — all copy-paste-ready.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-5 py-3 font-mono text-sm">
            <span className="text-gray-500">$</span>
            <span className="text-white select-all">npx skills add Austinnui/vinance-recipes-skills</span>
          </div>
          <Link
            href="#pricing"
            className="px-6 py-3 bg-white text-black font-semibold rounded-xl hover:bg-gray-100 transition-colors text-sm shrink-0"
          >
            Get Pro →
          </Link>
        </div>
      </section>

      {/* ── How it works ──────────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-center mb-12">How it works</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              step: '01',
              title: 'Install in 10 seconds',
              body: "Run one command. The MCP server is registered in your Cursor config and skills are installed globally. Reload Cursor and you're ready.",
            },
            {
              step: '02',
              title: 'Ask your AI',
              body: 'Say "add a toast notification" or "build an auth flow". The AI searches recipes, fetches full source code, and drops it into your project.',
            },
            {
              step: '03',
              title: 'Copy-paste ready',
              body: 'Every recipe is a complete TypeScript implementation. No tutorials, no half-finished snippets — just code you can use immediately.',
            },
          ].map((item) => (
            <div key={item.step} className="rounded-xl border border-white/5 bg-white/[0.02] p-6">
              <div className="text-3xl font-bold text-white/10 mb-4">{item.step}</div>
              <h3 className="text-base font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-white/10 bg-black p-6 font-mono text-sm overflow-x-auto">
          <div className="text-gray-500 mb-3"># Install once</div>
          <div className="text-white mb-6 select-all">npx skills add Austinnui/vinance-recipes-skills</div>
          <div className="text-gray-500 mb-3"># Then ask your AI:</div>
          {[
            '"add a toast notification"',
            '"build an auth flow with protected routes"',
            '"explore recipes for my e-commerce dashboard"',
            '"add a sortable data table"',
          ].map((q) => (
            <div key={q} className="text-green-400 mb-1">&gt; {q}</div>
          ))}
        </div>
      </section>

      {/* ── Free recipe catalog ───────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <div className="flex items-baseline justify-between mb-8">
          <h2 className="text-2xl font-bold">
            Free Recipes{' '}
            <span className="text-gray-500 text-base font-normal">({FREE_RECIPES.length})</span>
          </h2>
          <span className="text-sm text-gray-500">No API key required</span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {FREE_RECIPES.map((r) => <RecipeCard key={r.id} {...r} />)}
        </div>
      </section>

      {/* ── Pricing ───────────────────────────────────────────────────── */}
      <section id="pricing" className="max-w-5xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-center mb-12">Pricing</h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">

          {/* Free */}
          <div className="rounded-2xl border border-white/10 p-8">
            <h3 className="text-xl font-bold text-white mb-1">Free</h3>
            <div className="text-3xl font-bold text-white mb-6">$0</div>
            <ul className="space-y-3 text-sm text-gray-400 mb-8">
              <li className="flex items-center gap-2"><span className="text-green-400">✓</span> {FREE_RECIPES.length} production-ready recipes</li>
              <li className="flex items-center gap-2"><span className="text-green-400">✓</span> MCP Tools (listRecipes, searchRecipes, getRecipe)</li>
              <li className="flex items-center gap-2"><span className="text-green-400">✓</span> MCP Resources + Prompts</li>
              <li className="flex items-center gap-2"><span className="text-green-400">✓</span> 3 AI Skills (add-component, build-feature, explore)</li>
              <li className="flex items-center gap-2"><span className="text-green-400">✓</span> Full-text search across source code</li>
              <li className="flex items-center gap-2"><span className="text-green-400">✓</span> stdio + HTTP transport</li>
            </ul>
            <Link
              href="#install"
              className="block w-full text-center px-5 py-3 border border-white/20 text-white rounded-xl hover:bg-white/5 transition-colors text-sm font-medium"
            >
              Install Free
            </Link>
          </div>

          {/* Pro */}
          <div className="rounded-2xl border border-yellow-500/40 bg-yellow-500/[0.03] p-8 relative overflow-hidden">
            <div className="absolute top-4 right-4 text-xs font-bold text-yellow-500 bg-yellow-500/10 px-2.5 py-1 rounded-full">
              POPULAR
            </div>
            <h3 className="text-xl font-bold text-white mb-1">Pro</h3>
            <div className="text-3xl font-bold text-white mb-1">$89</div>
            <div className="text-sm text-gray-500 mb-6">One-time · Lifetime access · Unlimited projects</div>
            <ul className="space-y-3 text-sm text-gray-400 mb-8">
              <li className="flex items-center gap-2"><span className="text-yellow-400">✓</span> Everything in Free</li>
              <li className="flex items-center gap-2"><span className="text-yellow-400">✓</span> +{PRO_RECIPES.length} Pro recipes (animated dashboard, recharts, data table, auth…)</li>
              <li className="flex items-center gap-2"><span className="text-yellow-400">✓</span> All future recipes included</li>
              <li className="flex items-center gap-2"><span className="text-yellow-400">✓</span> Priority support</li>
              <li className="flex items-center gap-2"><span className="text-yellow-400">✓</span> API key for remote HTTP access</li>
            </ul>
            <a
              href="mailto:hello@digitai.blue?subject=Vinance Recipes Pro"
              className="block w-full text-center px-5 py-3 bg-yellow-500 text-black font-bold rounded-xl hover:bg-yellow-400 transition-colors text-sm"
            >
              Get Pro Access →
            </a>
          </div>
        </div>

        {/* Pro recipe list */}
        <div className="mt-12">
          <h3 className="text-lg font-semibold text-center mb-6 text-gray-300">
            Pro Recipes <span className="text-gray-600">({PRO_RECIPES.length})</span>
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {PRO_RECIPES.map((r) => <RecipeCard key={r.id} {...r} pro />)}
          </div>
        </div>
      </section>

      {/* ── Quick Install ──────────────────────────────────────────────── */}
      <section id="install" className="max-w-5xl mx-auto px-6 pb-28">
        <h2 className="text-2xl font-bold text-center mb-8">Quick Install</h2>
        <div className="max-w-2xl mx-auto space-y-4">
          {[
            { label: '1. Install skills (recommended)', code: 'npx skills add Austinnui/vinance-recipes-skills' },
            { label: '2. Or install via npx',           code: 'npx vinance-recipes install' },
            { label: '3. Reload Cursor, then ask:',     code: '"add a dashboard layout"  or  "explore recipes"' },
          ].map(({ label, code }) => (
            <div key={label} className="rounded-xl border border-white/10 overflow-hidden">
              <div className="text-xs text-gray-500 bg-white/[0.03] px-4 py-2 border-b border-white/5">{label}</div>
              <div className="p-4 font-mono text-sm text-white/80 select-all">{code}</div>
            </div>
          ))}
          <p className="text-center text-sm text-gray-600 pt-2">
            Requires{' '}
            <a href="https://cursor.so" className="text-gray-400 underline hover:text-white transition-colors">
              Cursor
            </a>{' '}
            with MCP support · Node.js 18+
          </p>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────────────────── */}
      <footer className="border-t border-white/5 py-8 text-center text-sm text-gray-600">
        <p>
          Vinance Recipes · Built with{' '}
          <a
            href="https://modelcontextprotocol.io"
            className="text-gray-500 hover:text-white transition-colors"
          >
            MCP
          </a>
          {' · '}
          <a
            href="https://github.com/Austinnui/vinance-recipes-skills"
            className="text-gray-500 hover:text-white transition-colors"
          >
            GitHub
          </a>
          {' · '}
          <a
            href="mailto:hello@digitai.blue"
            className="text-gray-500 hover:text-white transition-colors"
          >
            hello@digitai.blue
          </a>
        </p>
      </footer>
    </div>
  )
}
