import type { Metadata } from "next";

import {
  ABOUT,
  CONTACT_EMAIL,
  FAQ_ITEMS,
  INSTAGRAM_URL,
  LEGAL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_NAME_KR,
  SITE_URL,
  STORE_URL,
  PRODUCT_SPEC_LABELS,
  PRODUCT_SPEC_SECTIONS,
  productColorName,
  productFamilyLabel,
  productSpecSectionBody,
  productSpecValue,
  productsInFamily,
  type NewProduct,
  type NewProductCategoryId,
} from "@/lib/site";

export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const prefix = path.startsWith("/") ? "" : "/";
  return `${SITE_URL}${prefix}${path}`;
}

export function offerPrice(price?: string): string | null {
  if (!price) return null;
  const digits = price.replace(/[^\d]/g, "");
  return digits || null;
}

export function productImagePath(product: NewProduct): string {
  return (product.mossSrc ?? product.emptySrc).split("?")[0];
}

/** Korean product type for titles and snippets. Cascade uses 비바리움. */
const PRODUCT_TYPE_KR: Record<NewProductCategoryId, string> = {
  "wall-kit": "이끼 테라리움",
  "mini-port": "식물 포트",
  "one-port": "열대식물 재배 구조",
  cascade: "비바리움",
  "drain-tower": "배수 구조물",
};

const COLOR_KR: Record<string, string> = {
  HOLLOW: "반투명",
  ODD: "인디고 퍼플",
  VOID: "블랙",
  BUG: "뱀부 그린",
  MIST: "화이트",
};

const PRODUCT_GROUP_ID: Record<NewProductCategoryId, string> = {
  "wall-kit": "wall-212",
  "mini-port": "oneport-141",
  "one-port": "starship-157",
  cascade: "cascade-600",
  "drain-tower": "drain-tower",
};

const BRAND_NAME = `${SITE_NAME} ${SITE_NAME_KR}`;
const ORGANIZATION_ID = `${SITE_URL}/#organization`;

const SHIPPING_DETAILS = {
  "@type": "OfferShippingDetails",
  shippingDestination: {
    "@type": "DefinedRegion",
    addressCountry: "KR",
  },
  shippingRate: {
    "@type": "MonetaryAmount",
    value: "4000",
    currency: "KRW",
  },
  freeShippingThreshold: {
    "@type": "MonetaryAmount",
    value: "100000",
    currency: "KRW",
  },
  deliveryTime: {
    "@type": "ShippingDeliveryTime",
    handlingTime: {
      "@type": "QuantitativeValue",
      minValue: 0,
      maxValue: 3,
      unitCode: "DAY",
    },
  },
} as const;

const RETURN_POLICY = {
  "@type": "MerchantReturnPolicy",
  applicableCountry: "KR",
  returnPolicyCategory: "https://schema.org/MerchantReturnUnspecified",
  returnFees: "https://schema.org/ReturnShippingFees",
  returnShippingFeesAmount: {
    "@type": "MonetaryAmount",
    value: "4000",
    currency: "KRW",
  },
  merchantReturnLink: `${SITE_URL}/faq`,
} as const;

const SELLER = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: BRAND_NAME,
} as const;

function productNameKr(product: NewProduct) {
  return product.nameKr.trim() || product.name;
}

function productFamilyNameKr(product: NewProduct) {
  return productNameKr(product).split(", ")[0] ?? productNameKr(product);
}

export function productSku(product: NewProduct): string {
  return `TAEGYE-${product.id}`.toUpperCase();
}

export function productSeoTitle(product: NewProduct): string {
  const typeKr = PRODUCT_TYPE_KR[product.category];
  return `${productFamilyLabel(product)} ${productColorName(product)} — ${typeKr} | ${SITE_NAME} ${SITE_NAME_KR}`;
}

/** Unique per color. Korean first: model, finish, Korean color, dimensions, and price. */
export function productSeoDescription(product: NewProduct): string {
  const color = productColorName(product);
  const typeKr = PRODUCT_TYPE_KR[product.category];
  const code = color.match(/^(HOLLOW|ODD|VOID|BUG|MIST)/)?.[1] ?? "";
  const colorKr = COLOR_KR[code] ?? "";
  const dimensions = productSpecValue(product, "dimensions");
  const price = product.price ?? "";
  const detail = [colorKr, dimensions, price].filter((part) => part.length > 0).join(", ");
  return `${productNameKr(product)} — ${typeKr}. ${detail}. ${BRAND_NAME}.`;
}

export function productDescription(product: NewProduct): string {
  return productSeoDescription(product);
}

