import { useEffect, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import { ArrowDown, ArrowUpRight, BookOpen, Heart, Mail, MapPin, Menu, Phone, Sprout, Utensils, X } from "lucide-react";
//#region src/routes/index.tsx?tsr-split=component
var mealImage = { url: `/victorias-outreach-center/community-table.png` };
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
	const [menuOpen, setMenuOpen] = useState(false);
	const [ready, setReady] = useState(false);
	useEffect(() => {
		setReady(true);
	}, []);
	return /* @__PURE__ */ jsxs("div", {
		id: "top",
		className: "site-shell",
		children: [
			/* @__PURE__ */ jsx("a", {
				className: "skip-link",
				href: "#main",
				children: "Skip to content"
			}),
			/* @__PURE__ */ jsxs("header", {
				className: "site-header",
				children: [
					/* @__PURE__ */ jsxs("a", {
						href: "#top",
						className: "wordmark",
						"aria-label": "Victoria’s Outreach Center home",
						children: [/* @__PURE__ */ jsxs("span", { children: ["Victoria’s", /* @__PURE__ */ jsx("span", {
							className: "wordmark-dot",
							children: "."
						})] }), /* @__PURE__ */ jsx("small", { children: "OUTREACH CENTER" })]
					}),
					/* @__PURE__ */ jsxs("nav", {
						className: "desktop-nav",
						"aria-label": "Main navigation",
						children: [
							/* @__PURE__ */ jsx("a", {
								href: "#story",
								children: "Our story"
							}),
							/* @__PURE__ */ jsx("a", {
								href: "#vision",
								children: "Our vision"
							}),
							/* @__PURE__ */ jsxs("a", {
								href: "#contact",
								className: "nav-contact",
								children: ["Let’s connect ", /* @__PURE__ */ jsx(ArrowUpRight, { size: 16 })]
							})
						]
					}),
					ready && /* @__PURE__ */ jsx("button", {
						className: "mobile-menu-button",
						"aria-label": menuOpen ? "Close menu" : "Open menu",
						"aria-expanded": menuOpen,
						"aria-controls": "mobile-navigation",
						onClick: () => setMenuOpen(!menuOpen),
						children: menuOpen ? /* @__PURE__ */ jsx(X, {}) : /* @__PURE__ */ jsx(Menu, {})
					})
				]
			}),
			menuOpen && /* @__PURE__ */ jsx("nav", {
				id: "mobile-navigation",
				className: "mobile-nav",
				"aria-label": "Mobile navigation",
				children: [
					["Our story", "#story"],
					["Our vision", "#vision"],
					["Let’s connect", "#contact"]
				].map(([label, href]) => /* @__PURE__ */ jsx("a", {
					href,
					onClick: () => setMenuOpen(false),
					children: label
				}, label))
			}),
			/* @__PURE__ */ jsxs("main", {
				id: "main",
				children: [
					/* @__PURE__ */ jsxs("section", {
						className: "hero section-wrap",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "hero-copy",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "eyebrow",
									children: [/* @__PURE__ */ jsx("span", { className: "small-line" }), " ROOTED IN COMPASSION. GROWING WITH HOPE."]
								}),
								/* @__PURE__ */ jsxs("h1", { children: [
									"A place for dignity.",
									/* @__PURE__ */ jsx("br", {}),
									"A path toward",
									/* @__PURE__ */ jsx("br", {}),
									/* @__PURE__ */ jsx("em", { children: "possibility." })
								] }),
								/* @__PURE__ */ jsx("p", { children: "Everyone deserves a helping hand—and the opportunity to move forward. We’re working toward a place where individuals and families can find both." }),
								/* @__PURE__ */ jsxs("a", {
									className: "primary-link",
									href: "#story",
									children: ["Discover our story ", /* @__PURE__ */ jsx(ArrowUpRight, { size: 18 })]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "hero-location",
									children: [/* @__PURE__ */ jsx(MapPin, { size: 15 }), " A vision for Broward County, Florida"]
								})
							]
						}), /* @__PURE__ */ jsxs("div", {
							className: "hero-visual",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "photo-frame",
									children: [/* @__PURE__ */ jsx("img", {
										src: mealImage.url,
										alt: "An illustrative scene of a warm meal, fresh vegetables, and bread on a sunlit table",
										fetchPriority: "high"
									}), /* @__PURE__ */ jsx("span", {
										className: "photo-caption",
										children: "A little care can be a new beginning."
									})]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "photo-note",
									children: [/* @__PURE__ */ jsx(Heart, {
										size: 22,
										strokeWidth: 1.4
									}), /* @__PURE__ */ jsxs("span", { children: [
										"Where compassion",
										/* @__PURE__ */ jsx("br", {}),
										/* @__PURE__ */ jsx("em", { children: "meets opportunity." })
									] })]
								}),
								/* @__PURE__ */ jsx("span", {
									className: "image-disclosure",
									children: "Illustrative image"
								})
							]
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "values-strip",
						children: [
							/* @__PURE__ */ jsx("span", { children: "COMPASSION" }),
							/* @__PURE__ */ jsx("span", {
								className: "value-dot",
								children: "·"
							}),
							/* @__PURE__ */ jsx("span", { children: "DIGNITY" }),
							/* @__PURE__ */ jsx("span", {
								className: "value-dot",
								children: "·"
							}),
							/* @__PURE__ */ jsx("span", { children: "COMMUNITY" }),
							/* @__PURE__ */ jsx("span", {
								className: "value-dot",
								children: "·"
							}),
							/* @__PURE__ */ jsx("span", { children: "OPPORTUNITY" })
						]
					}),
					/* @__PURE__ */ jsxs("section", {
						id: "story",
						className: "story-section section-wrap",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "story-heading",
							children: [
								/* @__PURE__ */ jsx("div", {
									className: "eyebrow",
									children: "OUR STORY"
								}),
								/* @__PURE__ */ jsxs("h2", { children: [
									"It began with a meal.",
									/* @__PURE__ */ jsx("br", {}),
									/* @__PURE__ */ jsx("em", { children: "It grew into a mission." })
								] }),
								/* @__PURE__ */ jsxs("div", {
									className: "story-detail",
									children: [/* @__PURE__ */ jsx("span", {
										className: "story-years",
										children: "~10"
									}), /* @__PURE__ */ jsxs("span", { children: [
										"years of personal",
										/* @__PURE__ */ jsx("br", {}),
										"community outreach"
									] })]
								})
							]
						}), /* @__PURE__ */ jsxs("div", {
							className: "story-copy",
							children: [
								/* @__PURE__ */ jsx("p", {
									className: "lead",
									children: "Before there was a vision for a center, there was a kitchen—and a desire to help."
								}),
								/* @__PURE__ */ jsx("p", { children: "For approximately ten years, founder Marie Doloreth Jusme-Northecide has prepared meals and worked with friends to reach people experiencing homelessness. Through her church, she has organized food drives, gathered hygiene supplies for women, and collected backpacks and school supplies for children." }),
								/* @__PURE__ */ jsx("p", { children: "Victoria’s Outreach Center is the next chapter of that commitment: a proposed permanent space where practical support and opportunities for lasting change can come together." }),
								/* @__PURE__ */ jsxs("div", {
									className: "founder-credit",
									children: [/* @__PURE__ */ jsx("span", { className: "founder-line" }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("strong", { children: "Marie Doloreth Jusme-Northecide" }), /* @__PURE__ */ jsx("small", { children: "FOUNDER · VICTORIA’S OUTREACH CENTER" })] })]
								})
							]
						})]
					}),
					/* @__PURE__ */ jsx("section", {
						id: "vision",
						className: "vision-section",
						children: /* @__PURE__ */ jsxs("div", {
							className: "section-wrap",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "vision-heading",
									children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
										className: "eyebrow",
										children: "THE VISION WE’RE BUILDING"
									}), /* @__PURE__ */ jsxs("h2", { children: [
										"More than a helping hand.",
										/* @__PURE__ */ jsx("br", {}),
										/* @__PURE__ */ jsx("em", { children: "A way forward." })
									] })] }), /* @__PURE__ */ jsx("p", { children: "Our vision is to bring essential resources, meaningful support, and new opportunities together under one roof." })]
								}),
								/* @__PURE__ */ jsx("div", {
									className: "program-grid",
									children: programs.map(({ icon: Icon, number, title, description, items }) => /* @__PURE__ */ jsxs("article", {
										className: "program-card",
										children: [
											/* @__PURE__ */ jsxs("div", {
												className: "program-top",
												children: [/* @__PURE__ */ jsx(Icon, {
													size: 27,
													strokeWidth: 1.3
												}), /* @__PURE__ */ jsx("span", { children: number })]
											}),
											/* @__PURE__ */ jsx("h3", { children: title }),
											/* @__PURE__ */ jsx("p", { children: description }),
											/* @__PURE__ */ jsx("ul", { children: items.map((item) => /* @__PURE__ */ jsx("li", { children: item }, item)) })
										]
									}, number))
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "planning-note",
									children: [/* @__PURE__ */ jsx("span", { className: "status-dot" }), /* @__PURE__ */ jsx("p", { children: "A vision in development. These are planned services for the proposed center, not services currently available." })]
								})
							]
						})
					}),
					/* @__PURE__ */ jsxs("section", {
						className: "mission-section section-wrap",
						children: [
							/* @__PURE__ */ jsx(Heart, {
								size: 26,
								strokeWidth: 1.2
							}),
							/* @__PURE__ */ jsxs("p", { children: [
								"We believe people are more than their circumstances.",
								/* @__PURE__ */ jsx("br", {}),
								"With care, encouragement, and opportunity,",
								/* @__PURE__ */ jsx("br", {}),
								/* @__PURE__ */ jsx("em", { children: "new beginnings are possible." })
							] }),
							/* @__PURE__ */ jsx("span", { children: "THE HEART OF OUR MISSION" })
						]
					}),
					/* @__PURE__ */ jsx("section", {
						id: "contact",
						className: "contact-section",
						children: /* @__PURE__ */ jsxs("div", {
							className: "section-wrap contact-inner",
							children: [/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("div", {
									className: "eyebrow",
									children: "A MORE CARING COMMUNITY STARTS WITH CONNECTION"
								}),
								/* @__PURE__ */ jsxs("h2", { children: [
									"Every conversation",
									/* @__PURE__ */ jsx("br", {}),
									/* @__PURE__ */ jsx("em", { children: "can be a beginning." })
								] }),
								/* @__PURE__ */ jsx("p", { children: "Want to learn more about the initiative or the vision behind it? We’d love to connect." })
							] }), /* @__PURE__ */ jsxs("div", {
								className: "contact-details",
								children: [
									/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Mail, { size: 20 }), /* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx("small", { children: "EMAIL" }), /* @__PURE__ */ jsx("strong", { children: "[Public email to be added]" })] })] }),
									/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Phone, { size: 20 }), /* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx("small", { children: "PHONE" }), /* @__PURE__ */ jsx("strong", { children: "[Public phone to be added]" })] })] }),
									/* @__PURE__ */ jsx("p", { children: "Contact information will be shared here when available." })
								]
							})]
						})
					})
				]
			}),
			/* @__PURE__ */ jsxs("footer", {
				className: "site-footer section-wrap",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "footer-top",
					children: [
						/* @__PURE__ */ jsxs("a", {
							href: "#top",
							className: "wordmark",
							children: [/* @__PURE__ */ jsxs("span", { children: ["Victoria’s", /* @__PURE__ */ jsx("span", {
								className: "wordmark-dot",
								children: "."
							})] }), /* @__PURE__ */ jsx("small", { children: "OUTREACH CENTER" })]
						}),
						/* @__PURE__ */ jsx("p", { children: "Where compassion meets opportunity." }),
						/* @__PURE__ */ jsxs("a", {
							className: "back-top",
							href: "#top",
							children: ["Back to top ", /* @__PURE__ */ jsx(ArrowDown, { size: 15 })]
						})
					]
				}), /* @__PURE__ */ jsxs("div", {
					className: "footer-bottom",
					children: [/* @__PURE__ */ jsx("span", { children: "Proposed location: Broward County, Florida" }), /* @__PURE__ */ jsx("span", { children: "Nonprofit formation pending · Center in development" })]
				})]
			})
		]
	});
}
//#endregion
export { Home as component };
