"use client";

import { useEffect, useMemo, useState } from "react";
import { defaultProducts, STORAGE_KEY, type Product } from "../lib/catalog";

const categories = ["All products","Laptops","Mobiles","Accessories","Storage"];
const money = (n:number) => "â‚¹" + n.toLocaleString("en-IN");

export default function Home() {
  const [products,setProducts] = useState<Product[]>(defaultProducts);
  useEffect(() => { try { const raw=localStorage.getItem(STORAGE_KEY); if(raw){const parsed=JSON.parse(raw);if(Array.isArray(parsed))setProducts(parsed);} } catch {} }, []);
  const [category,setCategory] = useState("All products");
  const [query,setQuery] = useState("");
  const [sort,setSort] = useState("featured");
  const [maxPrice,setMaxPrice] = useState("all");
  const [selected,setSelected] = useState<string[]>([]);
  const [showCompare,setShowCompare] = useState(false);

  const visible = useMemo(() => {
    const filtered = products.filter(p =>
      (category==="All products" || p.category===category) &&
      (maxPrice==="all" || p.price<=Number(maxPrice)) &&
      (p.name+" "+p.brand+" "+p.category+" "+p.specs.map(s=>s.value).join(" ")).toLowerCase().includes(query.toLowerCase())
    );
    if (sort==="price-low") return [...filtered].sort((a,b)=>a.price-b.price);
    if (sort==="price-high") return [...filtered].sort((a,b)=>b.price-a.price);
    if (sort==="rating") return [...filtered].sort((a,b)=>Number(b.rating)-Number(a.rating));
    return filtered;
  },[category,query,sort,maxPrice]);

  const chosen = products.filter(p=>selected.includes(p.id));
  const toggle = (id:string) => setSelected(old => old.includes(id) ? old.filter(x=>x!==id) : old.length<3 ? [...old,id] : old);
  const startSearch = () => document.getElementById("product-search")?.focus();

  return (
    <main>
      <div className="announcement">Indiaâ€™s tech shopping companion <span>Â·</span> Compare smarter. Buy better.</div>
      <header className="topbar">
        <a className="brand" href="#" aria-label="TechCompare India home"><span className="brand-mark">T</span><span>tech<span className="brand-accent">compare</span><small>INDIA</small></span></a>
        <nav className="main-nav" aria-label="Main navigation"><a className="active" href="#products">Discover</a><a href="#categories">Categories</a><a href="#how">How it works</a></nav>
        <button className="nav-cta" onClick={startSearch}>Find your tech <span>â†—</span></button>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot"/> THE SMARTER WAY TO SHOP TECH</div>
          <h1>Find the right tech.<br/><em>Not just the lowest price.</em></h1>
          <p>Compare specifications, understand the differences and make confident decisions before you buy.</p>
          <div className="search-wrap"><span className="search-icon">âŒ•</span><input id="product-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search laptops, phones, accessories..." aria-label="Search products"/>{query&&<button className="search-clear" onClick={()=>setQuery("")} aria-label="Clear search">Ã—</button>}<kbd>SEARCH</kbd></div>
          <div className="hero-meta"><span>âœ¦ Independent product research</span><span>âœ¦ Clear specifications</span><span>âœ¦ Smarter comparisons</span></div>
        </div>
        <div className="hero-art" aria-label="Technology product illustration">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="device device-laptop"><div className="screen"><div className="screen-glow"/><span>TECH<br/>FOR YOU.</span></div><div className="base"/></div>
          <div className="device device-phone"><div className="phone-screen"><div className="phone-island"/><div className="phone-wallpaper"/></div></div>
          <div className="float-chip chip-top">âœ¦ Compare specs</div><div className="float-chip chip-bottom">â†“ Better decisions</div>
        </div>
      </section>

      <section className="trust-strip"><div><strong>01</strong><span>Research products</span></div><div><strong>02</strong><span>Compare key specs</span></div><div><strong>03</strong><span>Choose with confidence</span></div><div className="demo-note">DEMO CATALOG Â· PRICES ARE ILLUSTRATIVE</div></section>

      <section className="content-section" id="categories">
        <div className="section-heading"><div><div className="eyebrow">BROWSE YOUR WAY</div><h2>Explore categories</h2></div><span className="muted">The tech you need, all in one place.</span></div>
        <div className="category-grid">
          {[["ðŸ’»","Laptops","Performance for every need","Laptops"],["ðŸ“±","Mobiles","Find your next phone","Mobiles"],["ðŸŽ§","Accessories","Gear up your setup","Accessories"],["ðŸ’¾","Storage","Keep your data moving","Storage"]].map(([icon,title,sub,key])=><button className={"category-tile "+(category===key?"chosen":"")} key={key} onClick={()=>{setCategory(key);document.getElementById("products")?.scrollIntoView({behavior:"smooth"});}}><span className="category-icon">{icon}</span><span className="category-title">{title}</span><span className="category-sub">{sub}</span><span className="tile-arrow">â†—</span></button>)}
        </div>
      </section>

      <section className="content-section products-section" id="products">
        <div className="section-heading"><div><div className="eyebrow">CURATED FOR YOU</div><h2>Popular products</h2></div><span className="muted">Select up to 3 products to compare.</span></div>
        <div className="filter-row">
          {categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={"filter-pill "+(category===c?"selected":"")}>{c}</button>)}
          <span className="result-count">{visible.length} products</span>
        </div>
        <div className="tool-row">
          <label className="control-field"><span>Maximum budget</span><select value={maxPrice} onChange={e=>setMaxPrice(e.target.value)}><option value="all">Any budget</option><option value="10000">Up to â‚¹10,000</option><option value="30000">Up to â‚¹30,000</option><option value="50000">Up to â‚¹50,000</option><option value="75000">Up to â‚¹75,000</option><option value="100000">Up to â‚¹1,00,000</option></select></label>
          <label className="control-field"><span>Sort by</span><select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Rating: high to low</option></select></label>
          {(maxPrice!=="all"||sort!=="featured")&&<button className="reset-filters" onClick={()=>{setMaxPrice("all");setSort("featured");}}>Reset filters</button>}
        </div>
        <div className="product-grid">
          {visible.map(p=><article className="product-card" key={p.id}>
            <div className={"product-visual "+p.tone}><span className="product-tag">{p.tag}</span>{p.imageUrl?<img className="product-photo" src={p.imageUrl} alt={p.name}/>:<div className="product-image-placeholder"><span>PRODUCT IMAGE</span><small>Add an image from Admin Panel</small></div>}<span className="visual-caption">{p.brand.toUpperCase()}</span></div>
            <div className="product-info"><div className="product-brand">{p.brand} Â· {p.category}</div><h3>{p.name}</h3>
              <div className="spec-list">{p.specs.slice(0,3).map(s=><span key={s.label}><b>{s.label}:</b> {s.value}</span>)}</div>
              <div className="product-bottom"><div><span className="price-label">{p.affiliateUrl?"Listed offer price":"Indicative demo price"}</span><strong className="price">{money(p.price)}</strong>{p.oldPrice&&<del>{money(p.oldPrice)}</del>}</div><span className="rating">â˜… {p.rating}</span></div>
              <div className="product-actions">{p.affiliateUrl&&<a className="buy-button" href={p.affiliateUrl} target="_blank" rel="noopener noreferrer sponsored">Buy Now â†—</a>}<button className={"compare-button "+(selected.includes(p.id)?"is-added":"")} onClick={()=>toggle(p.id)} aria-pressed={selected.includes(p.id)}>{selected.includes(p.id)?"âœ“ Added to compare":"+ Compare"}</button></div>
            </div>
          </article>)}
          {visible.length===0&&<div className="empty-state">No products match these filters. Try a different search or reset your budget.</div>}
        </div>
      </section>

      <section className="compare-banner" id="how"><div><div className="eyebrow">MAKE THE RIGHT CALL</div><h2>Good choices start<br/>with a clear comparison.</h2><p>Line up the specifications that matter and see what makes each product different.</p></div><div className="compare-visual"><div className="compare-mini"><span>PRODUCT A</span><b>16 GB</b><small>MEMORY</small></div><div className="vs">VS</div><div className="compare-mini"><span>PRODUCT B</span><b>32 GB</b><small>MEMORY</small></div></div></section>

      <footer><a className="brand footer-brand" href="#"><span className="brand-mark">T</span><span>tech<span className="brand-accent">compare</span><small>INDIA</small></span></a><span>Independent research for smarter tech decisions.</span><span>Â© 2026 TechCompare India Â· Demo preview</span></footer>

      {selected.length>0&&<div className="compare-dock" role="region" aria-label="Selected products"><div><strong>{selected.length} / 3 selected</strong><span>{chosen.map(p=>p.name).join(" Â· ")}</span>{selected.length===3&&<small>Maximum of three products reached.</small>}</div><button className="clear-button" onClick={()=>setSelected([])}>Clear</button><button className="dock-button" disabled={selected.length<2} onClick={()=>setShowCompare(true)}>Compare now â†—</button></div>}
      {showCompare&&<div className="modal-backdrop" onClick={()=>setShowCompare(false)}><section className="compare-modal" role="dialog" aria-modal="true" aria-labelledby="compare-title" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setShowCompare(false)} aria-label="Close comparison">Ã—</button><div className="eyebrow">SIDE-BY-SIDE</div><h2 id="compare-title">Product comparison</h2><p className="modal-note">Illustrative demo data â€” retailer offers and affiliate links will appear only after verified feed access and partner approval.</p><div className="compare-table" style={{"--compare-columns":chosen.length} as React.CSSProperties}>
            <div className="compare-row compare-head"><b>Specification</b>{chosen.map(p=><b key={p.id}>{p.brand} {p.name}</b>)}</div>
            <div className="compare-row"><span>Indicative price</span>{chosen.map(p=><strong key={p.id}>{money(p.price)}</strong>)}</div>
            {Array.from(new Set(chosen.flatMap(p=>p.specs.map(s=>s.label)))).map(label=><div className="compare-row" key={label}><span>{label}</span>{chosen.map(p=><span key={p.id}>{p.specs.find(s=>s.label===label)?.value??"â€”"}</span>)}</div>)}
          </div><button className="dock-button modal-done" onClick={()=>setShowCompare(false)}>Done</button></section></div>}
    </main>
  );
}

