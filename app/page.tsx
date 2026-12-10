"use client";

import { useMemo, useState } from "react";

type Product = {
  id: string; name: string; brand: string; category: string; price: number;
  oldPrice?: number; rating: string; tag: string; specs: string[]; icon: string; tone: string;
};

const products: Product[] = [
  { id:"p1", name:"IdeaPad Slim 5", brand:"Lenovo", category:"Laptops", price:64990, oldPrice:72990, rating:"4.5", tag:"Everyday pick", specs:["Intel Core Ultra 5","16GB RAM · 512GB SSD","14” WUXGA IPS"], icon:"💻", tone:"blue" },
  { id:"p2", name:"Victus 15", brand:"HP", category:"Laptops", price:74990, rating:"4.4", tag:"Gaming", specs:["AMD Ryzen 7","16GB RAM · 1TB SSD","RTX 4050 graphics"], icon:"🎮", tone:"violet" },
  { id:"p3", name:"MacBook Air 13", brand:"Apple", category:"Laptops", price:99900, oldPrice:109900, rating:"4.8", tag:"Creator choice", specs:["Apple M4 chip","16GB unified memory","13.6” Liquid Retina"], icon:"🍎", tone:"slate" },
  { id:"p4", name:"Galaxy S25", brand:"Samsung", category:"Mobiles", price:74999, rating:"4.6", tag:"Flagship", specs:["Snapdragon 8 Elite","12GB RAM · 256GB","Dynamic AMOLED 2X"], icon:"📱", tone:"cyan" },
  { id:"p5", name:"Nord 5", brand:"OnePlus", category:"Mobiles", price:31999, oldPrice:33999, rating:"4.4", tag:"Value pick", specs:["Snapdragon 8s Gen 3","12GB RAM · 256GB","1.5K AMOLED · 144Hz"], icon:"📲", tone:"green" },
  { id:"p6", name:"MX Master 3S", brand:"Logitech", category:"Accessories", price:8995, rating:"4.7", tag:"Productivity", specs:["8K DPI sensor","Quiet clicks","USB-C · Bluetooth"], icon:"🖱️", tone:"orange" },
  { id:"p7", name:"WH-1000XM5", brand:"Sony", category:"Accessories", price:24990, oldPrice:29990, rating:"4.6", tag:"Noise cancelling", specs:["Active noise cancellation","30-hour battery","Multipoint Bluetooth"], icon:"🎧", tone:"pink" },
  { id:"p8", name:"T7 Shield 1TB", brand:"Samsung", category:"Storage", price:9999, rating:"4.5", tag:"Portable SSD", specs:["1TB capacity","USB 3.2 Gen 2","Rugged portable design"], icon:"💾", tone:"teal" },
];

const categories = ["All products","Laptops","Mobiles","Accessories","Storage"];
const money = (n:number) => "₹" + n.toLocaleString("en-IN");

