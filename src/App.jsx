import { useState, useMemo } from "react";
import { Heart, ShoppingCart, ChevronRight, Leaf, Check, ExternalLink, Trash2 } from "lucide-react";

// ═══════════════════════════════════════════════════════════════════
// GLOBAL STYLES — Cormorant Garamond (display) + DM Sans (body)
// ═══════════════════════════════════════════════════════════════════
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..500&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #F5F0E8; color: #29200F; font-family: 'DM Sans', system-ui, sans-serif; font-size: 16px; line-height: 1.6; -webkit-font-smoothing: antialiased; }
    button { font-family: 'DM Sans', system-ui, sans-serif; }
    input, select, textarea { font-family: 'DM Sans', system-ui, sans-serif; }

    /* Visible keyboard-focus indicator for screen-reader / keyboard users */
    :focus-visible { outline: 3px solid #29200F; outline-offset: 2px; border-radius: 3px; }

    /* Screen-reader-only helper: announced by assistive tech, hidden visually */
    .sr-only {
      position: absolute !important; width: 1px; height: 1px;
      padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0);
      white-space: nowrap; border: 0;
    }

    /* Respect users who prefer reduced motion (vestibular accessibility) */
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.001ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.001ms !important;
        scroll-behavior: auto !important;
      }
    }
    input[type=range] { -webkit-appearance: none; height: 3px; border-radius: 3px; background: #D4C9B5; outline: none; width: 100%; }
    input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: 16px; height: 16px; border-radius: 50%; background: #4F6B43; cursor: pointer; }
    input[type=range]::-moz-range-thumb { width: 16px; height: 16px; border-radius: 50%; background: #4F6B43; cursor: pointer; border: none; }
    ::selection { background: #EBF0E7; }
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #D4C9B5; border-radius: 2px; }
  `}</style>
);

// ═══════════════════════════════════════════════════════════════════
// DESIGN TOKENS — Earth-forward palette
// ═══════════════════════════════════════════════════════════════════
const C = {
  bg:           "#F5F0E8",   // linen white — primary surface
  bgAlt:        "#EDE5D6",   // raw cotton — secondary surface
  bgCard:       "#FDFCF8",   // near white — cards
  bgDark:       "#29200F",   // dark bark — nav, dark sections
  text:         "#29200F",   // primary text
  textSub:      "#68583E",   // earth brown — AA on linen (6:1)
  textMuted:    "#756547",   // sand muted — darkened for AA contrast (~5:1)
  green:        "#4F6B43",   // sage forest — primary action, darkened for AA
  greenLight:   "#EBF0E7",   // sage tint
  terra:        "#9C4F2E",   // terracotta — premium accent, darkened for AA
  terraLight:   "#F4EBE4",   // terracotta tint
  border:       "#D4C9B5",   // warm border
  borderLight:  "#EDE8DC",   // very light border
};

// ═══════════════════════════════════════════════════════════════════
// ITEM GRADIENTS — color palette for product card backgrounds
// ═══════════════════════════════════════════════════════════════════
const GRAD = {
  Natural:    ["#E8E3D8","#D4CCBC"],
  Ivory:      ["#F0EDE4","#E0D9CC"],
  Stone:      ["#BFBAB0","#A8A498"],
  Sand:       ["#D8C8A8","#C8B898"],
  Earth:      ["#9C8868","#887858"],
  Clay:       ["#B88C6C","#9C7858"],
  Terracotta: ["#CC8860","#B87048"],
  Walnut:     ["#7C5C44","#644C38"],
  Sage:       ["#889C78","#748860"],
  Forest:     ["#5C7850","#4C6440"],
};

const getItemBg = (color) => {
  const [a, b] = GRAD[color] || ["#D4CCBC","#BDB5A5"];
  return `linear-gradient(148deg, ${a} 0%, ${b} 100%)`;
};

const lightColors = ["Natural","Ivory","Sand"];
const getHangerColor = (color) => lightColors.includes(color)
  ? "rgba(60,40,20,0.35)" : "rgba(255,255,255,0.45)";

// ═══════════════════════════════════════════════════════════════════
// PRODUCT CATALOG — 40 curated sustainable pieces
// ═══════════════════════════════════════════════════════════════════
const CATALOG = [
  // ── CASUAL (10) ─────────────────────────────────────────────────
  { id:1,  name:"Heritage Cotton Tee",         brand:"Harvest & Mill",       fabric:"Organic Cotton",      sizeRange:"XS–2XL", shirtSizes:["XS","S","M","L","XL","2XL"], pantSizes:[], price:45,  color:"Natural",    vibe:"casual",    expression:["masculine","mixIt"], link:"https://harvestandmill.com" },
  { id:2,  name:"Raw Linen Button-Down",       brand:"MATE the Label",       fabric:"Linen",               sizeRange:"XS–2XL", shirtSizes:["XS","S","M","L","XL","2XL"], pantSizes:[], price:128, color:"Ivory",      vibe:"casual",    expression:["feminine","mixIt"],  link:"https://matethelabel.com" },
  { id:3,  name:"Hemp Relaxed Jogger",         brand:"Whimsy & Row",         fabric:"Hemp/Cotton",         sizeRange:"XS–XL",  shirtSizes:[], pantSizes:["XS","S","M","L","XL"],        price:145, color:"Stone",      vibe:"casual",    expression:["mixIt"],            link:"https://whimsyandrow.com" },
  { id:4,  name:"Wide-Leg Canvas Pant",        brand:"prAna",                fabric:"Hemp/Cotton",         sizeRange:"28–40",  shirtSizes:[], pantSizes:["28","30","32","34","36","38","40"], price:89,  color:"Earth",   vibe:"casual",    expression:["masculine","feminine"], link:"https://prana.com" },
  { id:5,  name:"TENCEL Chambray Overshirt",   brand:"Toad&Co",              fabric:"TENCEL",              sizeRange:"XS–2XL", shirtSizes:["XS","S","M","L","XL","2XL"], pantSizes:[], price:95,  color:"Sage",       vibe:"casual",    expression:["masculine","mixIt"], link:"https://toadandco.com" },
  { id:6,  name:"Recycled Merino Crewneck",    brand:"Patagonia",            fabric:"Merino Wool",         sizeRange:"XS–3XL", shirtSizes:["XS","S","M","L","XL","2XL","3XL"], pantSizes:[], price:189, color:"Clay",  vibe:"casual",    expression:["masculine","mixIt"], link:"https://patagonia.com" },
  { id:7,  name:"Organic Canvas Field Jacket", brand:"tentree",              fabric:"Organic Cotton",      sizeRange:"XS–2XL", shirtSizes:["XS","S","M","L","XL","2XL"], pantSizes:[], price:175, color:"Forest",     vibe:"casual",    expression:["masculine","mixIt"], link:"https://tentree.com" },
  { id:8,  name:"Bamboo Jersey Pocket Tee",    brand:"Thought Clothing",     fabric:"Bamboo",              sizeRange:"XS–2XL", shirtSizes:["XS","S","M","L","XL","2XL"], pantSizes:[], price:65,  color:"Natural",    vibe:"casual",    expression:["feminine","mixIt"], link:"https://wearethought.com" },
  { id:9,  name:"Hemp-Cotton Drawstring Short",brand:"prAna",                fabric:"Hemp/Cotton",         sizeRange:"28–40",  shirtSizes:[], pantSizes:["28","30","32","34","36","38","40"], price:68,  color:"Sand",  vibe:"casual",    expression:["masculine"],        link:"https://prana.com" },
  { id:10, name:"Linen Yarn-Dye Shirt",        brand:"Kotn",                 fabric:"Linen",               sizeRange:"XS–2XL", shirtSizes:["XS","S","M","L","XL","2XL"], pantSizes:[], price:85,  color:"Terracotta", vibe:"casual",    expression:["feminine","mixIt"], link:"https://kotn.com" },
  // ── DATE NIGHT (10) ─────────────────────────────────────────────
  { id:11, name:"Vintage Linen Wrap Dress",    brand:"Reformation",          fabric:"Linen",               sizeRange:"XS–4X",  shirtSizes:["XS","S","M","L","XL","2XL","3XL"], pantSizes:[], price:178, color:"Clay",  vibe:"datenight", expression:["feminine"],         link:"https://thereformation.com" },
  { id:12, name:"Silk Crepe Blouse",           brand:"Eileen Fisher",        fabric:"Silk",                sizeRange:"XS–2X",  shirtSizes:["XS","S","M","L","XL","2XL"], pantSizes:[], price:248, color:"Ivory",      vibe:"datenight", expression:["feminine"],         link:"https://eileenfisher.com" },
  { id:13, name:"Hemp Charmeuse Slip Dress",   brand:"VETTA",                fabric:"Hemp/Silk",           sizeRange:"XS–XL",  shirtSizes:["XS","S","M","L","XL"], pantSizes:[], price:195, color:"Natural",    vibe:"datenight", expression:["feminine","mixIt"], link:"https://vettacapsule.com" },
  { id:14, name:"Linen Midi Bias Skirt",       brand:"Whimsy & Row",         fabric:"Linen",               sizeRange:"XS–L",   shirtSizes:["XS","S","M","L"], pantSizes:[], price:155, color:"Walnut",     vibe:"datenight", expression:["feminine","mixIt"], link:"https://whimsyandrow.com" },
  { id:15, name:"Organic Open-Weave Blazer",   brand:"MATE the Label",       fabric:"Organic Cotton",      sizeRange:"XS–2XL", shirtSizes:["XS","S","M","L","XL","2XL"], pantSizes:[], price:265, color:"Sand",    vibe:"datenight", expression:["masculine","mixIt"], link:"https://matethelabel.com" },
  { id:16, name:"TENCEL Bias-Cut Wrap Top",    brand:"Amour Vert",           fabric:"TENCEL",              sizeRange:"XS–XL",  shirtSizes:["XS","S","M","L","XL"], pantSizes:[], price:148, color:"Sage",       vibe:"datenight", expression:["feminine","mixIt"], link:"https://amourvert.com" },
  { id:17, name:"Egyptian Cotton Dress Shirt", brand:"Kotn",                 fabric:"Egyptian Cotton",     sizeRange:"XS–2XL", shirtSizes:["XS","S","M","L","XL","2XL"], pantSizes:[], price:145, color:"Ivory",   vibe:"datenight", expression:["masculine","mixIt"], link:"https://kotn.com" },
  { id:18, name:"Pima Cotton Draped Cardigan", brand:"Indigenous",           fabric:"Pima Cotton",         sizeRange:"XS–2XL", shirtSizes:["XS","S","M","L","XL","2XL"], pantSizes:[], price:185, color:"Natural", vibe:"datenight", expression:["feminine","mixIt"], link:"https://indigenousdesigns.com" },
  { id:19, name:"Bamboo Jersey Maxi Dress",    brand:"Thought Clothing",     fabric:"Bamboo",              sizeRange:"XS–2XL", shirtSizes:["XS","S","M","L","XL","2XL"], pantSizes:[], price:145, color:"Earth",  vibe:"datenight", expression:["feminine"],         link:"https://wearethought.com" },
  { id:20, name:"Wool Crepe Wide-Leg Trouser", brand:"Eileen Fisher",        fabric:"Wool",                sizeRange:"XS–2X",  shirtSizes:[], pantSizes:["XS","S","M","L","XL","2XL"],   price:228, color:"Stone",  vibe:"datenight", expression:["masculine","mixIt"], link:"https://eileenfisher.com" },
  // ── BUSINESS (10) ───────────────────────────────────────────────
  { id:21, name:"Silk Ponte Structured Blazer",brand:"Eileen Fisher",        fabric:"Silk",                sizeRange:"XS–2X",  shirtSizes:["XS","S","M","L","XL","2XL"], pantSizes:[], price:378, color:"Walnut",  vibe:"business",  expression:["feminine","mixIt"], link:"https://eileenfisher.com" },
  { id:22, name:"Linen Suiting Set",           brand:"MM.LaFleur",           fabric:"Linen",               sizeRange:"00–20",  shirtSizes:["XS","S","M","L","XL","2XL"], pantSizes:[], price:295, color:"Stone",   vibe:"business",  expression:["feminine"],         link:"https://mmlafleur.com" },
  { id:23, name:"TENCEL Sheath Dress",         brand:"Amour Vert",           fabric:"TENCEL",              sizeRange:"XS–XL",  shirtSizes:["XS","S","M","L","XL"], pantSizes:[], price:225, color:"Forest",     vibe:"business",  expression:["feminine"],         link:"https://amourvert.com" },
  { id:24, name:"Hemp-Wool Tweed Blazer",      brand:"VETTA",                fabric:"Hemp/Wool",           sizeRange:"XS–XL",  shirtSizes:["XS","S","M","L","XL"], pantSizes:[], price:320, color:"Earth",      vibe:"business",  expression:["masculine","mixIt"], link:"https://vettacapsule.com" },
  { id:25, name:"Organic Cotton Slim Chino",   brand:"Kotn",                 fabric:"Organic Cotton",      sizeRange:"28–38",  shirtSizes:[], pantSizes:["28","30","32","34","36","38"], price:115, color:"Sand",  vibe:"business",  expression:["masculine"],        link:"https://kotn.com" },
  { id:26, name:"High-Rise Organic Trouser",   brand:"MATE the Label",       fabric:"Organic Cotton",      sizeRange:"XS–2XL", shirtSizes:[], pantSizes:["XS","S","M","L","XL","2XL"],   price:195, color:"Natural",vibe:"business",  expression:["feminine","mixIt"], link:"https://matethelabel.com" },
  { id:27, name:"Linen Pencil Skirt",          brand:"Thought Clothing",     fabric:"Linen",               sizeRange:"XS–2XL", shirtSizes:["XS","S","M","L","XL","2XL"], pantSizes:[], price:125, color:"Clay",    vibe:"business",  expression:["feminine","mixIt"], link:"https://wearethought.com" },
  { id:28, name:"Merino Ribbed Turtleneck",    brand:"Indigenous",           fabric:"Merino Wool",         sizeRange:"XS–2XL", shirtSizes:["XS","S","M","L","XL","2XL"], pantSizes:[], price:215, color:"Walnut",  vibe:"business",  expression:["masculine","feminine","mixIt"], link:"https://indigenousdesigns.com" },
  { id:29, name:"Hemp Canvas Straight Chino",  brand:"Toad&Co",              fabric:"Hemp/Cotton",         sizeRange:"28–40",  shirtSizes:[], pantSizes:["28","30","32","34","36","38","40"], price:110, color:"Stone", vibe:"business",  expression:["masculine"], link:"https://toadandco.com" },
  { id:30, name:"Regenerative Wool Blazer",    brand:"Patagonia",            fabric:"Wool",                sizeRange:"XS–2XL", shirtSizes:["XS","S","M","L","XL","2XL"], pantSizes:[], price:289, color:"Forest",  vibe:"business",  expression:["masculine","mixIt"], link:"https://patagonia.com" },
  // ── SPECIAL EVENT (10) ──────────────────────────────────────────
  { id:31, name:"Hand-Sewn Silk Midi Dress",   brand:"Reformation",          fabric:"Silk",                sizeRange:"XS–4X",  shirtSizes:["XS","S","M","L","XL","2XL","3XL"], pantSizes:[], price:248, color:"Natural",vibe:"special",   expression:["feminine"],         link:"https://thereformation.com" },
  { id:32, name:"Sculptural Silk Sheath Gown", brand:"Eileen Fisher",        fabric:"Silk",                sizeRange:"XS–2X",  shirtSizes:["XS","S","M","L","XL","2XL"], pantSizes:[], price:498, color:"Ivory",   vibe:"special",   expression:["feminine"],         link:"https://eileenfisher.com" },
  { id:33, name:"Hand-Dyed Linen Column Gown", brand:"VETTA",                fabric:"Linen",               sizeRange:"XS–XL",  shirtSizes:["XS","S","M","L","XL"], pantSizes:[], price:385, color:"Clay",       vibe:"special",   expression:["feminine","mixIt"], link:"https://vettacapsule.com" },
  { id:34, name:"Bias-Cut Silk Wrap Dress",    brand:"Whimsy & Row",         fabric:"Silk",                sizeRange:"XS–L",   shirtSizes:["XS","S","M","L"], pantSizes:[], price:295, color:"Terracotta",     vibe:"special",   expression:["feminine"],         link:"https://whimsyandrow.com" },
  { id:35, name:"Silk Crepe Wide-Leg Jumpsuit",brand:"Zero + Maria Cornejo", fabric:"Silk",                sizeRange:"0–16",   shirtSizes:["XS","S","M","L","XL"], pantSizes:[], price:645, color:"Earth",      vibe:"special",   expression:["feminine","mixIt"], link:"https://zeromariacornejo.com" },
  { id:36, name:"Bamboo Velvet Slip Gown",     brand:"Amour Vert",           fabric:"Bamboo",              sizeRange:"XS–XL",  shirtSizes:["XS","S","M","L","XL"], pantSizes:[], price:195, color:"Forest",     vibe:"special",   expression:["feminine","mixIt"], link:"https://amourvert.com" },
  { id:37, name:"Hand-Woven Wool Dress Coat",  brand:"Indigenous",           fabric:"Wool",                sizeRange:"XS–2XL", shirtSizes:["XS","S","M","L","XL","2XL"], pantSizes:[], price:425, color:"Walnut",  vibe:"special",   expression:["masculine","feminine","mixIt"], link:"https://indigenousdesigns.com" },
  { id:38, name:"Organic Cotton Blazer Dress", brand:"MATE the Label",       fabric:"Organic Cotton",      sizeRange:"XS–2XL", shirtSizes:["XS","S","M","L","XL","2XL"], pantSizes:[], price:295, color:"Sand",    vibe:"special",   expression:["feminine","mixIt"], link:"https://matethelabel.com" },
  { id:39, name:"Egyptian Cotton Tuxedo Set",  brand:"Kotn",                 fabric:"Egyptian Cotton",     sizeRange:"S–2XL",  shirtSizes:["S","M","L","XL","2XL"], pantSizes:[], price:285, color:"Natural",    vibe:"special",   expression:["masculine"],        link:"https://kotn.com" },
  { id:40, name:"Hemp Lace Column Dress",      brand:"Thought Clothing",     fabric:"Hemp/Cotton",         sizeRange:"XS–2XL", shirtSizes:["XS","S","M","L","XL","2XL"], pantSizes:[], price:245, color:"Ivory",   vibe:"special",   expression:["feminine","mixIt"], link:"https://wearethought.com" },
];

const SHIRT_SIZES = ["XS","S","M","L","XL","2XL","3XL"];
const PANT_SIZES  = ["24","26","28","30","32","34","36","38","40"];
const COLORS  = ["Natural","Ivory","Stone","Sand","Earth","Clay","Terracotta","Walnut","Sage","Forest"];
const FABRICS = ["Organic Cotton","Linen","Silk","Merino Wool","Wool","Hemp","Bamboo","TENCEL","Egyptian Cotton","Pima Cotton"];

const VIBES = [
  { id:"casual",    label:"Casual",        desc:"Ease & everyday" },
  { id:"datenight", label:"Date Night",    desc:"Allure & warmth" },
  { id:"business",  label:"Business",      desc:"Grounded authority" },
  { id:"special",   label:"Special Event", desc:"Presence & intention" },
];
const VIBE_DECOR = { casual:"🌿", datenight:"✦", business:"◆", special:"✶" };
const VIBE_LABELS = { casual:"Casual", datenight:"Date Night", business:"Business", special:"Special Event" };
const EXPR_LABELS = { feminine:"Feminine", masculine:"Masculine", mixIt:"Mix It" };

// ═══════════════════════════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════════════════════════
const HangerSVG = ({ color = "#B0A898", size = 48 }) => (
  <svg width={size} height={Math.round(size * 0.85)} viewBox="0 0 80 68" fill="none" aria-hidden="true">
    <path d="M40 8C40 3 45.5 1 49 4.5C52 8 50 13 46 13" stroke={color} strokeWidth="2.8" strokeLinecap="round"/>
    <path d="M40 13C26 23 7 35 4 47" stroke={color} strokeWidth="2.8" strokeLinecap="round"/>
    <path d="M40 13C54 23 73 35 76 47" stroke={color} strokeWidth="2.8" strokeLinecap="round"/>
    <line x1="2" y1="47" x2="78" y2="47" stroke={color} strokeWidth="2.8" strokeLinecap="round"/>
  </svg>
);

// ═══════════════════════════════════════════════════════════════════
// NAV
// ═══════════════════════════════════════════════════════════════════
const NavPill = ({ children, onClick, active, gated }) => (
  <button
    onClick={onClick}
    aria-current={active ? "page" : undefined}
    style={{
      background:"none", border:"none",
      fontSize:14, fontWeight: active ? 600 : 400, letterSpacing:"0.04em",
      color: active ? C.green : C.textSub,
      cursor:"pointer", display:"flex", alignItems:"center", gap:4,
      padding:"4px 0",
      borderBottom: active ? `1.5px solid ${C.green}` : "1.5px solid transparent",
    }}
  >
    {children}
    {gated && (
      <span style={{ fontSize:9, color:C.terra, verticalAlign:"middle" }} aria-hidden="true">✦</span>
    )}
    {gated && <span className="sr-only"> (premium feature)</span>}
  </button>
);

const Nav = ({ screen, cart, userTier, onGoCart, onGoBrowse, onGoOutfit, onGoBooking }) => (
  <nav aria-label="Primary" style={{
    position:"fixed", top:0, left:0, right:0, zIndex:100,
    height:64, background:C.bgCard,
    borderBottom:`1px solid ${C.border}`,
    display:"flex", alignItems:"center", justifyContent:"space-between",
    padding:"0 32px",
  }}>
    <button
      onClick={onGoBrowse}
      aria-label="Femme 2 Masc — go to Browse"
      style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer", background:"none", border:"none", padding:0 }}
    >
      <Leaf size={20} color={C.green} aria-hidden="true" />
      <span style={{ fontFamily:"Cormorant Garamond, serif", fontSize:22, fontWeight:600, color:C.text, letterSpacing:"0.02em" }}>
        Femme 2 Masc
      </span>
    </button>
    <div style={{ display:"flex", alignItems:"center", gap:28 }}>
      <NavPill onClick={onGoBrowse} active={screen==="browse"}>Browse</NavPill>
      <NavPill onClick={onGoOutfit} active={screen==="outfit"} gated={userTier==="free"}>Outfit Studio</NavPill>
      <NavPill onClick={onGoBooking} active={screen==="booking"} gated={userTier==="free"}>Book a Stylist</NavPill>
    </div>
    <div style={{ display:"flex", alignItems:"center", gap:14 }}>
      <div role="status" style={{
        padding:"4px 12px", borderRadius:20,
        background: userTier==="premium" ? C.greenLight : C.terraLight,
        color: userTier==="premium" ? C.green : C.terra,
        fontSize:12, fontWeight:600, letterSpacing:"0.08em", textTransform:"uppercase",
      }}>
        {userTier==="premium" ? "✦ Root Member" : "Seedling · Free"}
      </div>
      <button
        onClick={onGoCart}
        aria-label={`Shopping cart, ${cart.length} ${cart.length === 1 ? "item" : "items"}`}
        style={{
          position:"relative", background:"none", border:"none",
          padding:8, cursor:"pointer", color:C.text,
          display:"flex", alignItems:"center",
        }}
      >
        <ShoppingCart size={20} aria-hidden="true" />
        {cart.length > 0 && (
          <span aria-hidden="true" style={{
            position:"absolute", top:2, right:2,
            width:16, height:16, background:C.terra, color:"#fff",
            borderRadius:"50%", fontSize:10,
            display:"flex", alignItems:"center", justifyContent:"center", fontWeight:600,
          }}>{cart.length}</span>
        )}
      </button>
    </div>
  </nav>
);

// ═══════════════════════════════════════════════════════════════════
// ONBOARDING SCREEN
// ═══════════════════════════════════════════════════════════════════
const VibeCard = ({ item, selected, onClick }) => (
  <button onClick={onClick} aria-pressed={selected} aria-label={`${item.label} — ${item.desc}`} style={{
    padding:"28px 16px 22px",
    border:`1.5px solid ${selected ? C.green : C.border}`,
    borderRadius:10,
    background: selected ? C.greenLight : C.bgCard,
    cursor:"pointer", display:"flex", flexDirection:"column",
    alignItems:"center", gap:14,
    transform: selected ? "translateY(-3px)" : "none",
    boxShadow: selected ? `0 8px 24px rgba(92,122,79,0.14)` : "0 1px 3px rgba(0,0,0,0.04)",
    transition:"all 0.2s ease",
  }}>
    <HangerSVG color={selected ? C.green : C.textMuted} size={52} />
    <div style={{ textAlign:"center" }}>
      <div style={{ fontFamily:"Cormorant Garamond, serif", fontSize:17, fontWeight:600, color: selected ? C.green : C.text, marginBottom:4 }}>
        {item.label}
      </div>
      <div style={{ fontSize:11, color:C.textMuted, letterSpacing:"0.04em" }}>{item.desc}</div>
    </div>
    <span aria-hidden="true" style={{ fontSize:18, opacity: selected ? 1 : 0.3 }}>{VIBE_DECOR[item.id]}</span>
  </button>
);

const OnboardingScreen = ({ onContinue }) => {
  const [vibe, setVibe] = useState(null);
  const [expr, setExpr] = useState(null);
  const ready = vibe && expr;
  return (
    <main style={{ minHeight:"100vh", background:C.bg, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"60px 24px" }}>
      <div style={{ textAlign:"center", marginBottom:52 }}>
        <Leaf size={28} color={C.green} style={{ marginBottom:14 }} aria-hidden="true" />
        <h1 style={{ fontFamily:"Cormorant Garamond, serif", fontSize:50, fontWeight:400, color:C.text, letterSpacing:"-0.5px", lineHeight:1 }}>
          Femme 2 Masc
        </h1>
        <p style={{ marginTop:10, color:C.textMuted, fontSize:11, letterSpacing:"0.18em", textTransform:"uppercase" }}>
          Earth-Forward Fashion
        </p>
      </div>

      <div style={{ maxWidth:540, textAlign:"center", marginBottom:60 }}>
        <h2 style={{ fontFamily:"Cormorant Garamond, serif", fontSize:44, fontWeight:300, lineHeight:1.15, color:C.text }}>
          Wear what the earth<br /><em style={{ fontStyle:"italic", fontWeight:400 }}>actually made.</em>
        </h2>
        <p style={{ marginTop:20, color:C.textSub, fontSize:15, lineHeight:1.85 }}>
          Curated from linen, silk, organic cotton, hemp &amp; wool — slow fashion for every identity.
        </p>
      </div>

      <div role="group" aria-labelledby="occasion-label" style={{ width:"100%", maxWidth:720, marginBottom:52 }}>
        <p id="occasion-label" style={{ fontSize:11, letterSpacing:"0.2em", textTransform:"uppercase", color:C.textMuted, textAlign:"center", marginBottom:22, fontWeight:600 }}>
          What's the occasion?
        </p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16 }}>
          {VIBES.map(v => <VibeCard key={v.id} item={v} selected={vibe===v.id} onClick={() => setVibe(v.id)} />)}
        </div>
      </div>

      <div role="group" aria-labelledby="expression-label" style={{ marginBottom:52, textAlign:"center" }}>
        <p id="expression-label" style={{ fontSize:11, letterSpacing:"0.2em", textTransform:"uppercase", color:C.textMuted, marginBottom:20, fontWeight:600 }}>
          How do you move through the world?
        </p>
        <div style={{ display:"flex", gap:12, justifyContent:"center" }}>
          {[{id:"feminine",label:"Feminine"},{id:"masculine",label:"Masculine"},{id:"mixIt",label:"Mix It"}].map(e => (
            <button key={e.id} onClick={() => setExpr(e.id)} aria-pressed={expr===e.id} style={{
              padding:"11px 30px", borderRadius:40,
              border:`1.5px solid ${expr===e.id ? C.green : C.border}`,
              background: expr===e.id ? C.green : "transparent",
              color: expr===e.id ? "#fff" : C.text,
              fontSize:15, cursor:"pointer", transition:"all 0.2s ease",
            }}>{e.label}</button>
          ))}
        </div>
      </div>

      <button
        onClick={() => ready && onContinue(vibe, expr)}
        disabled={!ready}
        aria-disabled={!ready}
        aria-describedby={!ready ? "curation-hint" : undefined}
        style={{
          display:"flex", alignItems:"center", gap:10,
          padding:"15px 44px", background: ready ? C.green : C.border,
          color:"#fff", border:"none", borderRadius:4,
          fontSize:16, fontWeight:600, letterSpacing:"0.04em",
          cursor: ready ? "pointer" : "not-allowed", opacity: ready ? 1 : 0.7,
          transition:"all 0.2s ease",
        }}
      >
        View Your Curation <ChevronRight size={18} aria-hidden="true" />
      </button>
      {!ready && (
        <span id="curation-hint" className="sr-only">
          Select an occasion and an expression to continue.
        </span>
      )}

      <p style={{ marginTop:22, fontSize:13, color:C.textMuted }}>
        All pieces: 75%+ natural fiber. Zero compromise.
      </p>
    </main>
  );
};

// ═══════════════════════════════════════════════════════════════════
// FILTER SIDEBAR
// ═══════════════════════════════════════════════════════════════════
const FilterSection = ({ title, children }) => (
  <div role="group" aria-label={title} style={{ marginBottom:26 }}>
    <p style={{ fontSize:11, letterSpacing:"0.16em", textTransform:"uppercase", color:C.textMuted, marginBottom:12, fontWeight:600 }}>
      {title}
    </p>
    {children}
  </div>
);

const SizeChip = ({ label, selected, onClick }) => (
  <button onClick={onClick} aria-pressed={selected} style={{
    padding:"5px 10px", border:`1px solid ${selected ? C.green : C.border}`,
    borderRadius:4, background: selected ? C.greenLight : "transparent",
    color: selected ? C.green : C.textSub,
    fontSize:13, fontWeight: selected ? 600 : 400, cursor:"pointer",
  }}>{label}</button>
);

const FilterSidebar = ({ filters, onFilterChange }) => {
  const toggle = (key, val) =>
    onFilterChange(prev => ({ ...prev, [key]: prev[key]===val ? null : val }));
  const reset = () =>
    onFilterChange({ shirtSize:null, pantSize:null, color:null, fabric:null, maxPrice:700 });

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:28 }}>
        <h3 style={{ fontSize:12, letterSpacing:"0.2em", textTransform:"uppercase", color:C.text, fontWeight:600 }}>Refine</h3>
        <button onClick={reset} aria-label="Clear all filters" style={{ background:"none", border:"none", fontSize:12, color:C.textSub, cursor:"pointer", textDecoration:"underline" }}>
          Clear all
        </button>
      </div>
      <FilterSection title="Shirt Size">
        <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
          {SHIRT_SIZES.map(s => <SizeChip key={s} label={s} selected={filters.shirtSize===s} onClick={() => toggle("shirtSize",s)} />)}
        </div>
      </FilterSection>

      <FilterSection title="Pant Size">
        <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
          {PANT_SIZES.map(s => <SizeChip key={s} label={s} selected={filters.pantSize===s} onClick={() => toggle("pantSize",s)} />)}
        </div>
      </FilterSection>

      <FilterSection title="Color">
        <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
          {COLORS.map(c => (
            <button key={c} onClick={() => toggle("color",c)} aria-pressed={filters.color===c} aria-label={`Color: ${c}`} style={{
              padding:"4px 11px", border:`1px solid ${filters.color===c ? C.terra : C.border}`,
              borderRadius:20, background: filters.color===c ? C.terraLight : "transparent",
              color: filters.color===c ? C.terra : C.textSub, fontSize:12, cursor:"pointer",
            }}>{
             c
            }</button>
          ))}</div>
      </FilterSection>

      <FilterSection title="Fabric">
        <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
          {FABRICS.map(f => (
            <button key={f} onClick={() => toggle("fabric",f)} aria-pressed={filters.fabric===f} aria-label={`Fabric: ${f}`} style={{
              padding:"5px 10px", border:`1px solid ${filters.fabric===f ? C.green : C.border}`,
              borderRadius:4, background: filters.fabric===f ? C.greenLight : "transparent",
              color: filters.fabric===f ? C.green : C.textSub,
              fontSize:13, fontWeight: filters.fabric===f ? 600 : 400, cursor:"pointer",
            }}>{f}</button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Max Price">
        <label htmlFor="max-price" className="sr-only">Maximum price in US dollars</label>
        <input
          id="max-price"
          type="range"
          min={0}
          max={700}
          step={5}
          value={filters.maxPrice ?? 700}
          onChange={(e) => onFilterChange(prev => ({ ...prev, maxPrice: Number(e.target.value) }))}
          aria-valuetext={`$${filters.maxPrice ?? 700}`}
        />
        <div aria-hidden="true" style={{ display:"flex", justifyContent:"space-between", marginTop:8, fontSize:13, color:C.textSub }}>
          <span>$0</span>
          <span style={{ fontWeight:600, color:C.text }}>Up to ${filters.maxPrice ?? 700}</span>
        </div>
      </FilterSection>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════
// PRODUCT CARD
// ═══════════════════════════════════════════════════════════════════
const ProductCard = ({ item, saved, inCart, onSave, onAdd }) => (
  <article style={{ background:C.bgCard, border:`1px solid ${C.borderLight}`, borderRadius:10, overflow:"hidden", display:"flex", flexDirection:"column" }}>
    <div style={{ position:"relative", aspectRatio:"3/4", background:getItemBg(item.color), display:"flex", alignItems:"center", justifyContent:"center" }}>
      <HangerSVG color={getHangerColor(item.color)} size={64} />
      <button
        onClick={() => onSave(item.id)}
        aria-pressed={saved}
        aria-label={saved ? `Remove ${item.name} from saved` : `Save ${item.name}`}
        style={{ position:"absolute", top:10, right:10, background:C.bgCard, border:"none", borderRadius:"50%", width:32, height:32, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}
      >
        <Heart size={16} color={saved ? C.terra : C.textSub} fill={saved ? C.terra : "none"} aria-hidden="true" />
      </button>
    </div>
    <div style={{ padding:"14px 16px 16px", display:"flex", flexDirection:"column", gap:6, flex:1 }}>
      <span style={{ fontSize:11, letterSpacing:"0.1em", textTransform:"uppercase", color:C.textMuted, fontWeight:600 }}>{item.brand}</span>
      <h3 style={{ fontFamily:"Cormorant Garamond, serif", fontSize:19, fontWeight:600, color:C.text, lineHeight:1.2 }}>{item.name}</h3>
      <span style={{ fontSize:13, color:C.textSub }}>{item.fabric} · {item.color}</span>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginTop:"auto", paddingTop:10 }}>
        <span style={{ fontSize:18, fontWeight:600, color:C.text }}>${item.price}</span>
        <a href={item.link} target="_blank" rel="noopener noreferrer" style={{ fontSize:12, color:C.green, display:"flex", alignItems:"center", gap:3 }}>
          Brand <ExternalLink size={12} aria-hidden="true" />
        </a>
      </div>
      <button
        onClick={() => onAdd(item)}
        disabled={inCart}
        style={{ marginTop:8, padding:"9px 0", background: inCart ? C.greenLight : C.green, color: inCart ? C.green : "#fff", border:"none", borderRadius:4, fontSize:14, fontWeight:600, cursor: inCart ? "default" : "pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}
      >
        {inCart ? <><Check size={15} aria-hidden="true" /> In Bag</> : "Add to Bag"}
      </button>
    </div>
  </article>
);

// ═══════════════════════════════════════════════════════════════════
// BROWSE SCREEN
// ═══════════════════════════════════════════════════════════════════
const BrowseScreen = ({ prefs, filters, onFilterChange, saved, cart, onSave, onAdd }) => {
  const results = useMemo(() => CATALOG.filter(p => {
    if (prefs.vibe && p.vibe !== prefs.vibe) return false;
    if (prefs.expr && !p.expression.includes(prefs.expr)) return false;
    if (filters.shirtSize && !p.shirtSizes.includes(filters.shirtSize)) return false;
    if (filters.pantSize && !p.pantSizes.includes(filters.pantSize)) return false;
    if (filters.color && p.color !== filters.color) return false;
    if (filters.fabric && p.fabric !== filters.fabric) return false;
    if (filters.maxPrice != null && p.price > filters.maxPrice) return false;
    return true;
  }), [prefs, filters]);

  return (
    <main style={{ maxWidth:1280, margin:"0 auto", padding:"96px 32px 64px", display:"grid", gridTemplateColumns:"240px 1fr", gap:40 }}>
      <aside aria-label="Filters">
        <FilterSidebar filters={filters} onFilterChange={onFilterChange} />
      </aside>
      <section aria-label="Products">
        <div style={{ marginBottom:24 }}>
          <h1 style={{ fontFamily:"Cormorant Garamond, serif", fontSize:34, fontWeight:400, color:C.text }}>
            {VIBE_LABELS[prefs.vibe] || "All"} · {EXPR_LABELS[prefs.expr] || "Everyone"}
          </h1>
          <p aria-live="polite" style={{ fontSize:14, color:C.textSub, marginTop:4 }}>{results.length} pieces</p>
        </div>
        {results.length === 0 ? (
          <p style={{ color:C.textSub, fontSize:15 }}>No pieces match these filters. Try clearing a few.</p>
        ) : (
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:20 }}>
            {results.map(item => (
              <ProductCard key={item.id} item={item} saved={saved.includes(item.id)} inCart={cart.some(c => c.id===item.id)} onSave={onSave} onAdd={onAdd} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

// ═══════════════════════════════════════════════════════════════════
// CART SCREEN
// ═══════════════════════════════════════════════════════════════════
const CartScreen = ({ cart, onRemove, onBrowse }) => {
  const total = cart.reduce((s, i) => s + i.price, 0);
  return (
    <main style={{ maxWidth:760, margin:"0 auto", padding:"96px 32px 64px" }}>
      <h1 style={{ fontFamily:"Cormorant Garamond, serif", fontSize:38, fontWeight:400, color:C.text, marginBottom:24 }}>Your Bag</h1>
      {cart.length === 0 ? (
        <div style={{ textAlign:"center", padding:"60px 0" }}>
          <p style={{ color:C.textSub, fontSize:16, marginBottom:20 }}>Your bag is empty.</p>
          <button onClick={onBrowse} style={{ padding:"12px 32px", background:C.green, color:"#fff", border:"none", borderRadius:4, fontSize:15, fontWeight:600, cursor:"pointer" }}>Browse pieces</button>
        </div>
      ) : (
        <>
          <ul style={{ listStyle:"none", display:"flex", flexDirection:"column", gap:12 }}>
            {cart.map(item => (
              <li key={item.id} style={{ display:"flex", alignItems:"center", gap:16, background:C.bgCard, border:`1px solid ${C.borderLight}`, borderRadius:8, padding:12 }}>
                <div style={{ width:56, height:72, borderRadius:6, background:getItemBg(item.color), flexShrink:0 }} />
                <div style={{ flex:1 }}>
                  <p style={{ fontSize:11, letterSpacing:"0.08em", textTransform:"uppercase", color:C.textMuted, fontWeight:600 }}>{item.brand}</p>
                  <p style={{ fontFamily:"Cormorant Garamond, serif", fontSize:18, color:C.text }}>{item.name}</p>
                  <p style={{ fontSize:13, color:C.textSub }}>{item.fabric}</p>
                </div>
                <span style={{ fontSize:16, fontWeight:600, color:C.text }}>${item.price}</span>
                <button onClick={() => onRemove(item.id)} aria-label={`Remove ${item.name} from bag`} style={{ background:"none", border:"none", cursor:"pointer", color:C.textSub, padding:6 }}>
                  <Trash2 size={18} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:24, paddingTop:20, borderTop:`1px solid ${C.border}` }}>
            <span style={{ fontSize:14, color:C.textSub }}>Total</span>
            <span style={{ fontSize:24, fontWeight:600, color:C.text }}>${total}</span>
          </div>
        </>
      )}
    </main>
  );
};

// ═══════════════════════════════════════════════════════════════════
// GATED / PREMIUM SCREENS
// ═══════════════════════════════════════════════════════════════════
const PremiumScreen = ({ title, blurb, userTier, onUpgrade }) => (
  <main style={{ maxWidth:640, margin:"0 auto", padding:"120px 32px", textAlign:"center" }}>
    <Leaf size={28} color={C.green} aria-hidden="true" style={{ marginBottom:16 }} />
    <h1 style={{ fontFamily:"Cormorant Garamond, serif", fontSize:40, fontWeight:400, color:C.text }}>{title}</h1>
    <p style={{ color:C.textSub, fontSize:16, lineHeight:1.8, margin:"16px auto 32px", maxWidth:480 }}>{blurb}</p>
    {userTier === "free" ? (
      <button onClick={onUpgrade} style={{ padding:"14px 40px", background:C.terra, color:"#fff", border:"none", borderRadius:4, fontSize:15, fontWeight:600, cursor:"pointer" }}>
        ✦ Become a Root Member
      </button>
    ) : (
      <p style={{ color:C.green, fontSize:15, fontWeight:600 }}>✦ Unlocked for Root Members — coming soon.</p>
    )}
  </main>
);

// ═══════════════════════════════════════════════════════════════════
// APP
// ═══════════════════════════════════════════════════════════════════
export default function App() {
  const [prefs, setPrefs] = useState(null);
  const [screen, setScreen] = useState("browse");
  const [filters, setFilters] = useState({ shirtSize:null, pantSize:null, color:null, fabric:null, maxPrice:700 });
  const [saved, setSaved] = useState([]);
  const [cart, setCart] = useState([]);
  const [userTier, setUserTier] = useState("free");

  const toggleSave = (id) => setSaved(s => s.includes(id) ? s.filter(x => x!==id) : [...s, id]);
  const addToCart = (item) => setCart(c => c.some(x => x.id===item.id) ? c : [...c, item]);
  const removeFromCart = (id) => setCart(c => c.filter(x => x.id!==id));
  const goPremium = (s) => setScreen(userTier === "free" ? "outfit" : s); // gate handled in screen

  if (!prefs) {
    return (
      <>
        <GlobalStyles />
        <OnboardingScreen onContinue={(vibe, expr) => { setPrefs({ vibe, expr }); setScreen("browse"); }} />
      </>
    );
  }

  return (
    <>
      <GlobalStyles />
      <Nav
        screen={screen}
        cart={cart}
        userTier={userTier}
        onGoCart={() => setScreen("cart")}
        onGoBrowse={() => setScreen("browse")}
        onGoOutfit={() => setScreen("outfit")}
        onGoBooking={() => setScreen("booking")}
      />
      {screen === "browse" && (
        <BrowseScreen prefs={prefs} filters={filters} onFilterChange={setFilters} saved={saved} cart={cart} onSave={toggleSave} onAdd={addToCart} />
      )}
      {screen === "cart" && (
        <CartScreen cart={cart} onRemove={removeFromCart} onBrowse={() => setScreen("browse")} />
      )}
      {screen === "outfit" && (
        <PremiumScreen title="Outfit Studio" blurb="Build complete head-to-toe looks from your curation — mix fabrics, save outfits, and shop the whole set in one tap." userTier={userTier} onUpgrade={() => setUserTier("premium")} />
      )}
      {screen === "booking" && (
        <PremiumScreen title="Book a Stylist" blurb="One-on-one sessions with a sustainable-fashion stylist who builds a capsule wardrobe around your body, values, and budget." userTier={userTier} onUpgrade={() => setUserTier("premium")} />
      )}
    </>
  );
}