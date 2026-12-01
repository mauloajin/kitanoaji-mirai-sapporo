const menuGroups: [string, [string, string][]][] = [["お刺身｜Sashimi", [["本日のお刺身5点盛り", "2,190円"], ["活帆立", "880円"], ["自家製しめ鯖", "660円"], ["本鮪", "880円"], ["活北寄", "880円"], ["真つぶ", "時価"]]], ["炙り焼き｜Grilled dishes", [["羅臼ほっけ", "1,280円"], ["活帆立貝焼き", "880円"], ["カスベ一夜干し", "880円"], ["道産ししゃも", "680円"], ["いか一夜干し", "880円"]]], ["串焼き｜Skewers", [["手づくりつくね", "260円"], ["豚串【北海道産ポーク】", "280円"], ["鶏串【北海道産】", "260円"], ["手羽先", "260円"]]], ["珍味｜Small bites", [["塩辛", "400円"], ["鰊切り込み", "400円"], ["いか沖漬け", "550円"], ["葉わさび", "630円"], ["ほや塩辛", "630円"]]], ["一品料理｜À la carte", [["ラーメンサラダ", "830円"], ["蒸し鶏のシーザーサラダ", "830円"], ["和牛ローストビーフ", "830円"], ["帆立とポテトのチーズ焼き", "880円"], ["枝豆", "430円"], ["だし巻き玉子", "430円"], ["納豆オムレツ", "630円"], ["冷奴", "450円"], ["揚げ納豆", "500円"], ["漬物盛り合わせ", "500円"], ["チョリソー", "580円"], ["道産豚肉の生姜焼き", "830円"], ["野菜サラダ", "730円"], ["豆腐サラダ", "730円"], ["長いも酢", "550円"], ["和牛もつ煮込み", "650円"], ["和牛もつ鍋（2人前から注文）", "980円"]]], ["揚げ物｜Fried dishes", [["和風とんかつ", "950円"], ["ポテトフライ", "450円"], ["さつま揚げ", "450円"], ["ざんぎ", "680円"], ["串かつ", "750円"], ["かつとじ", "850円"]]], ["お寿司｜Sushi", [["本日の握り寿司（7貫）", "1,730円"], ["本日の握り寿司（5貫）", "1,200円"], ["海鮮巻き", "1,950円"], ["北の味握り寿司（10貫）", "2,600円"], ["鮪（3貫）", "880円"], ["自家製しめ鯖（3貫）", "660円"], ["海鮮丼", "2,200円"]]], ["お食事｜Rice & noodles", [["おにぎり（鮭・梅・鰹）", "各330円"], ["おにぎり（明太子）", "380円"], ["ライス", "300円"], ["味噌汁", "300円"], ["もりそば", "650円"]]]];

const siteUrl = "https://kitanoaji-mirai-sapporo.vercel.app";

const store = {
  name: "北の味 海来",
  displayName: "北の味 海来",
  reading: "ミライ",
  englishName: "Kita no Aji Mirai",
  type: "和食・海鮮・居酒屋・郷土料理",
  area: "札幌駅・さっぽろ駅",
  address: "〒060-0004 北海道札幌市中央区北４条西６丁目 エターナルパンセビル 2階",
  phone: "011-218-2227",
  hours: "月～金 16:30～23:00（料理L.O. 22:00／ドリンクL.O. 22:30）",
  closing: "土曜・日曜・祝日（※土曜は不定休のため、来店前に店舗へお問い合わせください）",
  access: "札幌市営地下鉄さっぽろ駅6番出口より徒歩約5分。JR札幌駅から徒歩5分。",
  mapsUrl: "https://maps.app.goo.gl/23x8PSM8FvQCw6hU8",
  officialUrl: "https://www.hotpepper.jp/strJ003624062/",
  reservationUrl: "https://www.hotpepper.jp/strJ003624062/",
  menuUrl: "https://www.hotpepper.jp/strJ003624062/course/",
  instagramUrl: "https://www.instagram.com/kitanoajimirai/",
  facebookUrl: "https://www.facebook.com/kitanoajimirai/?locale=ja_JP",
  tabelogUrl: "https://tabelog.com/hokkaido/A0101/A010102/1041479/",
};

