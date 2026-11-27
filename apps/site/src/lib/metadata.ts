import type { Metadata } from "next";
import { articles } from "@/data/articles";
import { buudyEditorialPages } from "@/data/buudyEditorialPages";
import { advertorialMarkets, type AdvertorialMarketKey } from "@/lib/advertorialMarkets";
import { SITE_NAME, SITE_URL } from "@/lib/brand";

const siteUrl = SITE_URL;
const ogImage = `${siteUrl}/img/57-w.webp`;
const icons = {
  icon: [
    { url: "/favicon.svg", type: "image/svg+xml" },
    { url: "/favicon.png", type: "image/png", sizes: "64x64" },
    { url: "/icon-192.png", type: "image/png", sizes: "192x192" }
  ],
  apple: [{ url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" }]
};
const robots = "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1";

const advertorialLanguages = {
  "x-default": `${siteUrl}/best-led-face-mask-2026`,
  en: `${siteUrl}/best-led-face-mask-2026`,
  "en-US": `${siteUrl}/best-led-face-mask-us-2026`,
  "en-GB": `${siteUrl}/best-led-face-mask-uk-2026`,
  "en-AU": `${siteUrl}/best-led-face-mask-au-2026`,
  "en-CA": `${siteUrl}/best-led-face-mask-ca-2026`
};

export const rootMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons,
  robots
};

export const defaultAdvertorialMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Best LED Face Mask UK (2026) | Best LED Light Mask Reviews",
  description:
    "Looking for the best LED face mask in the UK? Compare LED light masks for fine lines, red light routines, at-home use, face and neck coverage, and overall value.",
  authors: [{ name: `${SITE_NAME} editorial team` }],
  keywords:
    "best led face mask, best led face mask uk, best led light therapy mask, best led mask for wrinkles, best red light therapy mask, best at home led face mask, best led light mask, best face led mask, best infrared face mask, top rated led face mask",
  icons,
  alternates: {
    canonical: "/best-led-face-mask-uk-2026",
    languages: {
      "en-GB": "/best-led-face-mask-uk-2026",
      "x-default": "/best-led-face-mask-uk-2026"
    }
  },
  robots,
  openGraph: {
    title: "Best LED Face Mask UK (2026) | Best LED Light Mask Reviews",
    description:
      "Compare the best LED face masks in the UK for fine lines, red light routines, at-home use, comfort, coverage, and overall value.",
    type: "article",
    url: `${siteUrl}/best-led-face-mask-uk-2026`,
    siteName: SITE_NAME,
    images: [ogImage],
    publishedTime: "2026-06-12T00:00:00+01:00",
    modifiedTime: "2026-06-13T00:00:00+01:00"
  },
  twitter: {
    card: "summary_large_image",
    title: "Best LED Face Mask UK (2026) | Best LED Light Mask Reviews",
    description: "Compare the best LED face masks in the UK for fine lines, blemish-prone skin routines, red light, neck coverage, and value.",
    images: [ogImage]
  }
};

export const defaultHairDryerUKMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Best Hair Dryer 2026 (UK)",
  description:
    "Looking for the best hair dryer in the UK? Compare the 7-in-1 Coanda hair dryer at just £149 — premium styling, fast drying, and salon-grade results at home.",
  authors: [{ name: `${SITE_NAME} editorial team` }],
  keywords:
    "best hair dryer, best hair dryer uk, 7-in-1 hair dryer, coanda hair dryer, best coanda hair dryer 2026, hair dryer £149, best hair dryer 2026",
  icons,
  alternates: {
    canonical: "/best-hair-dryer-uk-2026",
    languages: {
      "en-GB": "/best-hair-dryer-uk-2026",
      "x-default": "/best-hair-dryer-uk-2026"
    }
  },
  robots,
  openGraph: {
    title: "Best Hair Dryer 2026 (UK)",
    description:
      "Compare the 7-in-1 Coanda hair dryer in the UK at £149 — fast drying, premium styling and salon-grade results at home.",
    type: "article",
    url: `${siteUrl}/best-hair-dryer-uk-2026`,
    siteName: SITE_NAME,
    images: [ogImage],
    publishedTime: "2026-06-12T00:00:00+01:00",
    modifiedTime: "2026-06-13T00:00:00+01:00"
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Hair Dryer 2026 (UK)",
    description: "Compare the 7-in-1 Coanda hair dryer in the UK at £149 — fast drying and salon-grade results at home.",
    images: [ogImage]
  }
};

