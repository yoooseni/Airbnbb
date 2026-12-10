---
kind: page
site: StayBookingSite
revision: 34
status: approved
source_ref: my-docs/specs/plan.md; my-website/figma/Home.png; my-website/figma/ListingDetail.png; my-website/figma/Booking.png
facts_complete: true
open_questions: 0
---

# Stay Booking Site — Website assembly plan

## Catalog

| Part | Status | Scope |
|---|---|---|
| Text | starter | full public API |
| Link | starter | full public API |
| IconButton | starter | full public API |
| ContentSwitcher | starter | full public API |
| Search | starter | full public API |
| ProgressIndicator | starter | full public API |
| Button | approved_scope | reviewed scope (primary, secondary, outline, tertiary; sizes s/m/l) |
| Card | approved_scope | reviewed scope (cardType: default only) |
| RadioButton | approved_scope | reviewed scope (horizontal orientation) |

```page-spec
{
  "title": "Stay Booking Site",
  "locale": "en",
  "catalog": {
    "Text": {
      "codeHash": "6a4988876058e71f062874b336212e9d0be9833fcec2949a77409f5818013fd7",
      "cssHash": "3324044cee78fc329d9cb2df9e9a6eeb153eef8c25f168a79ff797f875a43b5d",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "a2981e6688ad881efc806e423eb1d6df1dd067d64f91268e3548abeb7e742f16"
    },
    "Link": {
      "codeHash": "9f173f62eeda46e00879a04169e253ca60ed733bdb9a40abd07a84319c6b7206",
      "cssHash": "b366b4d82603603d34e33c7733be2185ef0f163c1b6da7f22616a14a7a9b48bc",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "a2981e6688ad881efc806e423eb1d6df1dd067d64f91268e3548abeb7e742f16"
    },
    "IconButton": {
      "codeHash": "74a18609328cc083136d57b58a26fec89587b54e70de3fad5944bcb6487a9068",
      "cssHash": "a27e8a6f1ab6702d959f2edc200e965706d18d29a474486e29f47995835e56c8",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "a2981e6688ad881efc806e423eb1d6df1dd067d64f91268e3548abeb7e742f16"
    },
    "ContentSwitcher": {
      "codeHash": "29d2e61b0cb05e563caa0d63ac642a21ea43486867c79473f52f3e97dc37b264",
      "cssHash": "7f359ac6308f4b2e632335f83935899696f5708c09abc2447f8b16c15541fc5f",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "a8b4c152efb707d280df247c7fb30eaba94d3055494c08456f68fc2e51d1653c"
    },
    "Search": {
      "codeHash": "3585ebc4d94cf7b76f9482c4572b3b841e078b7f97db9d48947d18b17240eb39",
      "cssHash": "5310513f302f1713ef92aef04c8ca68982d09bd07d96bf9a38725cf8ec05da77",
      "dependencyHash": "0778067baa81a2b6b636b15bcb6f7db028bd535a783ef1ededc6fbf5c9485e3a",
      "tokensHash": "a2981e6688ad881efc806e423eb1d6df1dd067d64f91268e3548abeb7e742f16"
    },
    "ProgressIndicator": {
      "codeHash": "7c3f04bb0401515f0aafdd152ec75e698b67d7734a4fc68a3ba4c281fec7d15d",
      "cssHash": "5d29ea5bb0ee9de5fff22fe41af2ebfc1cb1c89e20fe2c6030fa11afbf7dc9e2",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "a2981e6688ad881efc806e423eb1d6df1dd067d64f91268e3548abeb7e742f16"
    },
    "Button": {
      "codeHash": "9c7cc60f7ff0f89173dbb9f40c97d69310a6f523e550c1cf591f83f537bce8d1",
      "cssHash": "83f57cb33d396a32c16ee3a14fb9ffcb05dbed0a19d0f920682778d18abafe65",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "a2981e6688ad881efc806e423eb1d6df1dd067d64f91268e3548abeb7e742f16"
    },
    "Card": {
      "codeHash": "a0aa2254f537d5e107090e4af83200febdd10d47b0a973810ce26c6f6edbed5c",
      "cssHash": "4622b6439ee7ace70d3b7e59094db2302975d8bf1de951f810a8c22feabf1c36",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "a2981e6688ad881efc806e423eb1d6df1dd067d64f91268e3548abeb7e742f16"
    },
    "RadioButton": {
      "codeHash": "eb67484a795d8d853bbe85735c9dec8e90a4a490370c21b7dbf8841471d329a7",
      "cssHash": "1a41d365950e4ff97098a63adbb50a583bed171399a89939a37161210f6f5516",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "a8b4c152efb707d280df247c7fb30eaba94d3055494c08456f68fc2e51d1653c"
    },
    "HeroBanner": {
      "codeHash": "8b3ff0e254b1d8c33b3cb126568cd429484c2227464df3271e6c6e899a9d33a5",
      "cssHash": "0e86684230417866aff9450a283540796251c7975e39c81363969f28183cc877",
      "dependencyHash": "1fd1717f15b402b3b901ae367daacc8be7d21171a64155bea0690443f936e2af",
      "tokensHash": "a8b4c152efb707d280df247c7fb30eaba94d3055494c08456f68fc2e51d1653c"
    },
    "ReservationCard": {
      "codeHash": "8d4661e6bd305ec20675e3f83f7be7934a7d3f0c92ea3ae155e6017b2668daad",
      "cssHash": "5f035c13cda918f7dbd3a215f2e4ab8be9c48b4f1935f736f9b419e95422e992",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "a8b4c152efb707d280df247c7fb30eaba94d3055494c08456f68fc2e51d1653c"
    },
    "StayCard": {
      "codeHash": "24265152ec13e6aa5bdd7c7a7b1d162c0d4b9e5dff8248ad58f5c65a6aa1871b",
      "cssHash": "c135f2f9ca507c2e7cf12d9793188af8a5d22c24b9ce554fa9ce67972c29b24f",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "a8b4c152efb707d280df247c7fb30eaba94d3055494c08456f68fc2e51d1653c"
    },
    "SiteFooter": {
      "codeHash": "b6ea980e669de03ca465476746d06c8eddd82f4f39d49167fd3769c7ffdb84b6",
      "cssHash": "be3773a0fd8bf14e38a518db902cb6a8b187d0aec1460e02af54328cadf04338",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "a8b4c152efb707d280df247c7fb30eaba94d3055494c08456f68fc2e51d1653c"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "title": "Home",
      "evidence": "my-docs/specs/plan.md Home sections; my-website/figma/Home.png",
      "responsive": "Desktop 1440px; 80px margins (48px Inspiration/Footer); 4 stay cards per row",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "header-logo",
              "component": "IconButton",
              "props": {
                "label": "Home",
                "variant": "ghost"
              },
              "states": [
                "default"
              ],
              "children": [
                "Logo"
              ]
            },
            {
              "id": "header-become-host",
              "component": "Link",
              "props": {
                "href": "/"
              },
              "states": [
                "default"
              ],
              "children": [
                "Become a Host"
              ]
            },
            {
              "id": "header-globe",
              "component": "IconButton",
              "props": {
                "label": "Change language",
                "variant": "ghost"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "header-menu",
              "component": "IconButton",
              "props": {
                "label": "Menu",
                "variant": "ghost"
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "hero",
          "tag": "section",
          "items": [
            {
              "id": "hero-banner",
              "component": "HeroBanner",
              "props": {
                "title": "Start Your Trip with Airbnb",
                "categoryItems": [
                  {
                    "id": "all",
                    "label": "All",
                    "iconSrc": "/service-tab-all.svg"
                  },
                  {
                    "id": "homes",
                    "label": "Homes",
                    "iconSrc": "/service-tab-homes.svg"
                  },
                  {
                    "id": "hotels",
                    "label": "Hotels",
                    "iconSrc": "/service-tab-hotels.svg"
                  },
                  {
                    "id": "experiences",
                    "label": "Experiences",
                    "iconSrc": "/service-tab-experiences.svg"
                  },
                  {
                    "id": "services",
                    "label": "Services"
                  }
                ],
                "defaultCategory": "all",
                "backgroundImage": "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80"
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "reservations-grid",
          "tag": "section",
          "items": [
            {
              "id": "reservation-card-1",
              "component": "ReservationCard",
              "props": {
                "title": "tiny house, tiny farm",
                "status": "CANCELED",
                "reservationCode": "XMPQKAPZ6D",
                "thumbnailSrc": "https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=400&q=80"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "reservation-card-2",
              "component": "ReservationCard",
              "props": {
                "title": "tiny house, tiny farm",
                "status": "CANCELED",
                "reservationCode": "XMPQKAPZ6D",
                "thumbnailSrc": "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=400&q=80"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "reservation-card-3",
              "component": "ReservationCard",
              "props": {
                "title": "tiny house, tiny farm",
                "status": "CANCELED",
                "reservationCode": "XMPQKAPZ6D",
                "thumbnailSrc": "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=400&q=80"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "reservation-card-4",
              "component": "ReservationCard",
              "props": {
                "title": "tiny house, tiny farm",
                "status": "CANCELED",
                "reservationCode": "XMPQKAPZ6D",
                "thumbnailSrc": "https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?w=400&q=80"
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "stay-seoul",
          "tag": "section",
          "items": [
            {
              "id": "stay-seoul-title",
              "component": "Text",
              "props": {},
              "states": [
                "default"
              ],
              "children": [
                "Stay in Seoul"
              ]
            }
          ]
        },
        {
          "id": "stay-seoul-grid",
          "tag": "section",
          "items": [
            {
              "id": "stay-card-1",
              "component": "StayCard",
              "props": {
                "city": "Groveland, California",
                "rating": "4.91",
                "location": "Yosemite National Park",
                "dates": "Oct 23 – 28",
                "pricePerNight": "$289",
                "imageSrc": "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-2",
              "component": "StayCard",
              "props": {
                "city": "Groveland, California",
                "rating": "4.91",
                "location": "Yosemite National Park",
                "dates": "Oct 23 – 28",
                "pricePerNight": "$289",
                "imageSrc": "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-3",
              "component": "StayCard",
              "props": {
                "city": "Groveland, California",
                "rating": "4.91",
                "location": "Yosemite National Park",
                "dates": "Oct 23 – 28",
                "pricePerNight": "$289",
                "imageSrc": "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&q=80"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-4",
              "component": "StayCard",
              "props": {
                "city": "Groveland, California",
                "rating": "4.91",
                "location": "Yosemite National Park",
                "dates": "Oct 23 – 28",
                "pricePerNight": "$289",
                "imageSrc": "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=600&q=80"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-5",
              "component": "StayCard",
              "props": {
                "city": "Groveland, California",
                "rating": "4.91",
                "location": "Yosemite National Park",
                "dates": "Oct 23 – 28",
                "pricePerNight": "$289",
                "imageSrc": "https://images.unsplash.com/photo-1560185008-b033196758ee?w=600&q=80"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-6",
              "component": "StayCard",
              "props": {
                "city": "Groveland, California",
                "rating": "4.91",
                "location": "Yosemite National Park",
                "dates": "Oct 23 – 28",
                "pricePerNight": "$289",
                "imageSrc": "https://images.unsplash.com/photo-1560185007-c53644e547c4?w=600&q=80"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-7",
              "component": "StayCard",
              "props": {
                "city": "Groveland, California",
                "rating": "4.91",
                "location": "Yosemite National Park",
                "dates": "Oct 23 – 28",
                "pricePerNight": "$289",
                "imageSrc": "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=600&q=80"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-8",
              "component": "StayCard",
              "props": {
                "city": "Groveland, California",
                "rating": "4.91",
                "location": "Yosemite National Park",
                "dates": "Oct 23 – 28",
                "pricePerNight": "$289",
                "imageSrc": "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=600&q=80"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-9",
              "component": "StayCard",
              "props": {
                "city": "Groveland, California",
                "rating": "4.91",
                "location": "Yosemite National Park",
                "dates": "Oct 23 – 28",
                "pricePerNight": "$289",
                "imageSrc": "https://images.unsplash.com/photo-1560185007-c53644e547c4?w=600&q=80"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-10",
              "component": "StayCard",
              "props": {
                "city": "Groveland, California",
                "rating": "4.91",
                "location": "Yosemite National Park",
                "dates": "Oct 23 – 28",
                "pricePerNight": "$289",
                "imageSrc": "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=600&q=80"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-11",
              "component": "StayCard",
              "props": {
                "city": "Groveland, California",
                "rating": "4.91",
                "location": "Yosemite National Park",
                "dates": "Oct 23 – 28",
                "pricePerNight": "$289",
                "imageSrc": "https://images.unsplash.com/photo-1560185007-c53644e547c4?w=600&q=80"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-12",
              "component": "StayCard",
              "props": {
                "city": "Groveland, California",
                "rating": "4.91",
                "location": "Yosemite National Park",
                "dates": "Oct 23 – 28",
                "pricePerNight": "$289",
                "imageSrc": "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=600&q=80"
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer",
          "items": [
            {
              "id": "site-footer",
              "component": "SiteFooter",
              "props": {},
              "states": [
                "default"
              ]
            }
          ]
        }
      ],
      "layout": {
        "root": {
          "display": "flex",
          "flex-direction": "column"
        },
        "header": {
          "display": "flex",
          "justify-content": "space-between",
          "align-items": "center",
          "padding-inline": "var(--spacing)"
        },
        "hero": {
          "display": "flex",
          "flex-direction": "column"
        },
        "stay-seoul": {
          "display": "flex",
          "flex-direction": "column",
          "gap": "var(--spacing)",
          "padding-inline": "var(--spacing)"
        },
        "stay-seoul-grid": {
          "display": "grid",
          "grid-template-columns": "repeat(4, 1fr)",
          "gap": "var(--text-title)",
          "padding-inline": "var(--spacing)",
          "padding-block": "var(--spacing)"
        },
        "footer": {
          "display": "flex",
          "flex-direction": "column"
        },
        "reservations-grid": {
          "display": "grid",
          "grid-template-columns": "repeat(4, 1fr)",
          "gap": "var(--text-title)",
          "padding-inline": "var(--spacing)",
          "padding-block": "var(--spacing)"
        }
      },
      "media": []
    },
    {
      "name": "ListingDetail",
      "path": "/listing",
      "title": "Listing Detail",
      "evidence": "my-docs/specs/plan.md ListingDetail sections; my-website/figma/ListingDetail.png",
      "responsive": "Desktop 1440px; 80px margins Header/Title/Photos, 160px sections 4-10, 48px Inspiration/Footer",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "header-logo",
              "component": "IconButton",
              "props": {
                "label": "Home",
                "variant": "ghost"
              },
              "children": [
                "Logo"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "header-search-pill",
              "component": "Text",
              "props": {},
              "states": [
                "default"
              ],
              "children": [
                "Anywhere / Any week / Add guests"
              ]
            },
            {
              "id": "header-become-host",
              "component": "Link",
              "props": {},
              "states": [
                "default"
              ],
              "children": [
                "Become a Host"
              ]
            },
            {
              "id": "header-globe",
              "component": "IconButton",
              "props": {
                "label": "Change language",
                "variant": "ghost"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "header-menu",
              "component": "IconButton",
              "props": {
                "label": "Menu",
                "variant": "ghost"
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "title-row",
          "items": [
            {
              "id": "listing-title",
              "component": "Text",
              "props": {},
              "states": [
                "default"
              ],
              "children": [
                "서면/전포역5분/최대8인/프라이빗독채/계단없음/조용한숙소/사잇길"
              ]
            },
            {
              "id": "share-btn",
              "component": "IconButton",
              "props": {
                "label": "공유하기",
                "variant": "ghost"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "save-btn",
              "component": "IconButton",
              "props": {
                "label": "저장",
                "variant": "ghost"
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "photos",
          "tag": "section",
          "items": [
            {
              "id": "photo-gallery-note",
              "component": "Text",
              "props": {},
              "states": [
                "default"
              ],
              "children": [
                "Photo gallery — left out (no kit part)"
              ]
            },
            {
              "id": "show-all-photos",
              "component": "Button",
              "props": {
                "variant": "outline"
              },
              "children": [
                "사진 모두 보기"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "summary",
          "tag": "section",
          "items": [
            {
              "id": "summary-title",
              "component": "Text",
              "props": {},
              "states": [
                "default"
              ],
              "children": [
                "Entire home in Gangneung-si, South Korea"
              ]
            },
            {
              "id": "summary-details",
              "component": "Text",
              "props": {},
              "states": [
                "default"
              ],
              "children": [
                "4 guests · 2 bedrooms · 2 beds · 2 bathrooms"
              ]
            },
            {
              "id": "guest-favourite-note",
              "component": "Text",
              "props": {},
              "states": [
                "default"
              ],
              "children": [
                "Guest favourite box — left out (no kit part)"
              ]
            }
          ]
        },
        {
          "id": "highlights",
          "tag": "section",
          "items": [
            {
              "id": "highlights-note",
              "component": "Text",
              "props": {},
              "states": [
                "default"
              ],
              "children": [
                "5 highlight rows — left out (no kit part)"
              ]
            },
            {
              "id": "learn-more",
              "component": "Link",
              "props": {
                "variant": "inline"
              },
              "children": [
                "Learn more about summaries"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "about",
          "tag": "section",
          "items": [
            {
              "id": "translation-notice",
              "component": "Text",
              "props": {},
              "states": [
                "default"
              ],
              "children": [
                "Some info has been automatically translated."
              ]
            },
            {
              "id": "show-original",
              "component": "Link",
              "props": {
                "variant": "inline"
              },
              "children": [
                "Show original"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "about-text-1",
              "component": "Text",
              "props": {},
              "states": [
                "default"
              ],
              "children": [
                "This is' stay 2572 ', located on the way to Anmok Coffee Street."
              ]
            },
            {
              "id": "about-text-2",
              "component": "Text",
              "props": {},
              "states": [
                "default"
              ],
              "children": [
                "We will try to provide a complete 'rest' for our guests."
              ]
            },
            {
              "id": "about-text-3",
              "component": "Text",
              "props": {},
              "states": [
                "default"
              ],
              "children": [
                "Stay 2572 provides a 40-pyeong space used by the host as a private house."
              ]
            },
            {
              "id": "about-text-4",
              "component": "Text",
              "props": {},
              "states": [
                "default"
              ],
              "children": [
                "(This is for 4 people)"
              ]
            },
            {
              "id": "show-more",
              "component": "Button",
              "props": {
                "variant": "outline"
              },
              "children": [
                "Show more"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "sleep",
          "tag": "section",
          "items": [
            {
              "id": "sleep-title",
              "component": "Text",
              "props": {},
              "states": [
                "default"
              ],
              "children": [
                "Where you'll sleep"
              ]
            },
            {
              "id": "bedroom-1",
              "component": "Card",
              "props": {
                "cardType": "default",
                "propertyType": "Bedroom 1",
                "propertyName": "1 queen bed"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "bedroom-2",
              "component": "Card",
              "props": {
                "cardType": "default",
                "propertyType": "Bedroom 2",
                "propertyName": "1 queen bed"
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "reservation-card",
          "items": [
            {
              "id": "reservation",
              "component": "Card",
              "props": {
                "cardType": "default",
                "originalPrice": "$500",
                "pricePerNight": "$440",
                "rating": "4.99",
                "reviewCount": "337",
                "checkIn": "2/6/2023",
                "checkOut": "2/11/2023",
                "guests": "1 guest",
                "lineItems": [
                  {
                    "label": "500 x 5 nights",
                    "amount": "$2,500"
                  },
                  {
                    "label": "Long stay discount",
                    "amount": "-$300",
                    "isDiscount": true
                  },
                  {
                    "label": "Cleaning fee",
                    "amount": "$200"
                  },
                  {
                    "label": "Service fee",
                    "amount": "$0"
                  }
                ],
                "totalLabel": "Total before taxes",
                "totalAmount": "$2,400"
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "report",
          "items": [
            {
              "id": "report-link",
              "component": "Link",
              "props": {
                "variant": "inline"
              },
              "children": [
                "리스팅 신고하기"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration-footer",
          "items": [
            {
              "id": "inspiration-footer-note",
              "component": "Text",
              "props": {},
              "states": [
                "default"
              ],
              "children": [
                "Same as Home page (Inspiration and Footer)"
              ]
            }
          ]
        }
      ],
      "layout": {},
      "media": []
    },
    {
      "name": "Booking",
      "path": "/booking",
      "title": "Booking Confirmation",
      "evidence": "my-docs/specs/plan.md Booking sections; my-website/figma/Booking.png",
      "responsive": "Desktop 1440px; 80px Header, 215px Title+columns, 48px Inspiration/Footer",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "header-logo",
              "component": "IconButton",
              "props": {
                "label": "Home",
                "variant": "ghost"
              },
              "states": [
                "default"
              ],
              "children": [
                "Logo"
              ]
            },
            {
              "id": "header-become-host",
              "component": "Link",
              "props": {
                "href": "/"
              },
              "states": [
                "default"
              ],
              "children": [
                "Become a Host"
              ]
            },
            {
              "id": "header-globe",
              "component": "IconButton",
              "props": {
                "label": "Change language",
                "variant": "ghost"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "header-menu",
              "component": "IconButton",
              "props": {
                "label": "Menu",
                "variant": "ghost"
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "title-row",
          "items": [
            {
              "id": "back-btn",
              "component": "Link",
              "props": {
                "href": "/listing"
              },
              "states": [
                "default"
              ],
              "children": [
                "←"
              ]
            },
            {
              "id": "booking-title",
              "component": "Text",
              "props": {},
              "states": [
                "default"
              ],
              "children": [
                "Confirm and pay"
              ]
            }
          ]
        },
        {
          "id": "step1",
          "tag": "section",
          "items": [
            {
              "id": "step1-title",
              "component": "Text",
              "props": {},
              "states": [
                "default"
              ],
              "children": [
                "1. Choose when to pay"
              ]
            },
            {
              "id": "radio-pay-now",
              "component": "RadioButton",
              "props": {
                "orientation": "horizontal",
                "items": [
                  {
                    "value": "pay-now",
                    "label": "Pay £340.91 now"
                  }
                ]
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "radio-pay-later",
              "component": "RadioButton",
              "props": {
                "orientation": "horizontal",
                "items": [
                  {
                    "value": "pay-later",
                    "label": "Pay £0 now"
                  }
                ]
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "radio-klarna",
              "component": "RadioButton",
              "props": {
                "orientation": "horizontal",
                "items": [
                  {
                    "value": "klarna",
                    "label": "Pay in 3 payments with Klarna"
                  }
                ]
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "next-btn",
              "component": "Button",
              "props": {
                "variant": "primary",
                "size": "s"
              },
              "states": [
                "default"
              ],
              "children": [
                "Next"
              ]
            }
          ]
        },
        {
          "id": "step2",
          "tag": "section",
          "items": [
            {
              "id": "step2-title",
              "component": "Text",
              "props": {},
              "states": [
                "default"
              ],
              "children": [
                "2. Add a payment method"
              ]
            }
          ]
        },
        {
          "id": "step3",
          "tag": "section",
          "items": [
            {
              "id": "step3-title",
              "component": "Text",
              "props": {},
              "states": [
                "default"
              ],
              "children": [
                "3. Review your reservation"
              ]
            }
          ]
        },
        {
          "id": "summary",
          "tag": "section",
          "items": [
            {
              "id": "summary-card",
              "component": "Card",
              "props": {
                "cardType": "default",
                "propertyName": "STAY 2572",
                "rating": "4.98",
                "reviewCount": "487",
                "lineItems": [
                  {
                    "label": "2 nights x £170.46",
                    "amount": "£340.91"
                  }
                ],
                "totalLabel": "Total GBP",
                "totalAmount": "£340.91"
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "notice",
          "tag": "section",
          "items": [
            {
              "id": "notice-text",
              "component": "Text",
              "props": {},
              "states": [
                "default"
              ],
              "children": [
                "Rare find! This place is usually booked"
              ]
            }
          ]
        },
        {
          "id": "footer",
          "items": [
            {
              "id": "site-footer",
              "component": "SiteFooter",
              "props": {},
              "states": [
                "default"
              ]
            }
          ]
        }
      ],
      "layout": {
        "root": {
          "display": "flex",
          "flex-direction": "column"
        },
        "header": {
          "display": "flex",
          "justify-content": "space-between",
          "align-items": "center",
          "padding-inline": "var(--spacing)"
        },
        "title-row": {
          "display": "flex",
          "align-items": "center",
          "gap": "var(--spacing)",
          "padding-inline": "var(--spacing)"
        },
        "step1": {
          "display": "flex",
          "flex-direction": "column",
          "gap": "var(--spacing)",
          "padding": "calc(var(--spacing) * 6)",
          "border": "1px solid var(--color-border)",
          "border-radius": "var(--radius-lg)",
          "box-shadow": "var(--shadow-elevation-03)"
        },
        "step2": {
          "display": "flex",
          "flex-direction": "column",
          "gap": "var(--spacing)",
          "padding": "calc(var(--spacing) * 6)",
          "border": "1px solid var(--color-border)",
          "border-radius": "var(--radius-lg)"
        },
        "step3": {
          "display": "flex",
          "flex-direction": "column",
          "gap": "var(--spacing)",
          "padding": "calc(var(--spacing) * 6)",
          "border": "1px solid var(--color-border)",
          "border-radius": "var(--radius-lg)"
        },
        "summary": {
          "display": "flex",
          "flex-direction": "column",
          "gap": "var(--spacing)",
          "padding": "calc(var(--spacing) * 6)",
          "border": "1px solid var(--color-border)",
          "border-radius": "var(--radius-lg)"
        },
        "notice": {
          "display": "flex",
          "align-items": "center",
          "gap": "var(--spacing)",
          "padding": "calc(var(--spacing) * 4)",
          "background": "#FFF0F5",
          "border-radius": "var(--radius-lg)"
        },
        "footer": {
          "display": "flex",
          "flex-direction": "column"
        }
      },
      "media": []
    }
  ]
}
```