const menuHighlights = [
  {
    number: "01",
    en: "SASHIMI",
    title: "旬の刺身",
    text: "その日の仕入れに合わせた刺身を、盛り合わせや一品で。自家製しめ鯖や活帆立など、魚介の味わいを楽しめます。",
    note: "自家製しめ鯖 660円／お刺身5点盛り 2,190円",
  },
  {
    number: "02",
    en: "SUSHI & RICE",
    title: "握りと海鮮丼",
    text: "刺身を楽しんだあとは、握り寿司や海鮮丼を。季節の魚介を、食事の締めくくりにも。",
    note: "本日の握り寿司 5貫 1,200円・7貫 1,730円／海鮮丼 2,200円",
  },
  {
    number: "03",
    en: "HOKKAIDO SAKE",
    title: "魚介に寄り添う一杯",
    text: "ビール、焼酎、ハイボールなどに加え、北海道の日本酒を用意。刺身や季節の料理とともに楽しめます。",
    note: "北の勝・国稀・上川大雪など、北海道の地酒も",
  },
];

const courses = [
  {
    label: "MIRAI COURSE",
    title: "海来コース",
    price: "4,400円",
    detail: "120分飲み放題付き・全7品。厳選した刺身を含む、魚料理を中心にしたコースです。",
  },
  {
    label: "KITA NO AJI COURSE",
    title: "北の味コース",
    price: "5,000円",
    detail: "120分飲み放題付き・全8品。季節の料理とお刺身5点盛りを含む構成です。",
  },
  {
    label: "HOKKAIDO SELECTION",
    title: "北の味満喫コース",
    price: "6,000円",
    detail: "120分飲み放題付き・全9品。鮮魚の刺盛、肉料理、魚料理を組み合わせたコースです。",
  },
];

courses.push({ label: "JAPANESE DINING COURSE", title: "上質和食コース", price: "7,000円", detail: "飲み放題付き・全9品。前菜、刺身、肉・魚料理、寿司など。3名様より、来店2日前22時までの予約。" });

const notices = [
  {
    index: "01",
    title: "営業時間",
    text: "月曜から金曜は16:30～23:00。料理ラストオーダーは22:00、ドリンクは22:30です。",
  },
  {
    index: "02",
    title: "年齢・喫煙条件",
    text: "喫煙可能店のため、同伴者を含め20歳未満の方は入店できません。テーブル席とカウンター席では加熱式たばこのみ喫煙できます。",
  },
  {
    index: "03",
    title: "席・設備",
    text: "総席数55席。座敷の個室とカウンター席があり、無料Wi-Fiを利用できます。店舗専用駐車場はありません。",
  },
  {
    index: "04",
    title: "お支払い",
    text: "主要クレジットカード、交通系などの電子マネー、PayPay・楽天ペイ・d払い・au PAYなどのQRコード決済に対応しています。",
  },
];

