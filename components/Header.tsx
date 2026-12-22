"use client";
import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import { minCss } from '../lib/min-css';

export default function Header() {
	const [menuOpen, setMenuOpen] = useState(false);
	const [mounted, setMounted] = useState(false);
	const [stuck, setStuck] = useState(false);
	const [headerHeight, setHeaderHeight] = useState(0);
	const headerRef = useRef<HTMLDivElement>(null);
	const pathname = usePathname();
	// Pages with no hero photo directly under the header: the header's default
	// style floats transparently on top of a dark hero image, so on these
	// pages (plain cream background right at the top) it collided with the
	// breadcrumb/title instead of sitting on its own solid bar - same root
	// cause already fixed for /projects. Also covers pages that DO have a
	// hero photo but a bright one, where the floating white-on-transparent
	// header washes out into it - communal-entrance-doors and about-us,
	// flagged directly ("banner menu and logo is missing... add shadow to
	// make it visible", then confirmed the fix should be a dedicated white
	// bar above the photo, not an overlay - "space before the img in top
	// like a strip", same treatment as /projects, not a shadow/overlay
	// trick). The hero photo simply starts below the header's own bar
	// instead of behind it.
	// All door/window/garage-door/shutter product & category pages get the
	// light (white bar) header treatment together, even the ones whose hero
	// photo alone would have read fine with the default transparent header -
	// visual consistency across pages users click between directly, in the
	// same nav family, matters more than optimizing per-page for whatever a
	// given hero photo looks like.
	const LIGHT_PAGE_PREFIXES = ['/projects', '/doors', '/door-styles', '/garage-doors', '/grilles-shutters', '/windows', '/thank-you', '/about-us', '/blog/', '/inspiration/', '/site-map'];
	const isLightPage = LIGHT_PAGE_PREFIXES.some((p) => pathname?.startsWith(p));

	// The full-screen PRODUCTS panel is rendered via a portal straight into
	// <body> (see below) - an ancestor column div in the header has
	// position:relative + z-index:3, which creates its own CSS stacking
	// context. A position:fixed descendant does NOT escape an ancestor's
	// stacking context just because it's fixed, so the panel's z-index:999999
	// was only ever being compared within that trapped context and could
	// render underneath ordinary page content - clicks landed on whatever
	// was actually on top (e.g. the hero image), not the visible menu link.
	useEffect(() => {
		setMounted(true);
	}, []);

	// Real sticky header: dock as position:fixed once scrolled past the hero,
	// and hide/reveal based on scroll direction while docked - matching the
	// live site's own behavior (its compiled JS toggles a `scrolling-down`
	// class the same way; that JS never runs in this migration, so this had
	// stayed permanently `position: absolute` with no scroll listener at all
	// - see the "Sitewide header" entry in migration-log/CHANGES-NEEDED.md).
	// Runs for isLightPage routes too (initially scoped out, added back on
	// request): those pages have no hero to float over, so the header sits
	// in normal document flow at rest - once it docks as position:fixed it
	// stops reserving that space, which would jump page content up by the
	// header's own height. The spacer effect below measures and compensates
	// for exactly that, only while both isLightPage and stuck are true.
	//
	// The header no longer hides while scrolling down - it stays visible the
	// whole way down the page (requested: "the header should show perfectly
	// when scrolled down"). Hero routes keep it position:fixed from the very
	// top (transparent over the hero), so there is never a jump; once
	// .header-stuck applies it compacts - shorter bar, smaller logo, solid
	// background - all via CSS transitions (see the style block below).
	useEffect(() => {
		const STUCK_AT = isLightPage ? 10 : 60; // light pages have no hero to scroll past
		let raf = 0;

		const update = () => {
			raf = 0;
			setStuck(window.scrollY > STUCK_AT);
		};
		const onScroll = () => {
			if (!raf) raf = requestAnimationFrame(update);
		};

		update(); // set correct initial state if the page loads mid-scroll
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => {
			window.removeEventListener('scroll', onScroll);
			if (raf) cancelAnimationFrame(raf);
		};
	}, [isLightPage]);

	// Measure the header's own in-flow height (only the currently-visible
	// row contributes, since the other is display:none at this breakpoint)
	// so the isLightPage spacer below can reserve exactly that much space
	// once the header docks as position:fixed and leaves the flow.
	// ResizeObserver rather than a one-time measurement: this height
	// differs across the responsive breakpoints (row-1 desktop/medium vs
	// row-2 mobile), so it needs to stay correct across a resize too.
	useEffect(() => {
		if (!isLightPage || !headerRef.current) return;
		const el = headerRef.current;
		// Only the resting (in-flow) height counts: once docked, the rows are
		// position:fixed and this wrapper collapses to ~1px (its border), and
		// the compact docked bar is shorter anyway - reserving either of those
		// would make the page content jump up.
		const measure = () => {
			const h = el.offsetHeight;
			if (h > 20) setHeaderHeight(h);
		};
		measure();
		const ro = new ResizeObserver(measure);
		ro.observe(el);
		return () => ro.disconnect();
	}, [isLightPage]);

	useEffect(() => {
		// Two separate elements both open this same shared panel (it doubles
		// as the desktop "PRODUCTS" mega-menu and the mobile off-canvas
		// menu - see the portal comment above): the desktop "Products"
		// button (href="#products-panel-trigger") and row-2's off-canvas
		// trigger anchor, the one actually shown on mobile (originally
		// scraped as href="#awb-oc__2708", renamed to the stable
		// "#mobile-menu-trigger" id so this listener doesn't depend on
		// Avada's generated off-canvas id staying the same across
		// scrapes/rebuilds). querySelector (singular) would only ever find
		// and wire up ONE of these two - querySelectorAll + attaching to
		// each is required so both actually open the panel.
		const triggerBtns = Array.from(
			document.querySelectorAll<HTMLElement>(
				'a[href="#mobile-menu-trigger"], a[href="#products-panel-trigger"]',
			),
		);

		const handleTriggerClick = (e: Event) => {
			e.preventDefault();
			setMenuOpen(prev => !prev);
		};

		triggerBtns.forEach(btn => btn.addEventListener('click', handleTriggerClick));

		// Handle clicks inside and outside the menu
		const handleGlobalClick = (e: MouseEvent) => {
			const target = e.target as HTMLElement;

			// If clicking a trigger button itself, let the trigger handler deal with it
			if (triggerBtns.some(btn => btn.contains(target))) return;

			const mobileNav = document.querySelector('nav[aria-label="Mobile menu"]');
			if (menuOpen && mobileNav) {
				// Close if clicking outside
				if (!mobileNav.contains(target)) {
					setMenuOpen(false);
				}
				// Close if clicking a link inside the menu
				else if (target.tagName.toLowerCase() === 'a' || target.closest('a')) {
					setMenuOpen(false);
				}
			}
		};

		// Listen on 'click', not 'mousedown': closing the menu on mousedown
		// collapses the panel before the browser's mouseup/click for the same
		// gesture lands, so a link's default navigation action never fires -
		// clicking a link would silently just close the menu.
		document.addEventListener('click', handleGlobalClick);

		return () => {
			triggerBtns.forEach(btn => btn.removeEventListener('click', handleTriggerClick));
			document.removeEventListener('click', handleGlobalClick);
		};
	}, [menuOpen]);

	return (
		<>
			<style dangerouslySetInnerHTML={{
				__html: minCss(`

        
        /* Full-screen overlay panel - targets only the Mobile menu nav.
           Background #847b73 and padding values (50px top, 130px left, 100px
           right) are the real values from the site's own off-canvas mega-menu
           (WordPress popup id 1349) that the user pasted verbatim; all column
           layout, colors and text below are driven by inline styles on the
           ported JSX rather than by these generic rules. */
        .mobile-menu-active nav[aria-label="Mobile menu"] {
          display: block !important;
          position: fixed !important;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          width: 100vw;
          height: 100vh;
          max-width: 100vw;
          z-index: 999999 !important;
          background-color: #847b73;
          overflow-y: auto;
          padding: 50px 100px 90px 130px;
          animation: fadeIn 0.25s ease-out forwards;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .mobile-menu-active nav[aria-label="Mobile menu"] a:hover {
          opacity: 0.75;
        }

        /* Hide the regular toggle button since we use the Products button */
        .mobile-menu-active .awb-menu__toggle-button {
          display: none !important;
        }

        /* Force visibility of the mobile menu container on desktop when active */
        .mobile-menu-active .fusion-no-large-visibility,
        .mobile-menu-active .fusion-no-medium-visibility {
            display: block !important;
        }

        /* On an actual phone-width viewport the panel's desktop padding
           (50px 100px 90px 130px) and 4-column grid (25% 25% 22% 28%) leave
           almost no room per column, squeezing every column's text into a
           narrow sliver next to the others instead of stacking - reported
           after opening the menu on a real phone. Stack to a single column
           and cut the side padding down to something a phone screen can
           actually fit. */
        @media (max-width: 767px) {
          .mobile-menu-active nav[aria-label="Mobile menu"] {
            padding: 30px 24px 60px !important;
          }
          .mobile-menu-active .mobile-menu-grid {
            grid-template-columns: 1fr !important;
            row-gap: 40px !important;
          }
        }

        /* On a page with a light (white) background and no dark hero image behind
           it, the header's normal styling is unusable as-is:
           1) The nav row is positioned absolute (meant to float on top of a tall
              hero image), which collapses its parent to 0 height and lets page
              content paint over/behind it - the header effectively disappears.
           2) Its text/logo colors (--awb-color1, resolving to #ffffff) are made
              for sitting on a dark hero image, so even where it did render it
              would be invisible white-on-white.
           Fix: put the row back in normal document flow (so it reserves real
           space and pushes page content down instead of overlapping it), give
           it an opaque white bar, and swap the header-scoped color variable to
           a dark tone so nav text/buttons read as dark-on-white. The raster
           logo images are separately inverted so their light artwork reads as
           dark too. */
        ${isLightPage ? `
        /* !important on both declarations below: a page-specific compiled
           Avada CSS bundle (loaded via a <link> the page itself renders,
           later in the cascade than this <style> tag) can carry its own
           .fusion-tb-header background-color rule of equal specificity -
           found on /thank-you, whose bundle computes the header's
           background from var(--awb_header_bg_color), which in turn
           resolves from --awb-color1. Without !important, the bundle's
           later rule wins the tie and silently reverts the background to
           --awb-color1's own new dark value below, producing dark-on-dark
           (invisible) nav text. !important guarantees this wins regardless
           of which bundle a given page happens to load. */
        .fusion-tb-header {
            background-color: #ffffff !important;
            border-bottom: 1px solid #e7e6e6;
            --awb-color1: #1c1e36;
            --awb_header_bg_color: #ffffff;
        }
        .fusion-tb-header .fusion-imageframe img {
            filter: invert(1);
        }
        /* Same tie-breaking issue as the header background above, applied
           to nav link color - found on /thank-you. */
        .fusion-tb-header .awb-menu a {
            color: #1c1e36 !important;
        }
        /* Resting (not yet scrolled/docked) state only - the shared
           .header-stuck rule below overrides this back to fixed once
           docked. Same selector specificity + !important on both sides,
           so source order is the tie-breaker: this one has to come first. */
        .fusion-tb-header .fusion-builder-row-1,
        .fusion-tb-header .fusion-builder-row-2 {
            position: relative !important;
            top: auto !important;
        }
        ` : `
        /* Every other route floats this header transparently over whatever
           hero content sits behind it (see the isLightPage comment above),
           on the assumption that the hero is dark enough for the light
           logo/nav to read against. That's usually true, but as a safety
           net for any other page with an unexpectedly bright/busy hero, add
           a drop shadow that keeps the logo/nav readable regardless -
           negligible visual difference on the dark heroes this was
           originally designed for. (communal-entrance-doors and about-us
           got the full isLightPage treatment above instead, per direct
           request for a dedicated white bar rather than an overlay.) */
        .fusion-tb-header .fusion-imageframe img {
            filter: drop-shadow(0 1px 3px rgba(0,0,0,0.7)) drop-shadow(0 2px 10px rgba(0,0,0,0.55));
        }
        .fusion-tb-header .awb-menu a {
            text-shadow: 0 1px 3px rgba(0,0,0,0.7), 0 2px 10px rgba(0,0,0,0.55);
        }
        `}

        /* Real sticky header: dock as position:fixed once .header-stuck is
           applied (see the useEffect above), using the same translucent
           sticky background the site's own inline style already carries as
           --awb-sticky-background-color on isLightPage:false routes
           (hardcoded here rather than read via var() - that custom
           property's value literally includes the text "!important",
           which is only meaningful written directly after a declaration;
           substituted through var() it makes the whole background-color
           declaration invalid and the browser drops it, leaving the header
           transparent), or the same opaque white bar isLightPage already
           uses at rest otherwise - so docking never changes its color, only
           whether it's floating over the hero or fixed to the viewport top.
           It stays visible for the whole scroll (no hide-on-scroll-down).
           Docked = compact: the bar shrinks (100px -> 72px desktop, less
           padding on mobile) and the logo scales down, all transitioned
           with the same ease-out curve so the change reads as one smooth
           motion. Hero routes are position:fixed even at rest (same spot
           the old absolute row occupied at scroll 0, transparent over the
           hero), so docking never pops - only size and background animate.
           Everything is scoped to .fusion-tb-header so page sections that
           happen to reuse the fusion-builder-row-1/2 class names are never
           touched. */
        .fusion-tb-header .fusion-builder-row-1,
        .fusion-tb-header .fusion-builder-row-2 {
            transition:
                min-height 0.45s cubic-bezier(0.22, 1, 0.36, 1),
                padding 0.45s cubic-bezier(0.22, 1, 0.36, 1),
                background-color 0.45s ease,
                box-shadow 0.45s ease;
        }
        .fusion-tb-header .fusion-imageframe {
            transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
        }
        ${isLightPage ? '' : `
        .fusion-tb-header .fusion-builder-row-1,
        .fusion-tb-header .fusion-builder-row-2 {
            position: fixed !important;
            top: 0 !important;
            left: 0;
            right: 0;
            z-index: 10011;
            background-color: rgba(132,123,115,0);
        }
        `}
        .header-stuck .fusion-tb-header .fusion-builder-row-1,
        .header-stuck .fusion-tb-header .fusion-builder-row-2 {
            position: fixed !important;
            top: 0 !important;
            left: 0;
            right: 0;
            z-index: 10011;
            background-color: ${isLightPage ? '#ffffff' : 'rgba(132,123,115,0.92)'};
            -webkit-backdrop-filter: blur(10px);
            backdrop-filter: blur(10px);
            box-shadow: 0 6px 24px rgba(0,0,0,0.08);
            ${isLightPage ? 'border-bottom: 1px solid #e7e6e6;' : ''}
        }
        .header-stuck .fusion-tb-header .fusion-builder-row-1 {
            min-height: 72px !important;
            padding-top: 4px !important;
            padding-bottom: 4px !important;
        }
        .header-stuck .fusion-tb-header .fusion-builder-row-2 {
            padding-top: 10px !important;
            padding-bottom: 10px !important;
        }
        .header-stuck .fusion-tb-header .fusion-builder-row-1 .fusion-imageframe {
            transform: scale(0.8);
        }
        .header-stuck .fusion-tb-header .fusion-builder-row-2 .fusion-imageframe {
            transform: scale(0.88);
        }
        @media (prefers-reduced-motion: reduce) {
            .fusion-tb-header .fusion-builder-row-1,
            .fusion-tb-header .fusion-builder-row-2,
            .fusion-tb-header .fusion-imageframe {
                transition: none;
            }
        }
      `) }} />

			{/* Close (X) button for the full-screen menu panel. Fixed at
			    top-right rather than top-left: at top:30/left:30 it used to
			    clear the panel's original 130px desktop left-padding, but
			    that padding is cut down to 24px on phone widths (see the
			    max-width: 767px rule above), which put the X directly on
			    top of the Gallery/Doors heading text - reported after
			    opening the menu on a real phone, both at open and while
			    scrolling since this stays fixed. Top-right has nothing else
			    near it at any content width, so it can't collide again. */}
			{menuOpen && (
				<div
					style={{
						position: 'fixed',
						top: '24px', right: '24px',
						color: '#fff', fontSize: '28px', fontWeight: 'bold',
						zIndex: 1000000,
						cursor: 'pointer'
					}}
					onClick={() => setMenuOpen(false)}
				>
					<i className="fa-solid fa-xmark"></i>
				</div>
			)}

			<div
				className={[
					menuOpen ? "mobile-menu-active" : "",
					stuck ? "header-stuck" : "",
				].filter(Boolean).join(" ")}
			>
				{/* isLightPage keeps the header in normal document flow (see the
				   CSS below) so it reserves real space at rest; once it docks as
				   position:fixed that space collapses to 0 and page content
				   would jump up by the header's height. This spacer reserves the
				   same height only while docked, so nothing shifts either way.
				   Sits outside headerRef (attached to .fusion-tb-header just
				   below) so its own height never feeds back into the
				   measurement it's based on. */}
				{isLightPage && (
					<div style={{ height: stuck ? headerHeight : 0 }} />
				)}
				<div ref={headerRef} className="fusion-tb-header">
					<div className="fusion-fullwidth fullwidth-box fusion-builder-row-1 fusion-flex-container hundred-percent-fullwidth non-hundred-percent-height-scrolling fusion-no-small-visibility fusion-sticky-container fusion-absolute-container fusion-absolute-position-small fusion-absolute-position-medium fusion-absolute-position-large" data-scroll-offset="250" data-sticky-large-visibility="1" data-sticky-medium-visibility="1" data-sticky-small-visibility="1" data-transition-offset="0" style={{ "--awb-border-radius-top-left": "0px", "--awb-border-radius-top-right": "0px", "--awb-border-radius-bottom-right": "0px", "--awb-border-radius-bottom-left": "0px", "--awb-padding-top": "10px", "--awb-padding-right": "40px", "--awb-padding-bottom": "10px", "--awb-padding-left": "40px", "--awb-padding-top-small": "10px", "--awb-padding-right-small": "15px", "--awb-padding-bottom-small": "10px", "--awb-padding-left-small": "15px", "--awb-min-height": "100px", "--awb-sticky-background-color": "rgba(132,123,115,0.7) !important", "--awb-flex-wrap": "wrap" } as any}>
						<div className="fusion-builder-row fusion-row fusion-flex-align-items-center fusion-flex-content-wrap" style={{ "width": "104% !important", "maxWidth": "104% !important", "marginLeft": "calc(-4% / 2 )", "marginRight": "calc(-4% / 2 )" } as any}>
							<div className="fusion-layout-column fusion_builder_column fusion-builder-column-0 fusion_builder_column_1_1 1_1 fusion-flex-column fusion-flex-align-self-stretch" style={{ "--awb-bg-size": "cover", "--awb-width-large": "100%", "--awb-margin-top-large": "0px", "--awb-spacing-right-large": "1.92%", "--awb-margin-bottom-large": "0px", "--awb-spacing-left-large": "1.92%", "--awb-width-medium": "100%", "--awb-order-medium": "0", "--awb-spacing-right-medium": "1.92%", "--awb-spacing-left-medium": "1.92%", "--awb-width-small": "100%", "--awb-order-small": "0", "--awb-spacing-right-small": "1.92%", "--awb-spacing-left-small": "1.92%" } as any}>
								<div className="fusion-column-wrapper fusion-column-has-shadow fusion-flex-justify-content-flex-end fusion-content-layout-row fusion-flex-align-items-center">
									<div className="fusion-builder-row fusion-builder-row-inner fusion-row fusion-flex-align-items-center fusion-flex-content-wrap" style={{ "width": "104% !important", "maxWidth": "104% !important", "marginLeft": "calc(-4% / 2 )", "marginRight": "calc(-4% / 2 )" } as any}>
										<div className="fusion-layout-column fusion_builder_column_inner fusion-builder-nested-column-0 fusion_builder_column_inner_1_3 1_3 fusion-flex-column fusion-no-small-visibility" style={{ "--awb-bg-size": "cover", "--awb-width-large": "33.333333333333%", "--awb-margin-top-large": "0px", "--awb-spacing-right-large": "5.76%", "--awb-margin-bottom-large": "0px", "--awb-spacing-left-large": "0%", "--awb-width-medium": "100%", "--awb-order-medium": "0", "--awb-spacing-right-medium": "1.92%", "--awb-spacing-left-medium": "1.92%", "--awb-width-small": "100%", "--awb-order-small": "0", "--awb-spacing-right-small": "1.92%", "--awb-spacing-left-small": "1.92%" } as any}>
											<div className="fusion-column-wrapper fusion-column-has-shadow fusion-flex-justify-content-flex-start fusion-content-layout-row fusion-content-nowrap">
												<div>
													<a className="fusion-button button-flat fusion-button-default-size button-custom fusion-button-default button-1 fusion-button-default-span fusion-button-default-type" href="#products-panel-trigger" style={{ "--button_accent_color": "var(--awb-color1)", "--button_border_color": "var(--awb-color1)", "--button_accent_hover_color": "var(--awb-color2)", "--button_border_hover_color": "var(--awb-color2)", "--button_gradient_top_color": "rgba(255,255,255,0)", "--button_gradient_bottom_color": "rgba(255,255,255,0)", "--button_gradient_top_color_hover": "rgba(255,255,255,0)", "--button_gradient_bottom_color_hover": "rgba(255,255,255,0)", "--button_text_transform": "uppercase", "--button_font_size": "14px", "--button_typography-font-family": "\"Montserrat\"", "--button_typography-font-style": "normal", "--button_typography-font-weight": "600", "width": "calc(100%)" } as any} target="_self">
														<span className="fusion-button-text awb-button__text awb-button__text--default">
															Products
														</span>
														<i aria-hidden="true" className="fa-bars fas awb-button__icon awb-button__icon--default button-icon-right"></i>
													</a>
												</div>
											</div>
										</div>
										<div className="fusion-layout-column fusion_builder_column_inner fusion-builder-nested-column-1 fusion_builder_column_inner_1_3 1_3 fusion-flex-column" style={{ "--awb-bg-size": "cover", "--awb-width-large": "33.333333333333%", "--awb-margin-top-large": "0px", "--awb-spacing-right-large": "0%", "--awb-margin-bottom-large": "0px", "--awb-spacing-left-large": "0%", "--awb-width-medium": "100%", "--awb-order-medium": "0", "--awb-spacing-right-medium": "1.92%", "--awb-spacing-left-medium": "1.92%", "--awb-width-small": "100%", "--awb-order-small": "0", "--awb-spacing-right-small": "1.92%", "--awb-spacing-left-small": "1.92%" } as any}>
											<div className="fusion-column-wrapper fusion-column-has-shadow fusion-flex-justify-content-center fusion-content-layout-row fusion-content-nowrap">
												<div className="fusion-image-element" style={{ "textAlign": "center", "--awb-sticky-max-width": "200px", "--awb-max-width": "300x", "--awb-caption-title-font-family": "var(--h2_typography-font-family)", "--awb-caption-title-font-weight": "var(--h2_typography-font-weight)", "--awb-caption-title-font-style": "var(--h2_typography-font-style)", "--awb-caption-title-size": "var(--h2_typography-font-size)", "--awb-caption-title-transform": "var(--h2_typography-text-transform)", "--awb-caption-title-line-height": "var(--h2_typography-line-height)", "--awb-caption-title-letter-spacing": "var(--h2_typography-letter-spacing)" } as any}>
													<span className="fusion-imageframe imageframe-none imageframe-1 hover-type-none">
														<a aria-label="Secure House home" className="fusion-no-lightbox" href="/" target="_self">
															<img alt="Secure House" className="img-responsive wp-image-1304 disable-lazyload" decoding="async" height="51" src="/legacy-assets/optimised/logo-header.png" width="248" />
														</a>
													</span>
												</div>
											</div>
										</div>
										<div className="fusion-layout-column fusion_builder_column_inner fusion-builder-nested-column-2 fusion_builder_column_inner_1_3 1_3 fusion-flex-column" style={{ "--awb-bg-size": "cover", "--awb-width-large": "33.333333333333%", "--awb-margin-top-large": "0px", "--awb-spacing-right-large": "0%", "--awb-margin-bottom-large": "0px", "--awb-spacing-left-large": "5.76%", "--awb-width-medium": "100%", "--awb-order-medium": "0", "--awb-spacing-right-medium": "1.92%", "--awb-spacing-left-medium": "1.92%", "--awb-width-small": "100%", "--awb-order-small": "3", "--awb-spacing-right-small": "1.92%", "--awb-spacing-left-small": "1.92%" } as any}>
											<div className="fusion-column-wrapper fusion-column-has-shadow fusion-flex-justify-content-center fusion-content-layout-row">
												<nav aria-label="Main menu" className="awb-menu awb-menu_row awb-menu_em-hover mobile-mode-collapse-to-button awb-menu_icons-left awb-menu_dc-yes mobile-trigger-fullwidth-off awb-menu_mobile-toggle awb-menu_indent-left mobile-size-full-absolute loading mega-menu-loading awb-menu_desktop awb-menu_dropdown awb-menu_expand-right awb-menu_transition-fade fusion-no-small-visibility" data-breakpoint="0" data-count="0" data-expand="right" data-transition-time="300" data-transition-type="fade" style={{ "--awb-font-size": "14px", "--awb-text-transform": "uppercase", "--awb-gap": "20px", "--awb-justify-content": "space-between", "--awb-color": "var(--awb-color1)", "--awb-active-color": "var(--awb-color1)", "--awb-active-border-bottom": "1px", "--awb-active-border-color": "var(--awb-color1)", "--awb-main-justify-content": "flex-start", "--awb-mobile-justify": "flex-start", "--awb-mobile-caret-left": "auto", "--awb-mobile-caret-right": "0", "--awb-fusion-font-family-typography": "\"Montserrat\"", "--awb-fusion-font-style-typography": "normal", "--awb-fusion-font-weight-typography": "600", "--awb-fusion-font-family-submenu-typography": "inherit", "--awb-fusion-font-style-submenu-typography": "normal", "--awb-fusion-font-weight-submenu-typography": "400", "--awb-fusion-font-family-mobile-typography": "inherit", "--awb-fusion-font-style-mobile-typography": "normal", "--awb-fusion-font-weight-mobile-typography": "400" } as any}>
													<ul className="fusion-menu awb-menu__main-ul awb-menu__main-ul_row" id="menu-main-menu">
														<li className="menu-item menu-item-type-custom menu-item-object-custom menu-item-9978 awb-menu__li awb-menu__main-li awb-menu__main-li_regular" data-item-id="9978" id="menu-item-9978">
															<span className="awb-menu__main-background-default awb-menu__main-background-default_fade"></span>
															<span className="awb-menu__main-background-active awb-menu__main-background-active_fade"></span>
															<a className="awb-menu__main-a awb-menu__main-a_regular" href="https://gallery.secure-house.co.uk/">
																<span className="menu-text">
																	GALLERY
																</span>
															</a>
														</li>
														<li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-2968 awb-menu__li awb-menu__main-li awb-menu__main-li_regular" data-item-id="2968" id="menu-item-2968">
															<span className="awb-menu__main-background-default awb-menu__main-background-default_fade"></span>
															<span className="awb-menu__main-background-active awb-menu__main-background-active_fade"></span>
															<a className="awb-menu__main-a awb-menu__main-a_regular" href="/projects/">
																<span className="menu-text">
																	OUR
																	PROJECTS
																</span>
															</a>
														</li>
														<li className="menu-item menu-item-type-post_type menu-item-object-page menu-item-3542 awb-menu__li awb-menu__main-li awb-menu__main-li_regular" data-item-id="3542" id="menu-item-3542">
															<span className="awb-menu__main-background-default awb-menu__main-background-default_fade"></span>
															<span className="awb-menu__main-background-active awb-menu__main-background-active_fade"></span>
															<a className="awb-menu__main-a awb-menu__main-a_regular" href="/about-us/">
																<span className="menu-text">
																	ABOUT
																	US
																</span>
															</a>
														</li>
													</ul>
												</nav>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div className="fusion-fullwidth fullwidth-box fusion-builder-row-2 fusion-flex-container hundred-percent-fullwidth non-hundred-percent-height-scrolling fusion-no-medium-visibility fusion-no-large-visibility fusion-sticky-container fusion-absolute-container fusion-absolute-position-small fusion-absolute-position-medium fusion-absolute-position-large" data-scroll-offset="0" data-sticky-large-visibility="1" data-sticky-medium-visibility="1" data-sticky-small-visibility="1" data-transition-offset="0" style={{ "--awb-border-radius-top-left": "0px", "--awb-border-radius-top-right": "0px", "--awb-border-radius-bottom-right": "0px", "--awb-border-radius-bottom-left": "0px", "--awb-padding-top": "10px", "--awb-padding-right": "29px", "--awb-padding-bottom": "10px", "--awb-padding-left": "0px", "--awb-padding-top-small": "20px", "--awb-padding-right-small": "0px", "--awb-padding-bottom-small": "20px", "--awb-padding-left-small": "0px", "--awb-background-color-small": "rgba(157,149,142,0)", "--awb-sticky-background-color": "rgba(132,123,115,0.7) !important", "--awb-flex-wrap": "wrap", "--awb-flex-wrap-small": "nowrap" } as any}>
						<div className="fusion-builder-row fusion-row fusion-flex-align-items-flex-start fusion-flex-justify-content-center fusion-flex-content-wrap" style={{ "width": "104% !important", "maxWidth": "104% !important", "marginLeft": "calc(-4% / 2 )", "marginRight": "calc(-4% / 2 )" } as any}>
							<div className="fusion-layout-column fusion_builder_column fusion-builder-column-1 fusion_builder_column_1_1 1_1 fusion-flex-column fusion-flex-align-self-center" style={{ "--awb-bg-size": "cover", "--awb-width-large": "100%", "--awb-margin-top-large": "0px", "--awb-spacing-right-large": "1.92%", "--awb-margin-bottom-large": "0px", "--awb-spacing-left-large": "1.92%", "--awb-width-medium": "100%", "--awb-order-medium": "0", "--awb-spacing-right-medium": "1.92%", "--awb-spacing-left-medium": "1.92%", "--awb-width-small": "25%", "--awb-order-small": "0", "--awb-spacing-right-small": "0%", "--awb-spacing-left-small": "7.68%" } as any}>
								<div className="fusion-column-wrapper fusion-column-has-shadow fusion-flex-justify-content-center fusion-content-layout-row fusion-flex-align-items-stretch"></div>
							</div>
							<div className="fusion-layout-column fusion_builder_column fusion-builder-column-2 fusion_builder_column_1_1 1_1 fusion-flex-column fusion-flex-align-self-center" data-scroll-devices="small-visibility,medium-visibility,large-visibility" style={{ "--awb-bg-size": "cover", "--awb-width-large": "100%", "--awb-margin-top-large": "0px", "--awb-spacing-right-large": "1.92%", "--awb-margin-bottom-large": "0px", "--awb-spacing-left-large": "1.92%", "--awb-width-medium": "100%", "--awb-order-medium": "0", "--awb-spacing-right-medium": "1.92%", "--awb-spacing-left-medium": "1.92%", "--awb-width-small": "45%", "--awb-order-small": "1", "--awb-spacing-right-small": "0%", "--awb-spacing-left-small": "4.2666666666667%" } as any}>
								<div className="fusion-column-wrapper fusion-column-has-shadow fusion-flex-justify-content-center fusion-content-layout-row fusion-flex-align-items-stretch">
									<div className="fusion-image-element sm-text-align-right" style={{ "textAlign": "center", "--awb-caption-title-font-family": "var(--h2_typography-font-family)", "--awb-caption-title-font-weight": "var(--h2_typography-font-weight)", "--awb-caption-title-font-style": "var(--h2_typography-font-style)", "--awb-caption-title-size": "var(--h2_typography-font-size)", "--awb-caption-title-transform": "var(--h2_typography-text-transform)", "--awb-caption-title-line-height": "var(--h2_typography-line-height)", "--awb-caption-title-letter-spacing": "var(--h2_typography-letter-spacing)" } as any}>
										<span className="fusion-imageframe imageframe-none imageframe-2 hover-type-none">
											<a aria-label="Secure House home" className="fusion-no-lightbox" href="/" target="_self">
												<img alt="Secure House" className="img-responsive wp-image-1903 disable-lazyload" decoding="async" height="101" src="/legacy-assets/optimised/logo-header-mobile.webp" width="495" />
											</a>
										</span>
									</div>
								</div>
							</div>
							<div className="fusion-layout-column fusion_builder_column fusion-builder-column-3 fusion_builder_column_1_1 1_1 fusion-flex-column fusion-flex-align-self-center fusion-column-inner-bg-wrapper" data-scroll-devices="small-visibility,medium-visibility,large-visibility" style={{ "--awb-inner-bg-size": "cover", "--awb-width-large": "100%", "--awb-margin-top-large": "0px", "--awb-spacing-right-large": "1.92%", "--awb-margin-bottom-large": "0px", "--awb-spacing-left-large": "1.92%", "--awb-width-medium": "100%", "--awb-order-medium": "0", "--awb-spacing-right-medium": "1.92%", "--awb-spacing-left-medium": "1.92%", "--awb-width-small": "12%", "--awb-order-small": "3", "--awb-spacing-right-small": "0%", "--awb-spacing-left-small": "16%" } as any}>
								<span className="fusion-column-inner-bg hover-type-none">
									<a className="fusion-column-anchor" href="#mobile-menu-trigger" aria-label="Open menu" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
										<span className="fusion-column-inner-bg-image"></span>
										{/* divs, not spans - a compiled Avada rule
										    (.fusion-column-inner-bg .fusion-column-anchor span)
										    forces every span descendant here to position:absolute;
										    top:0;left:0;width:100%;height:100%, which stacked 3
										    span bars exactly on top of each other. Divs aren't
										    targeted by that selector at all. */}
										<div style={{ position: 'static', display: 'flex', flexDirection: 'column', gap: '5px', width: '24px' }}>
											<div style={{ position: 'static', display: 'block', height: '2px', width: '100%', backgroundColor: 'var(--awb-color1)' }} />
											<div style={{ position: 'static', display: 'block', height: '2px', width: '100%', backgroundColor: 'var(--awb-color1)' }} />
											<div style={{ position: 'static', display: 'block', height: '2px', width: '100%', backgroundColor: 'var(--awb-color1)' }} />
										</div>
									</a>
								</span>
								<div className="fusion-column-wrapper fusion-column-has-shadow fusion-flex-justify-content-flex-end fusion-content-layout-row fusion-flex-align-items-center">
								</div>
							</div>
							<div className="fusion-layout-column fusion_builder_column fusion-builder-column-4 fusion_builder_column_1_1 1_1 fusion-flex-column fusion-flex-align-self-center" data-scroll-devices="small-visibility,medium-visibility,large-visibility" style={{ "--awb-bg-size": "cover", "--awb-width-large": "100%", "--awb-margin-top-large": "0px", "--awb-spacing-right-large": "1.92%", "--awb-margin-bottom-large": "0px", "--awb-spacing-left-large": "1.92%", "--awb-width-medium": "100%", "--awb-order-medium": "0", "--awb-spacing-right-medium": "1.92%", "--awb-spacing-left-medium": "1.92%", "--awb-width-small": "12%", "--awb-order-small": "2", "--awb-spacing-right-small": "0%", "--awb-spacing-left-small": "16%" } as any}>
								<div className="fusion-column-wrapper fusion-column-has-shadow fusion-flex-justify-content-center fusion-content-layout-row fusion-flex-align-items-center">
									<a aria-label="Link to tel:%2002078594207" className="fb-icon-element-1 fb-icon-element fontawesome-icon fa-phone-alt fas circle-no fusion-link" href="tel: 02078594207" style={{ "--awb-iconcolor-hover": "var(--awb-color3)", "--awb-circlecolor": "#e1d8c0", "--awb-font-size": "18px", "--awb-margin-top": "0", "--awb-margin-right": "0", "--awb-margin-bottom": "0", "--awb-margin-left": "0", "--awb-align-self": "center" } as any} target="_self"></a>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			{mounted && createPortal(
				<div className={menuOpen ? "mobile-menu-active" : ""} style={menuOpen ? undefined : { display: 'none' }}>
										<nav aria-label="Mobile menu" className="awb-menu awb-menu_row awb-menu_em-hover mobile-mode-collapse-to-button awb-menu_icons-left awb-menu_dc-yes mobile-trigger-fullwidth-off awb-menu_mobile-toggle awb-menu_indent-left mobile-size-full-absolute loading mega-menu-loading awb-menu_desktop awb-menu_dropdown awb-menu_expand-right awb-menu_transition-fade" data-breakpoint="640" data-count="1" data-expand="right" data-transition-time="300" data-transition-type="fade" style={{ "--awb-font-size": "14px", "--awb-text-transform": "uppercase", "--awb-gap": "20px", "--awb-justify-content": "space-between", "--awb-color": "var(--awb-color1)", "--awb-active-color": "var(--awb-color1)", "--awb-active-border-bottom": "1px", "--awb-active-border-color": "var(--awb-color1)", "--awb-main-justify-content": "flex-start", "--awb-mobile-trigger-font-size": "24px", "--awb-mobile-trigger-color": "var(--awb-color1)", "--awb-mobile-trigger-background-color": "rgba(255,255,255,0)", "--awb-mobile-justify": "flex-start", "--awb-mobile-caret-left": "auto", "--awb-mobile-caret-right": "0", "--awb-fusion-font-family-typography": "\"Montserrat\"", "--awb-fusion-font-style-typography": "normal", "--awb-fusion-font-weight-typography": "600", "--awb-fusion-font-family-submenu-typography": "inherit", "--awb-fusion-font-style-submenu-typography": "normal", "--awb-fusion-font-weight-submenu-typography": "400", "--awb-fusion-font-family-mobile-typography": "inherit", "--awb-fusion-font-style-mobile-typography": "normal", "--awb-fusion-font-weight-mobile-typography": "400" } as any}>
											{/*
												Below: a direct port of the site's REAL "PRODUCTS" off-canvas mega-menu
												markup (WordPress off-canvas popup id 1349), pasted verbatim by the user
												from the live site. Text, hrefs, column grouping, and colors (#847b73,
												#dcd7ca, #635548) are taken 1:1 from that source, not invented. Inline
												styles are used (rather than relying on external Avada/Fusion CSS) because
												this Next.js migration does not load the theme's structural stylesheet
												site-wide for every route.

												Main-category links (Doors/Windows/Grilles/Garage doors/Projects/About
												Us/Trade/Blog/Contact us) are #fff here rather than the source's
												#dcd7ca: that pale cream only hits ~3.2:1 contrast against this panel's
												#847b73 background (vs. ~4.6:1 for the #fff sub-links right next to
												them), reading as washed out/low-contrast on a phone screen - this is
												the mobile menu (row-2's off-canvas trigger opens this same panel, see
												the wiring comment above). Left the sub-product links (UNICO SLIM LINE
												etc.) and the "Explore door styles" button at their original colors -
												not what was reported as illegible.
											*/}
											<div style={{ marginBottom: '30px' }}>
												<a href="https://gallery.secure-house.co.uk/" style={{ color: '#fff', fontWeight: 600, fontSize: '16px', textTransform: 'uppercase', letterSpacing: '0.02em', textDecoration: 'none', display: 'block' }}>Gallery</a>
											</div>
											<div className="mobile-menu-grid" style={{ display: 'grid', gridTemplateColumns: '25% 25% 22% 28%', columnGap: '56px', rowGap: 0, alignItems: 'start', width: '100%' }}>
												{/* Column 1: DOORS */}
												<div>
													<div style={{ marginBottom: '30px' }}>
														<a href="/doors/" style={{ color: '#fff', fontWeight: 600, fontSize: '16px', textTransform: 'uppercase', letterSpacing: '0.02em', textDecoration: 'none', display: 'block' }}>Doors</a>
													</div>
													<div style={{ color: '#635548', fontWeight: 500, fontSize: '16px', textTransform: 'uppercase', letterSpacing: '0.02em' }}>Residential doors</div>
													<ul style={{ listStyle: 'none', margin: '10px 0 0', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
														<li><a href="/doors/panic-room-doors/" style={{ color: '#fff', fontWeight: 400, fontSize: '14px', textDecoration: 'none', display: 'block' }}>Panic room doors</a></li>
														<li><a href="/doors/high-security-doors/" style={{ color: '#fff', fontWeight: 400, fontSize: '14px', textDecoration: 'none', display: 'block' }}>High security doors</a></li>
														<li><a href="/doors/bespoke-doors/" style={{ color: '#fff', fontWeight: 400, fontSize: '14px', textDecoration: 'none', display: 'block' }}>Bespoke doors</a></li>
													</ul>
													<div style={{ color: '#635548', fontWeight: 500, fontSize: '16px', textTransform: 'uppercase', letterSpacing: '0.02em', marginTop: '40px' }}>Commercial doors</div>
													<ul style={{ listStyle: 'none', margin: '10px 0 0', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
														<li><a href="/doors/communal-entrance-doors/" style={{ color: '#fff', fontWeight: 400, fontSize: '14px', textDecoration: 'none', display: 'block' }}>Communal entrance doors</a></li>
														<li><a href="/doors/fire-resistant-doors/" style={{ color: '#fff', fontWeight: 400, fontSize: '14px', textDecoration: 'none', display: 'block' }}>Fire resistant doors</a></li>
														<li><a href="/doors/bullet-proof-doors/" style={{ color: '#fff', fontWeight: 400, fontSize: '14px', textDecoration: 'none', display: 'block' }}>Bullet proof doors</a></li>
														<li><a href="/doors/profile-doors/" style={{ color: '#fff', fontWeight: 400, fontSize: '14px', textDecoration: 'none', display: 'block' }}>Profile doors</a></li>
													</ul>
													<ul style={{ listStyle: 'none', margin: '10px 0 0', padding: '0 0 0 35px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
														<li><a href="/doors/profile-doors/unico-slim-line/" style={{ color: '#dcd7ca', fontWeight: 400, fontSize: '14px', textDecoration: 'none', display: 'block' }}>UNICO SLIM LINE</a></li>
														<li><a href="/doors/profile-doors/fuego-fire/" style={{ color: '#dcd7ca', fontWeight: 400, fontSize: '14px', textDecoration: 'none', display: 'block' }}>FUEGO FIRE</a></li>
														<li><a href="/doors/profile-doors/presto-bullet-proof/" style={{ color: '#dcd7ca', fontWeight: 400, fontSize: '14px', textDecoration: 'none', display: 'block' }}>PRESTO BULLET PROOF</a></li>
														<li><a href="/doors/profile-doors/stainless-steel/" style={{ color: '#dcd7ca', fontWeight: 400, fontSize: '14px', textDecoration: 'none', display: 'block' }}>STAINLESS STEEL</a></li>
													</ul>
													<div style={{ color: '#635548', fontWeight: 500, fontSize: '16px', textTransform: 'uppercase', letterSpacing: '0.02em', marginTop: '40px' }}>Decorative doors</div>
													<ul style={{ listStyle: 'none', margin: '10px 0 0', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
														<li><a href="/doors/arched-doors/" style={{ color: '#fff', fontWeight: 400, fontSize: '14px', textDecoration: 'none', display: 'block' }}>Arched doors</a></li>
														<li><a href="/doors/curved-glass-doors/" style={{ color: '#fff', fontWeight: 400, fontSize: '14px', textDecoration: 'none', display: 'block' }}>Curved glass doors</a></li>
														<li><a href="/doors/stained-glass-doors/" style={{ color: '#fff', fontWeight: 400, fontSize: '14px', textDecoration: 'none', display: 'block' }}>Stained glass doors</a></li>
														<li><a href="/doors/industrial-style-doors/" style={{ color: '#fff', fontWeight: 400, fontSize: '14px', textDecoration: 'none', display: 'block' }}>Industrial style doors</a></li>
													</ul>
													<div style={{ marginTop: '20px' }}>
														<a href="/door-styles/" style={{ display: 'inline-block', backgroundColor: '#dcd7ca', color: '#635548', fontSize: '14px', fontWeight: 400, padding: '14px 24px', textDecoration: 'none' }}>Explore door styles</a>
													</div>
													<ul style={{ listStyle: 'none', margin: '14px 0 0', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
														<li><a href="/door-styles/victorian-doors/" style={{ color: '#dcd7ca', fontWeight: 400, fontSize: '14px', textDecoration: 'none', display: 'block' }}>Victorian doors</a></li>
														<li><a href="/door-styles/edwardian-doors/" style={{ color: '#dcd7ca', fontWeight: 400, fontSize: '14px', textDecoration: 'none', display: 'block' }}>Edwardian doors</a></li>
														<li><a href="/door-styles/georgian-doors/" style={{ color: '#dcd7ca', fontWeight: 400, fontSize: '14px', textDecoration: 'none', display: 'block' }}>Georgian doors</a></li>
														<li><a href="/door-styles/french-doors/" style={{ color: '#dcd7ca', fontWeight: 400, fontSize: '14px', textDecoration: 'none', display: 'block' }}>French doors</a></li>
													</ul>
												</div>

												{/* Column 2: WINDOWS + GRILLES, SHUTTERS */}
												<div style={{ paddingTop: '40px' }}>
													<div style={{ marginBottom: '10px' }}>
														<a href="/windows/" style={{ color: '#fff', fontWeight: 600, fontSize: '16px', textTransform: 'uppercase', letterSpacing: '0.02em', textDecoration: 'none', display: 'block' }}>Windows</a>
													</div>
													<ul style={{ listStyle: 'none', margin: '10px 0 0', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
														<li><a href="/windows/high-security-steel-windows/" style={{ color: '#fff', fontWeight: 400, fontSize: '14px', textDecoration: 'none', display: 'block' }}>High security steel windows</a></li>
														<li><a href="/windows/security-aluminium-windows/" style={{ color: '#fff', fontWeight: 400, fontSize: '14px', textDecoration: 'none', display: 'block' }}>Security aluminium windows</a></li>
													</ul>
													<div style={{ marginTop: '60px', marginBottom: '10px' }}>
														<a href="/grilles-shutters/" style={{ color: '#fff', fontWeight: 600, fontSize: '16px', textTransform: 'uppercase', letterSpacing: '0.02em', textDecoration: 'none', display: 'block' }}>Grilles, shutters</a>
													</div>
													<ul style={{ listStyle: 'none', margin: '10px 0 0', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
														<li><a href="/grilles-shutters/security-shutters/" style={{ color: '#fff', fontWeight: 400, fontSize: '14px', textDecoration: 'none', display: 'block' }}>Security shutters</a></li>
														<li><a href="/grilles-shutters/high-security-shutters/" style={{ color: '#fff', fontWeight: 400, fontSize: '14px', textDecoration: 'none', display: 'block' }}>High security shutters</a></li>
														<li><a href="/grilles-shutters/colllabsible-grilles/" style={{ color: '#fff', fontWeight: 400, fontSize: '14px', textDecoration: 'none', display: 'block' }}>Collabsible grilles</a></li>
													</ul>
												</div>

												{/* Column 3: GARAGE DOORS */}
												<div style={{ paddingTop: '40px' }}>
													<div style={{ marginBottom: '10px' }}>
														<a href="/garage-doors/" style={{ color: '#fff', fontWeight: 600, fontSize: '16px', textTransform: 'uppercase', letterSpacing: '0.02em', textDecoration: 'none', display: 'block' }}>Garage doors</a>
													</div>
													<ul style={{ listStyle: 'none', margin: '10px 0 0', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
														<li><a href="/garage-doors/sectional-garage-doors/" style={{ color: '#fff', fontWeight: 400, fontSize: '14px', textDecoration: 'none', display: 'block' }}>Sectional garage doors</a></li>
														<li><a href="/garage-doors/tracless-garage-doors/" style={{ color: '#fff', fontWeight: 400, fontSize: '14px', textDecoration: 'none', display: 'block' }}>Tracless garage doors</a></li>
														<li><a href="/garage-doors/side-hinged-garage-doors/" style={{ color: '#fff', fontWeight: 400, fontSize: '14px', textDecoration: 'none', display: 'block' }}>Side hinged garage doors</a></li>
														<li><a href="/garage-doors/sliding-garage-doors/" style={{ color: '#fff', fontWeight: 400, fontSize: '14px', textDecoration: 'none', display: 'block' }}>Sliding garage doors</a></li>
													</ul>
												</div>

												{/* Column 4: flat links (Products off-canvas menu) */}
												<div style={{ paddingTop: '30px' }}>
													<ul style={{ listStyle: 'none', margin: '10px 0 0', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
														<li><a href="/products/" style={{ color: '#fff', fontWeight: 600, fontSize: '14px', textTransform: 'uppercase', textDecoration: 'none', display: 'block' }}>Products</a></li>
														<li><a href="/security-levels/" style={{ color: '#fff', fontWeight: 600, fontSize: '14px', textTransform: 'uppercase', textDecoration: 'none', display: 'block' }}>Security levels</a></li>
														<li><a href="https://gallery.secure-house.co.uk/" style={{ color: '#fff', fontWeight: 600, fontSize: '14px', textTransform: 'uppercase', textDecoration: 'none', display: 'block' }}>Gallery</a></li>
														<li><a href="/projects/" style={{ color: '#fff', fontWeight: 600, fontSize: '14px', textTransform: 'uppercase', textDecoration: 'none', display: 'block' }}>Projects</a></li>
														<li><a href="/about-us/" style={{ color: '#fff', fontWeight: 600, fontSize: '14px', textTransform: 'uppercase', textDecoration: 'none', display: 'block' }}>About Us</a></li>
														<li><a href="/trade/" style={{ color: '#fff', fontWeight: 600, fontSize: '14px', textTransform: 'uppercase', textDecoration: 'none', display: 'block' }}>Trade</a></li>
														<li><a href="/blog/" style={{ color: '#fff', fontWeight: 600, fontSize: '14px', textTransform: 'uppercase', textDecoration: 'none', display: 'block' }}>Blog</a></li>
														<li><a href="/contact-us/" style={{ color: '#fff', fontWeight: 600, fontSize: '14px', textTransform: 'uppercase', textDecoration: 'none', display: 'block' }}>Contact us</a></li>
													</ul>
												</div>
											</div>
											<div style={{ marginTop: '60px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
												<a href="mailto:info@secure-house.co.uk" style={{ color: '#635548', fontSize: '14px', fontWeight: 500, textDecoration: 'none' }}>info@secure-house.co.uk</a>
												<span style={{ color: '#635548', fontSize: '14px', fontWeight: 500 }}>
													Customer support: <a href="tel:+442078594207" style={{ color: '#635548', fontWeight: 500, textDecoration: 'none' }}>+44 20 7859 4207</a>
												</span>
											</div>
										</nav>
				</div>,
				document.body
			)}
		</>
	);
}