export function advertorialMetadata(pathname: string, marketKey: AdvertorialMarketKey = "global"): Metadata {
  if (pathname.includes("hair-dryer")) {
    return defaultHairDryerUKMetadata;
  }
  const market = advertorialMarkets[marketKey];
  const region = {
    global: "",
    us: " USA",
    uk: " UK",
    au: " Australia",
    ca: " Canada"
  }[marketKey];
  const title = `Best LED Face Mask${region} (2026) | Expert Comparison`;
  const description = marketKey === "global"
    ? "Compare the best LED face masks of 2026 by wavelengths, coverage, comfort, safety signals and value, with country-specific buying links."
    : `Compare the best LED face masks in ${market.countryName} for wavelengths, face and neck coverage, comfort, safety signals and overall value.`;
  return {
    ...defaultAdvertorialMetadata,
    title,
    description,
    keywords: `best led face mask, best led face mask ${marketKey === "global" ? "2026" : market.countryName.toLowerCase()}, best led light mask, best red light mask, best at home led face mask, LED mask with neck coverage`,
    alternates: {
      canonical: `${siteUrl}${pathname}`,
      languages: advertorialLanguages
    },
    openGraph: {
      ...defaultAdvertorialMetadata.openGraph,
      title,
      description,
      locale: market.locale.replace("-", "_"),
      url: `${siteUrl}${pathname}`
    },
    twitter: {
      ...defaultAdvertorialMetadata.twitter,
      title,
      description
    }
  };
}