const faqs = [
  {
    q: "北の味 海来はどこにありますか？",
    a: `${store.address}にあります。札幌市営地下鉄さっぽろ駅6番出口、またはJR札幌駅から徒歩約5分です。`,
  },
  {
    q: "営業時間と定休日は？",
    a: `${store.hours}です。定休日は土曜・日曜・祝日ですが、土曜は不定休の案内もあるため、来店前に店舗へお問い合わせください。`,
  },
  {
    q: "予約はできますか？",
    a: `予約できます。Hot Pepperのオンライン予約、または電話（${store.phone}）をご利用ください。コースごとに予約締切が異なります。`,
  },
  {
    q: "どのような料理を楽しめますか？",
    a: "刺身、握り寿司、焼き物などの和食・郷土料理と、北海道の地酒を楽しめます。内容や価格は仕入れなどにより変わるため、予約ページで最新情報をご確認ください。",
  },
  {
    q: "飲み放題付きコースはありますか？",
    a: "あります。4,400円、5,000円、6,000円、7,000円などの飲み放題付きコースをご用意しています。提供状況と予約条件は予約画面をご確認ください。",
  },
  {
    q: "個室やカウンター席はありますか？",
    a: "個室、座敷、カウンター席があります。総席数は55席、宴会の最大収容人数は32名です。",
  },
  {
    q: "20歳未満でも入店できますか？",
    a: "喫煙可能店のため、同伴者を含め20歳未満の方は入店できません。",
  },
  {
    q: "店内で喫煙できますか？",
    a: "全席喫煙可と案内されています。テーブル席とカウンター席で喫煙できるのは加熱式たばこのみです。",
  },
  {
    q: "駐車場はありますか？",
    a: "店舗専用駐車場はありません。車で来店する場合は周辺のコインパーキングをご利用ください。",
  },
  {
    q: "Where is Kita no Aji Mirai located?",
    a: "It is on the second floor of the Eternal Panse Building, Kita 4 Nishi 6, Chuo Ward, Sapporo. It is about a five-minute walk from Sapporo Station or Exit 6 of Sapporo Municipal Subway Station.",
  },
  {
    q: "How can I reserve Kita no Aji Mirai?",
    a: `Use the Hot Pepper online reservation page or call ${store.phone}. Course availability and booking deadlines vary.`,
  },
];

const areasJa = [
  "北の味 海来", "北の味 海来 ミライ", "海来 札幌", "海来 札幌駅", "札幌駅", "JR札幌駅",
  "さっぽろ駅", "さっぽろ駅6番出口", "札幌市", "札幌市中央区", "北4条西6丁目",
  "エターナルパンセビル", "北海道", "札幌駅南口", "札幌駅前", "道庁赤れんが庁舎周辺",
];
const intentsJa = [
  "和食", "海鮮", "居酒屋", "海鮮居酒屋", "郷土料理", "刺身", "刺身盛り", "しめ鯖", "握り寿司",
  "海鮮丼", "焼き物", "魚料理", "季節料理", "北海道料理", "地酒", "日本酒", "焼酎", "飲み放題",
  "飲み放題コース", "宴会", "会食", "ディナー", "夕食", "予約", "ネット予約", "電話予約", "営業時間",
  "定休日", "住所", "電話番号", "アクセス", "Googleマップ", "メニュー", "コース", "個室", "座敷",
  "カウンター席", "喫煙可", "20歳以上", "駐車場なし", "クレジットカード", "電子マネー", "QRコード決済",
  "写真付きメニュー", "駅から徒歩5分", "平日営業", "札幌グルメ", "北海道の日本酒",
];
const relatedJa = areasJa.flatMap((area) => intentsJa.slice(0, 15).map((intent) => `${area} ${intent}`));

