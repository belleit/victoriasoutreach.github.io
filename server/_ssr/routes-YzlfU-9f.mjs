import { n as __toESM } from "../_runtime.mjs";
import { n as require_react, t as require_jsx_runtime } from "../_libs/react.mjs";
import { a as Menu, c as Heart, d as ArrowDown, i as Phone, l as BookOpen, n as Utensils, o as MapPin, r as Sprout, s as Mail, t as X, u as ArrowUpRight } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-YzlfU-9f.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var mealImage = { url: "/community-table.png" };
var programs = [
	{
		icon: Utensils,
		number: "01",
		title: "Everyday essentials",
		description: "Meeting basic needs is the first step toward a brighter tomorrow.",
		items: ["Nutritious meals & food assistance", "Showers & personal hygiene resources"]
	},
	{
		icon: Sprout,
		number: "02",
		title: "Support & connection",
		description: "A place to feel seen, supported, and part of a community.",
		items: ["Counseling referrals & wellness resources", "A community vegetable garden"]
	},
	{
		icon: BookOpen,
		number: "03",
		title: "Paths to opportunity",
		description: "Opening doors to learning, confidence, and greater independence.",
		items: ["Employment, GED & digital literacy support", "Backpacks & school supplies for children"]
	}
];
function Home() {
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setReady(true);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		id: "top",
		className: "site-shell",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				className: "skip-link",
				href: "#main",
				children: "Skip to content"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "site-header",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#top",
						className: "wordmark",
						"aria-label": "Victoria’s Outreach Center home",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Victoria’s", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "wordmark-dot",
							children: "."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "OUTREACH CENTER" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "desktop-nav",
						"aria-label": "Main navigation",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#story",
								children: "Our story"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#vision",
								children: "Our vision"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "#contact",
								className: "nav-contact",
								children: ["Let’s connect ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 16 })]
							})
						]
					}),
					ready && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "mobile-menu-button",
						"aria-label": menuOpen ? "Close menu" : "Open menu",
						"aria-expanded": menuOpen,
						"aria-controls": "mobile-navigation",
						onClick: () => setMenuOpen(!menuOpen),
						children: menuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
					})
				]
			}),
			menuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				id: "mobile-navigation",
				className: "mobile-nav",
				"aria-label": "Mobile navigation",
				children: [
					["Our story", "#story"],
					["Our vision", "#vision"],
					["Let’s connect", "#contact"]
				].map(([label, href]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href,
					onClick: () => setMenuOpen(false),
					children: label
				}, label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "main",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "hero section-wrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hero-copy",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "eyebrow",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "small-line" }), " ROOTED IN COMPASSION. GROWING WITH HOPE."]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
									"A place for dignity.",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"A path toward",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "possibility." })
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Everyone deserves a helping hand—and the opportunity to move forward. We’re working toward a place where individuals and families can find both." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									className: "primary-link",
									href: "#story",
									children: ["Discover our story ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 18 })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "hero-location",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { size: 15 }), " A vision for Broward County, Florida"]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hero-visual",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "photo-frame",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: mealImage.url,
										alt: "An illustrative scene of a warm meal, fresh vegetables, and bread on a sunlit table",
										fetchPriority: "high"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "photo-caption",
										children: "A little care can be a new beginning."
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "photo-note",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
										size: 22,
										strokeWidth: 1.4
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Where compassion",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "meets opportunity." })
									] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "image-disclosure",
									children: "Illustrative image"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "values-strip",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "COMPASSION" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "value-dot",
								children: "·"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "DIGNITY" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "value-dot",
								children: "·"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "COMMUNITY" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "value-dot",
								children: "·"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "OPPORTUNITY" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "story",
						className: "story-section section-wrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "story-heading",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "eyebrow",
									children: "OUR STORY"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
									"It began with a meal.",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "It grew into a mission." })
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "story-detail",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "story-years",
										children: "~10"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"years of personal",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										"community outreach"
									] })]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "story-copy",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "lead",
									children: "Before there was a vision for a center, there was a kitchen—and a desire to help."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "For approximately ten years, founder Marie Doloreth Jusme-Northecide has prepared meals and worked with friends to reach people experiencing homelessness. Through her church, she has organized food drives, gathered hygiene supplies for women, and collected backpacks and school supplies for children." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Victoria’s Outreach Center is the next chapter of that commitment: a proposed permanent space where practical support and opportunities for lasting change can come together." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "founder-credit",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "founder-line" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Marie Doloreth Jusme-Northecide" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "FOUNDER · VICTORIA’S OUTREACH CENTER" })] })]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "vision",
						className: "vision-section",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "section-wrap",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "vision-heading",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "eyebrow",
										children: "THE VISION WE’RE BUILDING"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
										"More than a helping hand.",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "A way forward." })
									] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Our vision is to bring essential resources, meaningful support, and new opportunities together under one roof." })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "program-grid",
									children: programs.map(({ icon: Icon, number, title, description, items }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
										className: "program-card",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "program-top",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
													size: 27,
													strokeWidth: 1.3
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: number })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: description }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item }, item)) })
										]
									}, number))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "planning-note",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "status-dot" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A vision in development. These are planned services for the proposed center, not services currently available." })]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mission-section section-wrap",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
								size: 26,
								strokeWidth: 1.2
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"We believe people are more than their circumstances.",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"With care, encouragement, and opportunity,",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "new beginnings are possible." })
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "THE HEART OF OUR MISSION" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "contact",
						className: "contact-section",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "section-wrap contact-inner",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "eyebrow",
									children: "A MORE CARING COMMUNITY STARTS WITH CONNECTION"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
									"Every conversation",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "can be a beginning." })
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Want to learn more about the initiative or the vision behind it? We’d love to connect." })
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "contact-details",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { size: 20 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "EMAIL" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "[Public email to be added]" })] })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 20 }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "PHONE" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "[Public phone to be added]" })] })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Contact information will be shared here when available." })
								]
							})]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "site-footer section-wrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "footer-top",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#top",
							className: "wordmark",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Victoria’s", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "wordmark-dot",
								children: "."
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "OUTREACH CENTER" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Where compassion meets opportunity." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							className: "back-top",
							href: "#top",
							children: ["Back to top ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { size: 15 })]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "footer-bottom",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Proposed location: Broward County, Florida" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Nonprofit formation pending · Center in development" })]
				})]
			})
		]
	});
}
//#endregion
export { Home as component };