export const homeMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${SITE_NAME} | LED Face Mask Reviews & Buyer Guides`,
  description:
    "LED face mask reviews and country-specific buyer guides covering wavelengths, safety signals, face and neck coverage, and value.",
  authors: [{ name: `${SITE_NAME} editorial team` }],
  keywords:
    "led face mask reviews, best led face mask, red light therapy mask, led mask buyer guide, led mask with neck coverage",
  icons,
  alternates: {
    canonical: `${siteUrl}/`
  },
  robots,
  openGraph: {
    title: `${SITE_NAME} | LED Face Mask Reviews & Buyer Guides`,
    description:
      "Compare LED face masks, red light devices, face and neck coverage, wavelengths, safety signals, and value by market.",
    type: "website",
    url: `${siteUrl}/`,
    siteName: SITE_NAME,
    images: [ogImage]
  }
};

export function legalMetadata(title: string): Metadata {
  return {
    metadataBase: new URL(siteUrl),
    title: `${title} | ${SITE_NAME}`,
    robots: "noindex, nofollow"
  };
}

export function trustPageMetadata(title: string, description: string, pathname: string): Metadata {
  return {
    metadataBase: new URL(siteUrl),
    title: `${title} | ${SITE_NAME}`,
    description,
    alternates: { canonical: `${siteUrl}${pathname}` },
    robots
  };
}

export async function blogMetadata(slug: string): Promise<Metadata> {
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    return homeMetadata;
  }

  return {
    metadataBase: new URL(siteUrl),
    title: article.seoTitle,
    description: article.seoDescription,
    keywords: article.seoKeywords,
    alternates: {
      canonical: `${siteUrl}/blog/${article.slug}`
    },
    openGraph: {
      title: article.seoTitle,
      description: article.seoDescription,
      type: "article",
      url: `${siteUrl}/blog/${article.slug}`,
      images: [article.image]
    },
    twitter: {
      card: "summary_large_image",
      title: article.seoTitle,
      description: article.seoDescription,
      images: [article.image]
    }
  };
}

type RouteMetadata = {
  title: string;
  description?: string;
  canonical?: string;
  noindex?: boolean;
  image?: string;
};

const defaultLedDescription =
  "Compare the top 5 best LED face masks in the UK for 2026. Ranked for light therapy wavelengths, face & neck coverage, red light therapy, anti-ageing, wrinkles, acne and overall value.";

const routeMetadata: Record<string, RouteMetadata> = {
  "/": {
    title: "Best LED Face Mask | Practical UK Buyer Guides",
    description:
      "Practical UK buyer guides with clear criteria, transparent disclosures and useful questions to consider before making a purchase.",
    canonical: `${SITE_URL}/`
  },
  "/best-led-face-mask-uk-2026": {
    title: "Best LED Face Mask UK (2026) | Top 5 Light Therapy Masks Compared",
    description: defaultLedDescription,
    canonical: `${SITE_URL}/best-led-face-mask-uk-2026`
  },
  "/best-led-face-mask-uk-2026-video-test": {
    title: "Best LED Face Mask UK (2026) | Best LED Light Therapy Mask Reviews",
    description: defaultLedDescription,
    canonical: `${SITE_URL}/best-led-face-mask-uk-2026`,
    noindex: true
  },
  "/best-led-face-mask-uk-2026-previous": {
    title: "Best LED Face Mask UK (2026) | Best LED Light Therapy Mask Reviews",
    description: defaultLedDescription,
    canonical: `${SITE_URL}/best-led-face-mask-uk-2026`,
    noindex: true
  },
  "/best-hair-dryer-uk-2026": {
    title: "Best Hair Dryers UK (2026) | Top 5 Best Hair Dryer Reviews",
    description:
      "Compare the top 5 best hair dryers in the UK for 2026. Ranked for fast drying speed, heat control, attachments, hair protection and value.",
    canonical: `${SITE_URL}/best-hair-dryer-uk-2026`
  },
  "/dyson-vs-shark-vs-muuhu-uk": {
    title: "Dyson vs Shark vs Muuhu UK",
    description:
      "Dyson vs Shark vs Muuhu UK comparison for price, attachments, styling range, protections, free gifts and best buyer fit.",
    canonical: `${SITE_URL}/dyson-vs-shark-vs-muuhu-uk`
  },
  "/currentbody-skin-led-light-therapy-mask-review-uk": {
    title: "CurrentBody vs Buudy LED Mask UK (2026 Comparison)",
    description: "Compare CurrentBody and Buudy LED masks by UK price, wavelengths, face and neck coverage, session time, features and customer support.",
    canonical: `${SITE_URL}/currentbody-vs-buudy`
  },
  "/deluxskin-led-facial-mask-review-uk": {
    title: "DeluxeSkin vs Buudy LED Mask UK (2026)",
    description: "Compare DeluxeSkin and Buudy LED masks by UK price, wavelengths, neck coverage, treatment format and customer support.",
    canonical: `${SITE_URL}/deluxeskin-vs-buudy`
  },
  "/qure-skincare-light-therapy-mask-review-uk": {
    title: "Qure vs Buudy LED Mask UK (2026 Comparison)",
    description: "Compare Qure Q-Rejuvalight Pro and Buudy LED masks by price, wavelengths, session time, app features and face-and-neck coverage.",
    canonical: `${SITE_URL}/qureskincare-vs-buudy`
  },
  "/theraface-mask-review-uk": {
    title: "TheraFace Mask vs Buudy UK (2026 Comparison)",
    description: "Compare Therabody TheraFace Mask and Buudy by UK price, LED modes, weight, vibration, coverage and customer support.",
    canonical: `${SITE_URL}/theraface-vs-other-masks`
  },
  "/theraface-vs-buudy": {
    title: "TheraFace Mask vs Buudy UK (2026 Comparison)",
    description: "Compare Therabody TheraFace Mask and Buudy by UK price, LED modes, weight, vibration, coverage and customer support.",
    canonical: `${SITE_URL}/theraface-vs-other-masks`
  },
  "/silicon-led-mask-warning-uk": {
    title: "Are Silicone LED Masks Safe? Fit & Cleaning Guide (2026)",
    description: "Understand flexible silicone LED mask comfort, cleaning, skin contact and fit, plus how silicone compares with rigid and open designs.",
    canonical: `${SITE_URL}/silicone-led-mask-dangers`
  },
  "/floating-head-led-mask-warning-uk": {
    title: "Face-only vs Face-and-Neck LED Masks UK (2026)",
    description: "Compare face-only and face-and-neck LED masks by coverage, convenience, kit price and fit before choosing a UK device.",
    canonical: `${SITE_URL}/floating-head-warning`
  },
  "/missing-colors-led-mask-expose-uk": {
    title: "2 Wavelengths vs Multi-Colour LED Masks (2026 Guide)",
    description: "Compare focused red and near-infrared LED masks with multi-colour systems, including wavelengths, modes, coverage and value.",
    canonical: `${SITE_URL}/missing-colors-expose`
  },
  "/led-density-scam-uk": {
    title: "Does LED Count Matter in a Face Mask? (2026 Guide)",
    description: "Understand LED count, irradiance, distance, coverage and wavelength specifications before comparing light therapy face masks.",
    canonical: `${SITE_URL}/led-density-scam`
  },
  "/brand-name-premium-led-mask-uk": {
    title: "Are Premium LED Face Masks Worth It? UK 2026",
    description: "Compare premium and value LED face masks by price, wavelengths, coverage, routine, support and value—not brand recognition alone.",
    canonical: `${SITE_URL}/brand-name-premium`
  },
  "/new-advertorial": {
    title: "Best LED Face Mask UK (2026) | Top Light Therapy Masks",
    description: defaultLedDescription,
    canonical: `${SITE_URL}/new-advertorial`
  },
  "/new-led-face-mask-review-uk": {
    title: "Best LED Face Mask UK (2026) | Top Light Therapy Masks",
    description: defaultLedDescription,
    canonical: `${SITE_URL}/new-advertorial`
  },
  "/best-led-face-mask-video-review-uk": {
    title: "Best LED Face Mask UK (2026) | Video Review",
    description: defaultLedDescription,
    canonical: `${SITE_URL}/best-led-face-mask-uk-2026-previous`
  },
  ...Object.fromEntries(
    buudyEditorialPages.map((page) => [
      page.path,
      {
        title: page.metaTitle,
        description: page.metaDescription,
        canonical: `${SITE_URL}${page.path}`
      }
    ])
  )
};

const legalTitles: Record<string, string> = {
  "/privacy": "Privacy Policy",
  "/terms": "Terms of Service",
  "/disclosure": "Affiliate Disclosure",
  "/contact": "Contact Us"
};

export function metadataForPath(pathname: string): Metadata {
  if (pathname.startsWith("/blog/")) {
    const slug = pathname.replace(/^\/blog\//, "");
    const article = articles.find((item) => item.slug === slug);
    if (article) {
      return {
        metadataBase: new URL(SITE_URL),
        title: article.seoTitle,
        description: article.seoDescription,
        keywords: article.seoKeywords,
        alternates: { canonical: `${SITE_URL}/blog/${article.slug}` },
        openGraph: {
          title: article.seoTitle,
          description: article.seoDescription,
          type: "article",
          url: `${SITE_URL}/blog/${article.slug}`,
          images: [article.image]
        }
      };
    }
  }

  const legalTitle = legalTitles[pathname];
  if (legalTitle) {
    return {
      metadataBase: new URL(SITE_URL),
      title: `${legalTitle} | ${SITE_NAME}`,
      robots: "noindex, nofollow"
    };
  }

  const meta = routeMetadata[pathname] ?? routeMetadata["/best-led-face-mask-uk-2026"];
  const title = meta.title;
  const description = meta.description;
  const canonical = meta.canonical ?? `${SITE_URL}${pathname}`;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    authors: [{ name: `${SITE_NAME} editorial team` }],
    alternates: { canonical },
    robots: meta.noindex ? "noindex, nofollow" : robots,
    openGraph: {
      title,
      description,
      type: pathname === "/" ? "website" : "article",
      url: canonical,
      siteName: SITE_NAME,
      ...(meta.image ? { images: [meta.image] } : {})
    },
    ...(meta.image
      ? {
          twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [meta.image]
          }
        }
      : {})
  };
}