const areasEn = [
  "Kita no Aji Mirai", "Kita no Aji Mirai Sapporo", "Mirai Sapporo", "Sapporo Station",
  "near Sapporo Station", "JR Sapporo Station", "Sapporo subway station", "Sapporo Chuo Ward",
  "Kita 4 Nishi 6", "Eternal Panse Building", "Sapporo Hokkaido", "central Sapporo",
];
const intentsEn = [
  "Japanese restaurant", "seafood restaurant", "seafood izakaya", "Japanese izakaya", "Hokkaido cuisine",
  "sashimi", "sushi", "seafood bowl", "grilled fish", "seasonal seafood", "Hokkaido sake", "Japanese sake",
  "all you can drink", "dinner", "restaurant reservation", "online reservation", "phone reservation", "opening hours",
  "closed weekends", "directions", "restaurant map", "restaurant phone", "private room", "counter seating",
  "tatami seating", "smoking restaurant", "adults only", "credit cards", "electronic payment", 
  "photo menu", "five minute walk", "weekday dinner", "group dining", "course menu", "local dining",
];
const relatedEn = areasEn.flatMap((area) => intentsEn.slice(0, 20).map((intent) => `${area} ${intent}`));

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${siteUrl}/#restaurant`,
  name: store.name,
  alternateName: [store.displayName, `北の味 海来（${store.reading}）`, store.englishName],
  url: siteUrl,
  image: `${siteUrl}/images/sashimi.webp`,
  description:
    "札幌駅・さっぽろ駅から徒歩約5分。旬の海鮮、刺身、握り寿司、北海道の地酒を提供する和食海鮮居酒屋。",
  telephone: "+81-11-218-2227",
  address: {
    "@type": "PostalAddress",
    postalCode: "060-0004",
    streetAddress: "北４条西６丁目 エターナルパンセビル 2階",
    addressLocality: "札幌市中央区",
    addressRegion: "北海道",
    addressCountry: "JP",
  },
  servesCuisine: ["和食", "海鮮", "居酒屋", "郷土料理", "Japanese", "Seafood", "Izakaya"],
  priceRange: "¥4,001–¥5,000",
  hasMap: store.mapsUrl,
  menu: store.menuUrl,
  acceptsReservations: store.reservationUrl,
  smokingAllowed: true,
  sameAs: [
    store.officialUrl,
    store.reservationUrl,
    store.instagramUrl,
    store.facebookUrl,
    store.tabelogUrl,
    store.mapsUrl,
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "16:30",
      closes: "23:00",
    },
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

function Arrow() {
  return null;
}

