import Link from "next/link";

import { PdpBuyBar } from "@/components/pdp-buy-bar";
import { PdpDetailVideo } from "@/components/pdp-detail-video";
import { PdpColumnBalance } from "@/components/pdp-column-balance";
import { PdpGallery } from "@/components/pdp-gallery";
import { PdpAccordion } from "@/components/pdp-spec-section";
import { PdpRelated } from "@/components/pdp-related";
import { PdpReveal } from "@/components/pdp-reveal";
import { PdpSpecTable } from "@/components/pdp-spec-sheet";
import { PdpSwatches } from "@/components/pdp-swatches";
import { ProductPhoto } from "@/components/product-photo";
import { WhiteSurfaceFill } from "@/components/white-surface-fill";
import { forceInkStyle, forceWhiteClipStyle, forceWhiteStyle } from "@/lib/force-white";
import {
  PDP_INFO_SECTIONS,
  productStoreUrl,
  productColorName,
  productFamilyLabel,
  productFeatures,
  productCareSection,
  productNote,
  productSpecSectionBody,
  productsInFamily,
  type NewProduct,
} from "@/lib/site";

type ProductDetailProps = {
  product: NewProduct;
};

const DELIVERY_LINES = [
  "판매자 지정 택배사 : 우체국택배",
  "반품배송비 : 편도 4,000원 (최초 배송비 무료인 경우 8,000원 부과)",
  "교환배송비 : 8,000원",
  "보내실 곳 : 서울특별시 강서구 화곡로42나길 6-3 (전원파스텔) 403호 (우 : 07678)",
] as const;

const STARSHIP_DETAIL: Record<string, { src: string; alt: string }> = {
  "one-port-black": { src: "/products/starship157-detail-black.png", alt: "Starship 157 Black 상세 이미지" },
  "one-port-purple": { src: "/products/starship157-detail-purple.png", alt: "Starship 157 Purple 상세 이미지" },
  "one-port-white": { src: "/products/starship157-detail-white.png", alt: "Starship 157 White 상세 이미지" },
};

/** Color-matched Oneport 141 detail sheets. */
const ONEPORT_DETAIL: Record<string, { src: string; alt: string }> = {
  "mini-port-hollow": { src: "/products/oneport141-detail-hallow.png", alt: "Oneport 141 HOLLOW 상세 이미지" },
  "mini-port-purple": { src: "/products/oneport141-detail-odd.png", alt: "Oneport 141 ODD 상세 이미지" },
  "mini-port-black": { src: "/products/oneport141-detail-void.png", alt: "Oneport 141 VOID 상세 이미지" },
  "mini-port-white": { src: "/products/oneport141-detail-mist.png", alt: "Oneport 141 MIST 상세 이미지" },
};

/** Color-matched Wall 212 detail sheets. Hero body color verified against each file. */
const WALL212_DETAIL: Record<string, { src: string; alt: string }> = {
  black: { src: "/products/wall212-detail-black.png", alt: "Wall 212 Black 상세 이미지" },
  green: { src: "/products/wall212-detail-green.png", alt: "Wall 212 Green 상세 이미지" },
  white: { src: "/products/wall212-detail-white.png", alt: "Wall 212 White 상세 이미지" },
  silver: { src: "/products/wall212-detail-silver.png", alt: "Wall 212 Silver 상세 이미지" },
  purple: { src: "/products/wall212-detail-purple.png", alt: "Wall 212 Purple 상세 이미지" },
};

function ProductHero({
  src,
  mobileSrc,
  alt,
  priority = false,
  className,
}: {
  src: string;
  mobileSrc?: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={className ? `pdp-hero ${className}` : "pdp-hero"} style={forceWhiteStyle}>
      <WhiteSurfaceFill />
      <div className="pdp-stage relative aspect-square overflow-hidden" data-pdp-photo="true">
        <WhiteSurfaceFill />
        <ProductPhoto
          src={src}
          mobileSrc={mobileSrc}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 767px) 100vw, 46vw"
        />
      </div>
    </div>
  );
}

