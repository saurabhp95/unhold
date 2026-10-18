import { _ as createRenderInstruction, h as renderHead, i as renderComponent, m as maybeRenderHead, s as renderSlot, u as renderTemplate, w as createAstro } from "./server_BnjPkDqm.mjs";
import { t as createComponent } from "./compiler_DrvwImDW.mjs";
//#region node_modules/astro/dist/runtime/server/render/script.js
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
//#endregion
//#region src/components/Navbar.astro
var $$Navbar = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<header class="sticky top-0 z-50 w-full bg-brand-light/90 backdrop-blur-md border-b border-brand-border"><div class="max-w-7xl mx-auto flex items-center justify-between px-6 py-4 md:px-10"><!-- Logo with hand-drawn icon mark --><a href="/" class="flex items-center gap-3 group"><div class="w-8 h-8 rounded-full border border-brand/60 flex items-center justify-center text-brand font-mono text-xs"><svg class="w-5 h-5 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2C8 2 6 5 6 9v5c0 3 2 6 6 6s6-3 6-6V9c0-4-2-7-6-7z" stroke-linecap="round"></path><path d="M9 10c0-1.5 1.5-2.5 3-2.5s3 1 3 2.5v4" stroke-linecap="round"></path><path d="M12 12v3" stroke-linecap="round"></path></svg></div><div class="flex items-baseline gap-1.5"><span class="font-serif text-2xl tracking-tight text-brand-dark">Unhold</span><span class="font-script text-base text-brand font-medium">with Ramni</span></div></a><!-- Nav Links matching mockup --><nav class="hidden lg:flex items-center space-x-7 text-xs tracking-wider uppercase font-medium text-brand-muted"><a href="/about" class="hover:text-brand-dark transition-colors">About</a><a href="#therapy" class="hover:text-brand-dark transition-colors">Therapy</a><a href="#groups" class="hover:text-brand-dark transition-colors">Groups</a><a href="#organisations" class="hover:text-brand-dark transition-colors">Organisations</a><a href="#library" class="hover:text-brand-dark transition-colors">Library</a><a href="#ramni" class="hover:text-brand-dark transition-colors">Ramni</a></nav><!-- Right CTA button --><div class="hidden sm:flex items-center"><a href="#contact" class="inline-flex items-center justify-center text-xs tracking-wide uppercase px-5 py-2 rounded-full border border-brand text-brand hover:bg-brand hover:text-white transition-all duration-200">Get in touch</a></div><!-- Mobile Menu Button --><button id="mobile-menu-btn" aria-label="Toggle Navigation" class="lg:hidden p-2 text-brand-dark focus:outline-none"><svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" d="M4 6h16M4 12h16m-7 6h7"></path></svg></button></div><!-- Mobile Dropdown --><div id="mobile-menu" class="hidden lg:hidden bg-brand-light border-b border-brand-border px-6 py-4 space-y-3 text-sm"><a href="/about" class="block py-2 text-brand-muted hover:text-brand-dark border-b border-brand-border/40">About</a><a href="#therapy" class="block py-2 text-brand-muted hover:text-brand-dark border-b border-brand-border/40">Therapy</a><a href="#groups" class="block py-2 text-brand-muted hover:text-brand-dark border-b border-brand-border/40">Groups</a><a href="#organisations" class="block py-2 text-brand-muted hover:text-brand-dark border-b border-brand-border/40">Organisations</a><a href="#library" class="block py-2 text-brand-muted hover:text-brand-dark border-b border-brand-border/40">Library</a><a href="#ramni" class="block py-2 text-brand-muted hover:text-brand-dark border-b border-brand-border/40">Ramni</a><a href="#contact" class="inline-block mt-2 text-xs uppercase px-5 py-2 rounded-full border border-brand text-brand">Get in touch</a></div></header>${renderScript($$result, "/Users/sp/Desktop/NativeRepos/unhold/src/components/Navbar.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/sp/Desktop/NativeRepos/unhold/src/components/Navbar.astro", void 0);
//#endregion
//#region src/layouts/Layout.astro
createAstro("https://astro.build");
var $$Layout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Layout;
	const { title } = Astro.props;
	return renderTemplate`<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width"><title>${title} | Unhold</title>${renderHead($$result)}</head><body class="bg-brand-light text-brand-dark font-sans antialiased min-h-screen flex flex-col selection:bg-brand/20 selection:text-brand-dark">${renderComponent($$result, "Navbar", $$Navbar, {})}<main class="flex-grow">${renderSlot($$result, $$slots["default"])}</main></body></html>`;
}, "/Users/sp/Desktop/NativeRepos/unhold/src/layouts/Layout.astro", void 0);
//#endregion
export { $$Layout as t };
