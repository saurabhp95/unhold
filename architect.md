[ project-documentation-runbook/ ]
├── 🌐 01_frontend_dynamics/
│   ├── 📁 1.1_event_loop_and_concurrency/
│   │   ├── single_thread_monopoly.md ────── (Main thread blocking, infinite loop crashes, UI freezing)
│   │   ├── web_apis_and_async.md ────────── (Offloading fetch requests to browser Web APIs, client execution)
│   │   └── client_side_logging.md ───────── (Browser DevTools console vs server logs, Sentry error tracking)
│   ├── 📁 1.2_astro_and_island_hydration/
│   │   ├── island_architecture.md ───────── (Static HTML body of water vs interactive island boundaries)
│   │   ├── client_directives.md ─────────── (client:load vs client:visible latency and mobile UX trade-offs)
│   │   └── dom_interception.md ──────────── (button type="button" bug fix, custom event handlers, preventDefault)
│   └── 📁 1.3_rendering_frontiers/
│       ├── virtual_dom_caching.md ───────── (VDOM as an in-memory structural cache, diffing & reconciliation)
│       ├── list_reconciliation_keys.md ──── (O(1) lookups vs O(N) DOM rewrites using unique element keys)
│       ├── compiler_first_revolution.md ── (Svelte & React Forget compile-time surgical vanilla JS optimization)
│       └── fine_grained_reactivity.md ──── (Signals, reactive streams, bypassing component re-renders)
├── 🐍 02_backend_orchestration/
│   ├── 📁 2.1_fastapi_endpoints/
│   │   └── payload_handling.py ──────────── (Parsing asynchronous POST JSON requests from frontend)
│   ├── 📁 2.2_security_guardrails/
│   │   └── cors_middleware.py ───────────── (Cross-Origin Resource Sharing configuration for local dev ports)
│   └── 📁 2.3_async_concurrency/
│       └── background_tasks.py ──────────── (Offloading heavy AI pipelines without blocking HTTP responses)
├── 🗃️ 03_database_and_repository_pattern/
│   ├── 📁 3.1_structural_contracts/
│   │   └── abstract_base_class.py ───────── (Decoupling domain logic with Python's abc interface contract)
│   └── 📁 3.2_concrete_persistence/
│       ├── sqlite_parameterized.py ──────── (Context management and SQL injection-proof ?,?,? bindings)
│       └── nosql_migration_path.md ──────── (Pluggable architecture for zero-refactor database swaps)
└── 🚀 04_devops_and_production_readiness/
    ├── 📁 4.1_cicd_and_hosting/
    │   ├── vercel_deployment.md ─────────── (Static SSG vs SSR adapter configurations)
    │   └── astro_config_adapters.mjs ────── (Setting output modes and serverless function targets)
    ├── 📁 4.2_security_audit/ ────────────── [STATUS: QUEUED ⏳]
    ├── 📁 4.3_technical_documentation/ ─── [STATUS: QUEUED ⏳]
    └── 📁 4.4_telemetry_and_analytics/ ──── [STATUS: QUEUED ⏳]