function SectionTitle({
  index,
  en,
  children,
  light = false,
}: {
  index: string;
  en: string;
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div className={`section-title${light ? " light" : ""}`}>
      <span className="section-index">{index}</span>
      <p className="eyebrow">{en}</p>
      <h2>{children}</h2>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">本文へ移動</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <header className="site-header">
        <a className="brand" href="#top" aria-label={`${store.name} トップ`}>
          <span className="brand-jp">北の味 海来</span>
          <span className="brand-en">KITA NO AJI MIRAI · SAPPORO</span>
        </a>
        <nav aria-label="メインナビゲーション">
          <a href="#cuisine">料理</a>
          <a href="#course">コース</a>
          <a href="#info">店舗情報</a>
          <a href="#access">アクセス</a>
          <a className="nav-reserve" href={store.reservationUrl} target="_blank" rel="noreferrer">
            ご予約 <Arrow />
          </a>
        </nav>
      </header>

      <main id="main"><div id="top"/>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-image"><img src="/images/sashimi.webp" width="1400" height="933" alt="札幌 北の味 海来の刺身盛り合わせ" fetchPriority="high" /></div>
          <div className="hero-shade" />
          <div className="hero-copy">
            <p className="hero-kicker">札幌駅・さっぽろ駅　和食／海鮮／居酒屋／郷土料理</p>
            <h1 id="hero-title" aria-label={store.name}>
              <span>北の味</span>
              <span>海来</span>
              <small>KITA NO AJI MIRAI</small>
            </h1>
            <p className="hero-line">北の海の旬と、<br />北海道の地酒を一席に。</p>
            <p className="hero-lead">
              札幌駅から徒歩約5分。旬の刺身、握り寿司、焼き物を、<br />北海道の日本酒とともに楽しむ和食海鮮居酒屋です。
            </p>
            <div className="hero-actions">
              <a className="button button-gold" href={store.reservationUrl} target="_blank" rel="noreferrer">
                オンライン予約 <Arrow />
              </a>
              <a className="button button-line" href={`tel:${store.phone.replaceAll("-", "")}`}>
                電話 {store.phone}
              </a>
            </div>
            <div className="hero-facts" aria-label="店舗概要">
              <span>月～金 16:30—23:00</span>
              <span>札幌駅 徒歩約5分</span>
              <span>20歳未満入店不可</span>
            </div>
          </div>
          <a className="scroll-cue" href="#story">SCROLL <span>↓</span></a>
        </section>

        <section className="story section-paper" id="story">
          <SectionTitle index="01" en="SAPPORO SEAFOOD IZAKAYA">
            札幌駅そばで、<br />旬の魚介を囲む。
          </SectionTitle>
          <div className="story-grid">
            <div className="lead-copy">
              <p>
                北の味 海来は、札幌市中央区北4条西6丁目にある和食海鮮居酒屋です。札幌駅と地下鉄さっぽろ駅から徒歩約5分。平日の夕方から、刺身、寿司、焼き物などの海鮮料理を提供しています。
              </p>
              <p>
                料理はその日の仕入れや季節に合わせて変わります。北海道の地酒を含むドリンク、飲み放題付きコース、席のみの予約があり、オンラインまたは電話で来店前に予約できます。
              </p>
            </div>
            <figure className="story-photo"><img src="/images/seasonal.webp" width="1000" height="1333" loading="lazy" alt="北の味 海来の刺身・寿司・焼き魚などの料理"/><figcaption>旬の魚介を、さまざまな一皿で。</figcaption></figure>
          </div>
          <div className="virtue-grid">
            <article><span>一</span><h3>海鮮</h3><p>刺身、握り寿司、海鮮丼など、その日の魚介を味わう品々。</p></article>
            <article><span>二</span><h3>地酒</h3><p>北海道の日本酒をはじめ、魚料理に合わせる酒を幅広く用意。</p></article>
            <article><span>三</span><h3>駅近</h3><p>札幌駅・地下鉄さっぽろ駅から徒歩約5分の北4条西6丁目。</p></article>
          </div>
        </section>

        <section className="image-interlude"><img src="/images/counter.webp" width="1400" height="933" loading="lazy" alt="北の味 海来の木のカウンター席"/><div><p>SEAFOOD, SAKE & SAPPORO</p><strong>旬に出会う、<br/>札幌の一席。</strong></div></section>

        <section className="cuisine section-ink" id="cuisine">
          <SectionTitle index="02" en="CUISINE" light>
            刺身から寿司へ。<br />北の味を、一品ずつ。
          </SectionTitle>
          <p className="cuisine-intro">
            仕入れに合わせた旬の魚介を、刺身、焼き物、寿司などで。掲載価格は確認時点の税込価格です。最新の内容と提供状況は、予約ページまたは店舗へご確認ください。
          </p>
          <div className="editorial-grid">
            {menuHighlights.map((item, index) => (
              <article className={`feature${index === 0 ? " feature-large" : ""}`} key={item.title}>
                <img src={index === 0 ? "/images/sashimi.webp" : index === 1 ? "/images/sushi.webp" : "/images/shellfish.webp"} width="1000" height="667" loading="lazy" alt={index === 0 ? "北の味 海来の刺身盛り合わせ" : index === 1 ? "北の味 海来の握り寿司" : "北の味 海来の貝の刺身"} />
                <div className="feature-copy">
                  <span>{item.number} · {item.en}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <small>{item.note}</small>
                </div>
              </article>
            ))}
          </div>
          <details className="full-menu"><summary>お品書きと価格を見る <span>À LA CARTE</span></summary><p>価格は税込です。お通し代450円（税込）を別途いただきます。</p><div className="menu-columns">{menuGroups.map(([title, items]) => <div className="menu-group" key={title}><h3>{title}</h3><dl>{items.map(([name, price]) => <div key={name}><dt>{name}</dt><dd>{price}</dd></div>)}</dl></div>)}</div><a className="text-link" href="https://www.hotpepper.jp/strJ003624062/food/" target="_blank" rel="noreferrer">季節のメニューを確認</a></details>
          <p className="season-note">※ メニューと価格は仕入れや時期により変更される場合があります。予約ページで最新情報をご確認ください。</p>
        </section>

        <section className="course section-sand" id="course">
          <SectionTitle index="03" en="COURSE & RESERVATION">
            飲み放題と海鮮を、<br />人数に合わせて。
          </SectionTitle>
          <div className="course-lead">
            <p>刺身と季節料理を組み合わせた、飲み放題付きのコースをご用意しています。</p>
            <p>コースごとに利用人数と予約締切が異なります。空席、料理内容、キャンセル条件は予約時にご確認ください。</p>
          </div>
          <div className="course-cards">
            {courses.map((course) => (
              <article key={course.title}>
                <span>{course.label}</span>
                <h3>{course.title}</h3>
                <p>{course.detail}</p>
                <strong>{course.price}<small>税込／お一人様</small></strong>
              </article>
            ))}
          </div>
          <div className="course-details">
            <div><span>予約方法</span><strong>オンライン／電話</strong></div>
            <div><span>総席数</span><strong>55席</strong></div>
            <div><span>最大宴会人数</span><strong>32名</strong></div>
            <div><span>席</span><strong>個室・座敷・カウンター</strong></div>
          </div>
          <div className="center-actions">
            <a className="button button-dark" href={store.reservationUrl} target="_blank" rel="noreferrer">空席確認・予約 <Arrow /></a>
            <a className="text-link" href={store.menuUrl} target="_blank" rel="noreferrer">全コースを確認 <Arrow /></a>
          </div>
        </section>

        <section className="section-ink" id="space"><SectionTitle index="04" en="SPACE" light>一杯から、集いの席まで。</SectionTitle><div className="space-grid"><article><img src="/images/counter.webp" width="1200" height="800" loading="lazy" alt="北の味 海来 カウンター席"/><div><p className="eyebrow">COUNTER</p><h3>カウンターの一席</h3><p>料理とお酒を、自分のペースで。木の温もりが広がるカウンター席をご用意しています。</p></div></article><article><img src="/images/room.webp" width="1000" height="667" loading="lazy" alt="北の味 海来 座敷の個室"/><div><p className="eyebrow">PRIVATE ROOM</p><h3>座敷の個室</h3><p>総席数55席、宴会は最大32名様。席の希望と人数はご予約時にご相談ください。</p></div></article></div></section>

        <section className="reservation section-paper" id="reservation">
          <SectionTitle index="04" en="BEFORE YOUR VISIT">ご来店の前に。</SectionTitle>
          <div className="reservation-grid">
            <aside className="reserve-panel">
              <p className="eyebrow">RESERVATION</p>
              <h3>席もコースも、<br />オンラインで。</h3>
              <p>当日の受付時間やコースの締切はプランによって異なります。予約画面で日時と人数を選び、最新の空席をご確認ください。</p>
              <a className="button" href={store.reservationUrl} target="_blank" rel="noreferrer">予約ページを開く <Arrow /></a>
              <a className="phone-link" href={`tel:${store.phone.replaceAll("-", "")}`}>{store.phone}</a>
              <p className="adult-notice">20歳未満の方は、同伴者を含め入店できません。</p>
            </aside>
            <div className="notice-list">
              {notices.map((notice) => (
                <article key={notice.index}>
                  <span>{notice.index}</span>
                  <h3>{notice.title}</h3>
                  <p>{notice.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="information section-sand" id="info">
          <SectionTitle index="05" en="RESTAURANT INFORMATION">店舗情報。</SectionTitle>
          <div className="info-grid">
            <dl className="info-list">
              <div><dt>正式店名</dt><dd>{store.name}</dd></div>
              <div><dt>読み方</dt><dd>北の味 海来（ミライ）</dd></div>
              <div><dt>英語名</dt><dd>{store.englishName}</dd></div>
              <div><dt>業態</dt><dd>{store.type}</dd></div>
              <div><dt>住所</dt><dd>{store.address}</dd></div>
              <div><dt>電話番号</dt><dd><a href={`tel:${store.phone.replaceAll("-", "")}`}>{store.phone}</a></dd></div>
              <div><dt>営業時間</dt><dd>{store.hours}</dd></div>
              <div><dt>定休日</dt><dd>{store.closing}</dd></div>
              <div><dt>席</dt><dd>55席／個室・座敷・カウンター席あり</dd></div>
              <div><dt>喫煙条件</dt><dd>全席喫煙可。テーブル席・カウンター席は加熱式たばこのみ</dd></div>
              <div><dt>年齢条件</dt><dd>20歳未満入店不可（同伴者を含む）</dd></div>
              <div><dt>駐車場</dt><dd>なし</dd></div>
              
            </dl>
            <aside className="info-visual" aria-label="店内と所在地のご案内">
              <img src="/images/room.webp" width="1000" height="667" loading="lazy" alt="北の味 海来の座敷個室"/>
              <p>札幌駅の南西側、北海道庁旧本庁舎方面へ。エターナルパンセビルの2階です。</p>
            </aside>
          </div>
        </section>

        <section className="access section-ink" id="access">
          <SectionTitle index="06" en="ACCESS" light>札幌駅から、徒歩約5分。</SectionTitle>
          <div className="access-grid">
            <div className="access-copy">
              <p className="address">{store.address}</p>
              <p>{store.access}</p>
              <p>地下鉄さっぽろ駅6番出口から地上へ出て、北海道庁旧本庁舎方面へ進みます。正確な入口はGoogleマップでご確認ください。</p>
              <div className="access-buttons">
                <a className="button button-gold" href={store.mapsUrl} target="_blank" rel="noreferrer">Googleマップ <Arrow /></a>
                <a className="text-link light-link" href={`tel:${store.phone.replaceAll("-", "")}`}>店舗へ電話</a>
              </div>
            </div>
            <div className="map-card" aria-label="さっぽろ駅から北の味 海来への概略図">
              <span className="map-station">SAPPORO STATION / EXIT 6</span>
              <span className="route" aria-hidden="true" />
              <span className="map-pin" aria-hidden="true">海</span>
              <strong>北の味 海来</strong>
              <small>APPROX. 5 MINUTES ON FOOT</small>
            </div>
          </div>
        </section>

        <section className="english section-paper" id="english">
          <SectionTitle index="07" en="ENGLISH GUIDE">English Guide.</SectionTitle>
          <div className="english-grid">
            <div className="english-copy" lang="en">
              <p>Kita no Aji Mirai is a Japanese seafood izakaya near Sapporo Station. It serves seasonal seafood, sashimi, sushi, grilled dishes, course meals and Hokkaido sake.</p>
              <p>The restaurant is about a five-minute walk from JR Sapporo Station and Exit 6 of the Sapporo Municipal Subway. Online reservations are available through Hot Pepper.</p>
              <p>This is a smoking-permitted restaurant. Guests under 20 years old cannot enter, including when accompanied by an adult. </p>
            </div>
            <dl className="english-facts">
              <div><dt>Store name</dt><dd>{store.englishName}</dd></div>
              <div><dt>Japanese name</dt><dd>{store.name}</dd></div>
              <div><dt>Cuisine</dt><dd>Japanese seafood, izakaya and regional cuisine</dd></div>
              <div><dt>Address</dt><dd>2F Eternal Panse Building, Kita 4 Nishi 6, Chuo Ward, Sapporo, Hokkaido 060-0004</dd></div>
              <div><dt>Hours</dt><dd>Monday–Friday, 4:30 p.m.–11:00 p.m.</dd></div>
              <div><dt>Closed</dt><dd>Saturday, Sunday and national holidays. Saturday hours may vary; contact the restaurant before visiting.</dd></div>
              <div><dt>Reservation</dt><dd>Hot Pepper online booking or phone: +81-11-218-2227</dd></div>
              <div><dt>Access</dt><dd>About 5 minutes on foot from Sapporo Station or Subway Exit 6</dd></div>
            </dl>
          </div>
          <a className="button button-dark english-button" href={store.reservationUrl} target="_blank" rel="noreferrer">Online reservation <Arrow /></a>
        </section>

        <section className="faq-section section-sand" id="faq">
          <SectionTitle index="08" en="FAQ">よくあるご質問。</SectionTitle>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <details key={faq.q}>
                <summary><span>Q{String(index + 1).padStart(2, "0")}</span>{faq.q}<i>＋</i></summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="links section-paper" id="links">
          <SectionTitle index="09" en="OFFICIAL & RESERVATION LINKS">公式・予約・店舗案内。</SectionTitle>
          <div className="link-grid">
            <a href={store.reservationUrl} target="_blank" rel="noreferrer"><span>RESERVATION</span><strong>Hot Pepper 予約</strong><Arrow /></a>
            <a href={store.mapsUrl} target="_blank" rel="noreferrer"><span>MAP</span><strong>Googleマップ</strong><Arrow /></a>
            <a href={store.instagramUrl} target="_blank" rel="noreferrer"><span>SOCIAL</span><strong>Instagram</strong><Arrow /></a>
            <a href={store.facebookUrl} target="_blank" rel="noreferrer"><span>SOCIAL</span><strong>Facebook</strong><Arrow /></a>
            <a href={store.tabelogUrl} target="_blank" rel="noreferrer"><span>RESTAURANT GUIDE</span><strong>食べログ</strong><Arrow /></a>
            <a href={store.menuUrl} target="_blank" rel="noreferrer"><span>MENU & COURSE</span><strong>メニュー・コース</strong><Arrow /></a>
          </div>
          <div className="search-terms">
            <details>
              <summary>日本語の関連検索語 <span>表示する ＋</span></summary>
              <div className="keyword-cloud" aria-label="日本語の関連検索語">
                {relatedJa.map((keyword) => <span key={keyword}>{keyword}</span>)}
              </div>
            </details>
            <details>
              <summary>Related searches in English <span>OPEN ＋</span></summary>
              <div className="keyword-cloud" lang="en" aria-label="Related searches in English">
                {relatedEn.map((keyword) => <span key={keyword}>{keyword}</span>)}
              </div>
            </details>
          </div>
        </section>

        <section className="closing">
          <img src="/images/seasonal.webp" width="1000" height="1333" loading="lazy" alt="北の味 海来の海鮮料理"/>
          <div>
            <p className="eyebrow">KITA NO AJI MIRAI</p>
            <h2>北の海を、<br />札幌駅のそばで。</h2>
            <p>旬の魚介と北海道の地酒。空席と最新のコース内容は、予約ページからご確認ください。</p>
            <div className="closing-actions">
              <a className="button button-gold" href={store.reservationUrl} target="_blank" rel="noreferrer">オンライン予約 <Arrow /></a>
              <a className="button button-line" href={store.mapsUrl} target="_blank" rel="noreferrer">Googleマップ <Arrow /></a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-brand"><strong>北の味 海来</strong><span>KITA NO AJI MIRAI · SAPPORO</span></div>
        <address>{store.name}<br />{store.address}<br /><a href={`tel:${store.phone.replaceAll("-", "")}`}>{store.phone}</a></address>
        <nav className="footer-nav" aria-label="フッターナビゲーション">
          <a href="#cuisine">料理</a><a href="#course">コース</a><a href="#info">店舗情報</a><a href="#access">アクセス</a><a href="#english">English</a>
        </nav>
        <p className="footer-note">営業時間、メニュー、価格、利用条件は変更される場合があります。予約前・来店前に予約ページまたは店舗へ最新情報をご確認ください。</p>
        <p className="copyright">© {new Date().getFullYear()} {store.englishName}</p>
      </footer>
    </>
  );
}