export function pageMetadata({
  title,
  description,
  path,
  image,
  imageWidth,
  imageHeight,
  ogType = "website",
  index = true,
  canonical = true,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  ogType?: "website" | "product";
  index?: boolean;
  canonical?: boolean;
}): Metadata {
  const url = absoluteUrl(path);
  const usingDefaultShare = image == null;
  const ogImage = absoluteUrl(image ?? "/og-subpage.jpg");
  const resolvedWidth = imageWidth ?? (usingDefaultShare ? 1200 : undefined);
  const resolvedHeight = imageHeight ?? (usingDefaultShare ? 630 : undefined);
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const imageEntry =
    resolvedWidth && resolvedHeight
      ? [{ url: ogImage, width: resolvedWidth, height: resolvedHeight }]
      : [{ url: ogImage }];
  return {
    title: { absolute: fullTitle },
    description,
    ...(index ? {} : { robots: { index: false, follow: true } }),
    ...(canonical ? { alternates: { canonical: url } } : {}),
    openGraph: {
      locale: "ko_KR",
      title: fullTitle,
      description,
      url,
      siteName: `${SITE_NAME} ${SITE_NAME_KR}`,
      ...(ogType === "website" ? { type: "website" as const } : {}),
      images: imageEntry,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}

export function productMetadata(product: NewProduct): Metadata {
  return pageMetadata({
    title: productSeoTitle(product),
    description: productSeoDescription(product),
    path: `/new/${product.id}`,
    image: productImagePath(product),
    ogType: "product",
  });
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: BRAND_NAME,
        alternateName: [SITE_NAME_KR, SITE_NAME],
        url: SITE_URL,
        logo: absoluteUrl("/logo-taegye.png"),
        email: CONTACT_EMAIL,
        telephone: LEGAL.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: LEGAL.address,
          addressCountry: "KR",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: LEGAL.phone,
          email: CONTACT_EMAIL,
          areaServed: "KR",
          availableLanguage: ["ko"],
        },
        sameAs: [STORE_URL, INSTAGRAM_URL],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: BRAND_NAME,
        alternateName: [SITE_NAME_KR, SITE_NAME],
        url: SITE_URL,
        inLanguage: "ko-KR",
        publisher: { "@id": ORGANIZATION_ID },
      },
    ],
  };
}

function productOffer(product: NewProduct) {
  const price = offerPrice(product.price);
  const url = absoluteUrl(`/new/${product.id}`);
  return {
    "@type": "Offer",
    ...(price ? { price, priceCurrency: "KRW" } : {}),
    availability: "https://schema.org/InStock",
    itemCondition: "https://schema.org/NewCondition",
    url,
    seller: SELLER,
    shippingDetails: SHIPPING_DETAILS,
    hasMerchantReturnPolicy: RETURN_POLICY,
  };
}

function productNode(product: NewProduct) {
  const url = absoluteUrl(`/new/${product.id}`);
  const dimension = productSpecValue(product, "dimensions");
  const specs = [
    ...(dimension
      ? [{ "@type": "PropertyValue" as const, name: PRODUCT_SPEC_LABELS.dimensions, value: dimension }]
      : []),
    ...PRODUCT_SPEC_SECTIONS.flatMap((section) => {
      const value = productSpecSectionBody(product, section.key);
      return value ? [{ "@type": "PropertyValue" as const, name: PRODUCT_SPEC_LABELS[section.key], value }] : [];
    }),
  ];
  return {
    "@type": "Product",
    "@id": url,
    name: productNameKr(product),
    alternateName: product.name,
    sku: productSku(product),
    color: productColorName(product),
    description: productSeoDescription(product),
    brand: { "@type": "Brand", name: BRAND_NAME },
    image: absoluteUrl(productImagePath(product)),
    url,
    ...(specs.length ? { additionalProperty: specs } : {}),
    offers: productOffer(product),
  };
}

export function productJsonLd(product: NewProduct) {
  const family = productsInFamily(product);
  const colors = new Set(family.map((item) => productColorName(item)));
  const url = absoluteUrl(`/new/${product.id}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "홈", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "제품", item: absoluteUrl("/new") },
          { "@type": "ListItem", position: 3, name: productNameKr(product), item: url },
        ],
      },
      ...family.map((item) => productNode(item)),
      {
        "@type": "ProductGroup",
        name: productFamilyNameKr(product),
        productGroupID: PRODUCT_GROUP_ID[product.category],
        variesBy: colors.size > 1 ? "https://schema.org/color" : "https://schema.org/size",
        brand: { "@type": "Brand", name: BRAND_NAME },
        url,
        hasVariant: family.map((item) => ({ "@id": absoluteUrl(`/new/${item.id}`) })),
      },
    ],
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "ko-KR",
    url: absoluteUrl("/faq"),
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.q.kr,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a.kr,
      },
    })),
  };
}

export const HOME_TITLE = `${SITE_NAME} ${SITE_NAME_KR} | 이끼 테라리움·비바리움 구조물`;
export const HOME_DESCRIPTION = SITE_DESCRIPTION;
export const ABOUT_TITLE = `About 소개 | ${SITE_NAME} ${SITE_NAME_KR}`;
export const ABOUT_DESCRIPTION = `${ABOUT.kr[0][0]} ${ABOUT.kr[0][1]} ${ABOUT.en[0][0]} ${ABOUT.en[0][1]}`;
export const NEW_TITLE = `${SITE_NAME} ${SITE_NAME_KR} | 오브제 | 이끼 테라리움·비바리움`;
export const NEW_DESCRIPTION = "TAEGYE 태계 이끼 테라리움·비바리움 오브제";
export const CONTACT_TITLE = `Contact 문의 | ${SITE_NAME} ${SITE_NAME_KR}`;
export const CONTACT_DESCRIPTION = `TAEGYE 태계 문의 ${CONTACT_EMAIL}. Contact TAEGYE about moss terrarium and vivarium structures.`;
export const FAQ_TITLE = `FAQ 자주 묻는 질문 | ${SITE_NAME} ${SITE_NAME_KR}`;
export const FAQ_DESCRIPTION = `TAEGYE 태계 자주 묻는 질문. ${FAQ_ITEMS.map((item) => item.q.kr).join(" ")}`;
export const NOT_FOUND_TITLE = `페이지를 찾을 수 없습니다 | ${SITE_NAME} ${SITE_NAME_KR}`;
export const NOT_FOUND_DESCRIPTION =
  "요청하신 TAEGYE 태계 페이지를 찾을 수 없습니다. The page you requested was not found.";