export default function Home() {
  const [category,setCategory] = useState("All products");
  const [query,setQuery] = useState("");
  const [selected,setSelected] = useState<string[]>([]);
  const [showCompare,setShowCompare] = useState(false);
  const visible = useMemo(() => products.filter(p => (category==="All products" || p.category===category) && (p.name+" "+p.brand+" "+p.specs.join(" ")).toLowerCase().includes(query.toLowerCase())),[category,query]);
  const chosen = products.filter(p=>selected.includes(p.id));
  const toggle = (id:string) => setSelected(old => old.includes(id) ? old.filter(x=>x!==id) : old.length<3 ? [...old,id] : old);

  return (
    <main>
      <div className="announcement">India’s tech shopping companion <span>·</span> Compare smarter. Buy better.</div>
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark">T</span><span>tech<span className="brand-accent">compare</span><small>INDIA</small></span></a>
        <nav className="main-nav"><a className="active" href="#products">Discover</a><a href="#categories">Categories</a><a href="#how">How it works</a></nav>
        <a className="nav-cta" href="#products">Explore products <span>↗</span></a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot"/> THE SMARTER WAY TO SHOP TECH</div>
          <h1>Find the right tech.<br/><em>Not just the lowest price.</em></h1>
          <p>Compare specifications, understand the differences and make confident decisions before you buy.</p>
          <div className="search-wrap"><span className="search-icon">⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search laptops, phones, accessories..." aria-label="Search products"/><kbd>⌘ K</kbd></div>
          <div className="hero-meta"><span>✦ Independent product research</span><span>✦ Clear specifications</span><span>✦ Smarter comparisons</span></div>
        </div>
        <div className="hero-art" aria-label="Technology product illustration">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="device device-laptop"><div className="screen"><div className="screen-glow"/><span>TECH<br/>FOR YOU.</span></div><div className="base"/></div>
          <div className="device device-phone"><div className="phone-screen"><div className="phone-island"/><div className="phone-wallpaper"/></div></div>
          <div className="float-chip chip-top">✦  Compare specs</div><div className="float-chip chip-bottom">↓  Better decisions</div>
        </div>
      </section>

      <section className="trust-strip"><div><strong>01</strong><span>Research products</span></div><div><strong>02</strong><span>Compare key specs</span></div><div><strong>03</strong><span>Choose with confidence</span></div><div className="demo-note">DEMO CATALOG · PRICES ARE ILLUSTRATIVE</div></section>

      <section className="content-section" id="categories">
        <div className="section-heading"><div><div className="eyebrow">BROWSE YOUR WAY</div><h2>Explore categories</h2></div><span className="muted">The tech you need, all in one place.</span></div>
        <div className="category-grid">
          {[["💻","Laptops","Performance for every need","Laptops"],["📱","Mobiles","Find your next phone","Mobiles"],["🎧","Accessories","Gear up your setup","Accessories"],["💾","Storage","Keep your data moving","Storage"]].map(([icon,title,sub,key])=><button className={"category-tile "+(category===key?"chosen":"")} key={key} onClick={()=>{setCategory(key);document.getElementById("products")?.scrollIntoView({behavior:"smooth"});}}><span className="category-icon">{icon}</span><span className="category-title">{title}</span><span className="category-sub">{sub}</span><span className="tile-arrow">↗</span></button>)}
        </div>
      </section>

      <section className="content-section products-section" id="products">
        <div className="section-heading"><div><div className="eyebrow">CURATED FOR YOU</div><h2>Popular products</h2></div><span className="muted">Select up to 3 products to compare.</span></div>
        <div className="filter-row">{categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={"filter-pill "+(category===c?"selected":"")}>{c}</button>)}<span className="result-count">{visible.length} products</span></div>
        <div className="product-grid">
          {visible.map(p=><article className="product-card" key={p.id}>
            <div className={"product-visual "+p.tone}><span className="product-tag">{p.tag}</span><span className="product-emoji">{p.icon}</span><span className="visual-caption">{p.brand.toUpperCase()}</span></div>
            <div className="product-info"><div className="product-brand">{p.brand}</div><h3>{p.name}</h3><div className="spec-list">{p.specs.map(s=><span key={s}>{s}</span>)}</div>
              <div className="product-bottom"><div><span className="price-label">Indicative price</span><strong className="price">{money(p.price)}</strong>{p.oldPrice&&<del>{money(p.oldPrice)}</del>}</div><span className="rating">★ {p.rating}</span></div>
              <button className={"compare-button "+(selected.includes(p.id)?"is-added":"")} onClick={()=>toggle(p.id)}>{selected.includes(p.id)?"✓ Added to compare":"+ Compare product"}</button>
            </div>
          </article>)}
          {visible.length===0&&<div className="empty-state">No products match that search. Try another keyword.</div>}
        </div>
      </section>

      <section className="compare-banner" id="how"><div><div className="eyebrow">MAKE THE RIGHT CALL</div><h2>Good choices start<br/>with a clear comparison.</h2><p>Line up the specs that matter and see what makes each product different.</p></div><div className="compare-visual"><div className="compare-mini"><span>PRODUCT A</span><b>16 GB</b><small>MEMORY</small></div><div className="vs">VS</div><div className="compare-mini"><span>PRODUCT B</span><b>32 GB</b><small>MEMORY</small></div></div></section>

      <footer><a className="brand footer-brand" href="#"><span className="brand-mark">T</span><span>tech<span className="brand-accent">compare</span><small>INDIA</small></span></a><span>Independent research for smarter tech decisions.</span><span>© 2026 TechCompare India · Demo preview</span></footer>

      {selected.length>0&&<div className="compare-dock"><div><strong>{selected.length} / 3 selected</strong><span>{chosen.map(p=>p.name).join(" · ")}</span></div><button className="clear-button" onClick={()=>setSelected([])}>Clear</button><button className="dock-button" disabled={selected.length<2} onClick={()=>setShowCompare(true)}>Compare now ↗</button></div>}
      {showCompare&&<div className="modal-backdrop" onClick={()=>setShowCompare(false)}><div className="compare-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setShowCompare(false)}>×</button><div className="eyebrow">SIDE-BY-SIDE</div><h2>Product comparison</h2><p className="modal-note">Illustrative demo data — live retailer prices and affiliate links will be connected after partner approval.</p><div className="compare-table"><div className="compare-row compare-head"><b>Specification</b>{chosen.map(p=><b key={p.id}>{p.brand} {p.name}</b>)}</div><div className="compare-row"><span>Indicative price</span>{chosen.map(p=><strong key={p.id}>{money(p.price)}</strong>)}</div>{["Processor","Memory & storage","Display / features"].map((label,i)=><div className="compare-row" key={label}><span>{label}</span>{chosen.map(p=><span key={p.id}>{p.specs[i]}</span>)}</div>)}</div><button className="dock-button modal-done" onClick={()=>setShowCompare(false)}>Done</button></div></div>}
    </main>
  );
}