## Sourced facts and decisions

| Topic | Sourced facts and evidence | AI interpretation | Student decision/correction |
|---|---|---|---|
| Pages, routes, titles | plan.md: Home /, ListingDetail /listing, Booking /booking | — | Confirmed |
| Home sections | page-1-home.md: Header, Hero, Your reservations, Stay in Seoul, Inspiration, Footer | ContentSwitcher for service tabs, Search for Where field, Card for reservation/stay cards | Filter chips left out (Chip not reviewed) |
| ListingDetail sections | page-2-listing-detail.md: 12 sections | Card default type for bedrooms and reservation card | Photo gallery, guest favourite, highlights left out (no kit part) |
| Booking sections | page-3-booking.md: 9 sections | RadioButton for payment choices, Card default for summary, Link for back button | — |
| Navigation | spec.md: logo → /, Reserve → /booking, back → /listing | Link with href for page navigation; IconButton for logo | — |
| Copy | All exact words from page documents | — | Confirmed |
| Pictures | No files in my-assets/images | All sections without pictures | Confirmed |
| Inspiration content | "Use the same words as my Figma" | Will fill in from Figma when bringing in colors | Confirmed |
| Footer links | "Use the same words as my Figma" | Will fill in from Figma when bringing in colors | Confirmed |

## Questions

| Question ID | Decision needed, choices and impact | Student answer | Status |
|---|---|---|---|
| Q-01 | Button is stale — run `pnpm ds:review Button` to unblock? | Done — approved_scope (chosen in chat) | resolved |
| Q-02 | Card is stale — run `pnpm ds:review Card` to unblock? | Done — approved_scope, cardType "default" only (chosen in chat) | resolved |
| Q-03 | RadioButton is stale — run `pnpm ds:review RadioButton` to unblock? | Done — approved_scope (chosen in chat) | resolved |
| Q-04 | Chip is unverified — leave out filter chips? | Leave out filter chips for now (chosen in chat) | resolved |
