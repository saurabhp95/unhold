import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { i as renderComponent, m as maybeRenderHead, u as renderTemplate } from "./server_BnjPkDqm.mjs";
import { t as createComponent } from "./compiler_DrvwImDW.mjs";
import { t as $$Layout } from "./Layout_C6anoaY4.mjs";
//#region src/pages/services.astro
var services_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Services,
	file: () => $$file,
	url: () => $$url
});
var $$Services = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Services & Rates" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="max-w-7xl mx-auto px-6 py-20"><div class="text-center mb-16"><h1 class="text-4xl md:text-6xl font-extrabold text-brand-dark mb-4">Services & Rates</h1><p class="text-lg text-brand-dark/70 max-w-2xl mx-auto">Transparent pricing and specialized care to help you invest in your well-being.</p></div><div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20"><div class="p-10 rounded-3xl bg-white border border-brand/20 shadow-sm"><h3 class="text-2xl font-bold text-brand-dark mb-2">Individual Session</h3><p class="text-brand font-bold text-3xl mb-6">Rs 2000 <span class="text-sm text-brand-dark/50 font-normal">/ 50 mins</span></p><ul class="space-y-4 text-brand-dark/70 mb-8"><li class="flex items-center gap-2">✓ Personalized treatment plan</li><li class="flex items-center gap-2">✓ Secure video or in-person</li><li class="flex items-center gap-2">✓ Secure messaging support</li></ul></div><div class="p-10 rounded-3xl bg-brand text-white shadow-lg transform md:-translate-y-4"><span class="bg-white/20 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4 inline-block">Recommended</span><h3 class="text-2xl font-bold mb-2">Group Therapy</h3><p class="text-white text-3xl mb-6">Rs 1000 <span class="text-white/60 text-sm font-normal">/ 75 mins</span></p><ul class="space-y-4 text-white/80 mb-8"><li class="flex items-center gap-2">✓ Communication workshops</li><li class="flex items-center gap-2">✓ Conflict resolution tools</li><li class="flex items-center gap-2">✓ Joint goal setting</li></ul></div></div><div class="max-w-3xl mx-auto"><h2 class="text-3xl font-bold text-brand-dark mb-8 text-center">Frequently Asked Questions</h2><div class="space-y-6"><div class="border-b border-brand/10 pb-6"><h4 class="font-bold text-brand-dark mb-2">Do you take insurance?</h4><p class="text-brand-dark/70">I am an out-of-network provider. I can provide "superbills" for you to submit for reimbursement.</p></div><div class="border-b border-brand/10 pb-6"><h4 class="font-bold text-brand-dark mb-2">What is your cancellation policy?</h4><p class="text-brand-dark/70">I require 24-hour notice for all cancellations to avoid the full session fee.</p></div></div></div></section>` })}`;
}, "/Users/sp/Desktop/NativeRepos/unhold/src/pages/services.astro", void 0);
var $$file = "/Users/sp/Desktop/NativeRepos/unhold/src/pages/services.astro";
var $$url = "/services";
//#endregion
//#region \0virtual:astro:page:src/pages/services@_@astro
var page = () => services_exports;
//#endregion
export { page };
