import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { i as renderComponent, m as maybeRenderHead, u as renderTemplate } from "./server_BnjPkDqm.mjs";
import { t as createComponent } from "./compiler_DrvwImDW.mjs";
import { t as $$Layout } from "./Layout_C6anoaY4.mjs";
//#region src/pages/about.astro
var about_exports = /* @__PURE__ */ __exportAll({
	default: () => $$About,
	file: () => $$file,
	url: () => $$url
});
var $$About = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "About My Approach" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="max-w-4xl mx-auto px-6 py-20 text-brand-dark"><h1 class="text-4xl md:text-5xl font-extrabold mb-8">My Approach</h1><div class="prose prose-lg text-brand-dark/80 space-y-6"><p class="text-xl leading-relaxed">I believe therapy is a collaborative process. My goal is to provide a safe, non-judgmental space where you can explore your thoughts and feelings.</p><div class="bg-brand/10 p-8 rounded-2xl border border-brand/20 my-10"><h3 class="font-bold text-2xl mb-4 text-brand-dark">Specializations</h3><ul class="grid grid-cols-1 md:grid-cols-2 gap-4"><li class="flex items-center gap-2">● Anxiety & Stress</li><li class="flex items-center gap-2">● Depression</li><li class="flex items-center gap-2">● Relationship Issues</li><li class="flex items-center gap-2">● Mindfulness-Based Therapy</li></ul></div><p>With over 10 years of experience, I use evidence-based techniques like CBT and person-centered therapy to help you reach your goals.</p></div></section>` })}`;
}, "/Users/sp/Desktop/NativeRepos/unhold/src/pages/about.astro", void 0);
var $$file = "/Users/sp/Desktop/NativeRepos/unhold/src/pages/about.astro";
var $$url = "/about";
//#endregion
//#region \0virtual:astro:page:src/pages/about@_@astro
var page = () => about_exports;
//#endregion
export { page };
