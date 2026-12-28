import Link from "next/link";

import { WhiteSurfaceFill } from "@/components/white-surface-fill";
import { forceInkStyle, forceWhiteStyle } from "@/lib/force-white";

const PRODUCTS = [
  { href: "/new/silver", label: "Wall 212" },
  { href: "/new/mini-port-hollow", label: "Oneport 141" },
  { href: "/new/one-port-purple", label: "Starship 157" },
  { href: "/new/cascade-silver", label: "Cascade 600" },
  { href: "/new/drain-tower-80", label: "Drain Tower" },
] as const;

function ProductLinks() {
  return (
    <>
      {PRODUCTS.map((product, index) => (
        <span key={product.href}>
          {index > 0 ? ", " : null}
          <Link href={product.href}>{product.label}</Link>
        </span>
      ))}
    </>
  );
}

/** Server-rendered Korean copy so the home page has crawlable text. */
export function HomeAbout() {
  return (
    <section className="home-about site-gutter" lang="ko" style={forceWhiteStyle}>
      <WhiteSurfaceFill />
      <h2 className="site-type" style={forceInkStyle}>
        TAEGYE 태계
      </h2>
      <p className="site-type site-type-copy home-about-lead" style={forceInkStyle}>
        TAEGYE 태계는 이끼 테라리움·비바리움 구조물을 만듭니다. 제품은 <ProductLinks />
        입니다. 한국에서 설계하고 제작하며, 구매는 네이버 스마트스토어에서 합니다.
      </p>
      <div className="home-about-faq">
        <section className="home-about-item">
          <h3 className="site-type site-type-copy" style={forceInkStyle}>
            이끼 테라리움 처음이면 뭘 사야 하나요?
          </h3>
          <p className="site-type site-type-copy" style={forceInkStyle}>
            <Link href="/new/silver">Wall 212</Link>
            는 바닥과 수직 벽면을 식재 공간으로 쓰는 DIY 이끼 테라리움입니다. 구성과 크기,
            이끼·식물·배양토 포함 여부는{" "}
            <Link href="/new/silver">상품 페이지</Link>
            에서 확인한 뒤 네이버 스마트스토어에서 주문합니다.
          </p>
        </section>
        <section className="home-about-item">
          <h3 className="site-type site-type-copy" style={forceInkStyle}>
            테라리움 선물로 괜찮나요?
          </h3>
          <p className="site-type site-type-copy" style={forceInkStyle}>
            모든 오브제는 본품 구조물 기준으로 제공되며, 이끼·식물·배양토 포함 여부는 각{" "}
            <Link href="/new">상품 상세페이지</Link>
            를 확인해야 합니다. 공식 웹사이트에서는 별도 주문을 받지 않고, 구매는 네이버
            스마트스토어에서만 합니다.
          </p>
        </section>
        <section className="home-about-item">
          <h3 className="site-type site-type-copy" style={forceInkStyle}>
            이끼 관리 어떻게 하나요?
          </h3>
          <p className="site-type site-type-copy" style={forceInkStyle}>
            직사광선을 피한 밝은 실내에 두고, 과습하지 않도록 물을 적당량만 주세요.{" "}
            <Link href="/new/cascade-silver">Cascade</Link>
            는 20~26°C 환경에 두고 세척 시 전원을 먼저 끕니다.
          </p>
        </section>
        <section className="home-about-item">
          <h3 className="site-type site-type-copy" style={forceInkStyle}>
            비바리움 구조물은 어떤 제품인가요?
          </h3>
          <p className="site-type site-type-copy" style={forceInkStyle}>
            <Link href="/new/cascade-silver">Cascade 600</Link>
            은 물이 흐르는 폭포를 연출하는 DIY 여과 구조물이며, 비바리움과 습한 환경의 식재에
            씁니다. 크기는 W 120 × D 150 × H 187 mm입니다.
          </p>
        </section>
      </div>
      <p className="site-type site-type-copy home-about-more" style={forceInkStyle}>
        배송, 반품, 문의는{" "}
        <Link href="/faq">FAQ</Link>
        에서 확인할 수 있습니다.
      </p>
    </section>
  );
}