function ProductCare({ product }: { product: NewProduct }) {
  const section = productCareSection(product);
  if (!section) return null;
  return (
    <section className="pdp-measure" aria-label="실측/관리" data-pdp-measure="true">
      <h2 className="pdp-features-title" style={forceInkStyle}>
        실측/관리
      </h2>
      {section.measured ? (
        <p className="pdp-measure-line" lang="ko" style={forceInkStyle}>
          <span className="pdp-measure-label">실측</span>
          <span>{section.measured}</span>
        </p>
      ) : null}
      {section.care.length > 0 ? (
        <div className="pdp-measure-line" lang="ko" style={forceInkStyle}>
          <span className="pdp-measure-label">관리</span>
          <div>
            {section.care.map((text) => (
              <p key={text} className="pdp-measure-copy">
                {text}
              </p>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}

export function ProductDetail({ product }: ProductDetailProps) {
  const note = productNote(product);
  const planting = productSpecSectionBody(product, "planting");
  const notes = productSpecSectionBody(product, "temperature");
  const family = productsInFamily(product);
  const showSwatches =
    product.category === "wall-kit" ||
    product.category === "mini-port" ||
    product.category === "one-port" ||
    product.category === "cascade";
  const mossSrc = product.mossSrc;
  const emptyHero = (
    <ProductHero
      src={product.emptySrc}
      mobileSrc={product.emptySrcMobile}
      alt={product.emptyAlt}
      priority
      className="pdp-hero-empty"
    />
  );
  const mossHero = mossSrc ? (
    <ProductHero
      src={mossSrc}
      mobileSrc={product.mossSrcMobile}
      alt={product.mossAlt ?? product.emptyAlt}
      className="pdp-hero-moss"
    />
  ) : null;

  return (
    <article className="site-page pdp pdp-atelier site-gutter" style={forceWhiteStyle}>
      <WhiteSurfaceFill />
      <div className="pdp-stage-row">
      <div className="pdp-media">
        <PdpGallery
          slides={[<PdpReveal key="photo">{emptyHero}</PdpReveal>, ...(mossHero ? [mossHero] : [])]}
        />
      </div>

      <div className="pdp-buy" data-pdp-buy="true">
        <p className="pdp-crumb">
          <Link href="/new">Product</Link>
          <span aria-hidden="true"> / </span>
          <span>{productFamilyLabel(product)}</span>
        </p>
        <div className="pdp-title-row">
          <div className="pdp-title-copy">
            <h1 className="site-type pdp-name" style={forceInkStyle}>
              {productFamilyLabel(product)}
            </h1>
            {product.name.includes(", ") ? (
              <p className="pdp-title-color" style={forceInkStyle}>
                {productColorName(product)}
              </p>
            ) : null}
          </div>
          {product.price ? (
            <p className="site-type pdp-price product-price" style={forceInkStyle}>
              {product.price}
            </p>
          ) : null}
        </div>
        {showSwatches ? (
          <div className="pdp-color">
            <PdpSwatches product={product} family={family} />
          </div>
        ) : null}
        <a
          href={productStoreUrl(product)}
          target="_blank"
          rel="noopener noreferrer"
          className="pdp-store no-underline hover:no-underline"
          data-pdp-store="true"
        >
          <span className="pdp-store-face" aria-hidden="true" />
          <span className="pdp-store-label" style={forceWhiteClipStyle}>
            Store
          </span>
          <span className="pdp-store-arrow" aria-hidden="true" />
        </a>
        <section className="pdp-features" aria-label="Features">
          <h2 className="pdp-features-title" style={forceInkStyle}>
            Features
          </h2>
          <ol className="pdp-features-list">
            {productFeatures(product).map((feature) => (
              <li key={feature.n} className="pdp-features-line" lang="ko" style={forceInkStyle}>
                <span className="pdp-features-num">{feature.n}</span>
                <span>{feature.text}</span>
              </li>
            ))}
          </ol>
        </section>
        <ProductCare product={product} />
        <div className="pdp-acc-list">
          {PDP_INFO_SECTIONS.map((section) => (
            <PdpAccordion key={section.key} sectionKey={section.key} label={section.label}>
              {section.key === "description" ? (
                <>
                  <p lang="ko" className="pdp-note pdp-spec-line" style={forceInkStyle}>
                    {note}
                  </p>
                  {planting ? (
                    <>
                      <p className="pdp-spec-subhead" style={forceInkStyle}>
                        Planting Guide
                      </p>
                      <p lang="ko" className="pdp-spec-line" style={forceInkStyle}>
                        {planting}
                      </p>
                    </>
                  ) : null}
                </>
              ) : null}
              {section.key === "details" ? (
                <>
                  <PdpSpecTable product={product} />
                  {notes ? (
                    <>
                      <p className="pdp-spec-subhead" style={forceInkStyle}>
                        Notes
                      </p>
                      <p lang="ko" className="pdp-spec-line" style={forceInkStyle}>
                        {notes}
                      </p>
                    </>
                  ) : null}
                </>
              ) : null}
              {section.key === "delivery" ? (
                <div className="pdp-delivery-lines">
                  {DELIVERY_LINES.map((line) => (
                    <p key={line} lang="ko" className="pdp-note pdp-spec-line" style={forceInkStyle}>
                      {line}
                    </p>
                  ))}
                </div>
              ) : null}
            </PdpAccordion>
          ))}
        </div>
      </div>
      </div>

      {product.category === "drain-tower" ? (
        <div className="pdp-hero pdp-hero-guide" style={forceWhiteStyle}>
          <WhiteSurfaceFill />
          <div className="pdp-guide-stage" data-pdp-photo="true">
            {/* eslint-disable-next-line @next/next/no-img-element -- assembly guide must stay the committed raster */}
            <img
              src="/products/drain-tower-guide.png"
              alt="TAEGYE Drain Tower assembly guide"
              width={950}
              height={1656}
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          </div>
        </div>
      ) : null}
      {product.category === "wall-kit" && WALL212_DETAIL[product.id] ? (
        <section className="pdp-detail-sheet">
          <div className="pdp-detail-frame">
            {/* eslint-disable-next-line @next/next/no-img-element -- long color detail sheet stays the committed raster */}
            <img
              src={WALL212_DETAIL[product.id].src}
              alt={WALL212_DETAIL[product.id].alt}
              width={1696}
              height={22934}
              loading="lazy"
              decoding="async"
            />
            <PdpDetailVideo />
          </div>
        </section>
      ) : null}
      {STARSHIP_DETAIL[product.id] ? (
        <section className="pdp-detail-sheet">
          {/* eslint-disable-next-line @next/next/no-img-element -- long color detail sheet stays the committed raster */}
          <img
            src={STARSHIP_DETAIL[product.id].src}
            alt={STARSHIP_DETAIL[product.id].alt}
            width={1696}
            height={17824}
            loading="lazy"
            decoding="async"
          />
        </section>
      ) : null}
      {ONEPORT_DETAIL[product.id] ? (
        <section className="pdp-detail-sheet">
          {/* eslint-disable-next-line @next/next/no-img-element -- long color detail sheet stays the committed raster */}
          <img
            src={ONEPORT_DETAIL[product.id].src}
            alt={ONEPORT_DETAIL[product.id].alt}
            width={1696}
            height={24426}
            loading="lazy"
            decoding="async"
          />
        </section>
      ) : null}
      <PdpColumnBalance />
      <PdpRelated product={product} />
      <PdpBuyBar product={product} family={family} showSwatches={showSwatches} />
    </article>
  );
}
