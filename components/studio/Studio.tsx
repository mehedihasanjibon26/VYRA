"use client";

/* eslint-disable @next/next/no-img-element */

import {
  Accessibility,
  Backpack,
  Check,
  ChevronDown,
  CircleDot,
  Cloud,
  Dumbbell,
  Gem,
  Grid2X2,
  Heart,
  Moon,
  MoreHorizontal,
  Palette,
  Pencil,
  PersonStanding,
  Plus,
  Redo2,
  RotateCcw,
  Scissors,
  Shirt,
  ShoppingBag,
  ShoppingCart,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  Undo2,
  UserRound,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { BACKGROUND_SRC, GRADES, LOOKS, type LookCategory, type PieceGroup } from "@/lib/studio/assets";
import { useStudioStore, type Framing } from "@/store/studio";

type SceneStyle = React.CSSProperties & {
  "--s": number;
  "--bx": string;
  "--by": string;
  "--mx": string;
  "--real": string;
  "--grade": string;
};

const categoryOptions: { label: string; value: "all" | LookCategory; icon: typeof Grid2X2 }[] = [
  { label: "All", value: "all", icon: Grid2X2 },
  { label: "Everyday", value: "everyday", icon: Shirt },
  { label: "Athletic", value: "athletic", icon: Dumbbell },
  { label: "Sleep", value: "sleep", icon: Moon },
  { label: "Formal", value: "formal", icon: Gem },
  { label: "Party", value: "party", icon: Sparkles },
  { label: "Street", value: "street", icon: Backpack },
];

const sideOptions = [
  { label: "Face", icon: UserRound },
  { label: "Hair", icon: Scissors },
  { label: "Makeup", icon: Palette },
  { label: "Body", icon: Accessibility },
  { label: "Outfits", icon: Shirt },
  { label: "Accessories", icon: Backpack },
  { label: "Tattoos", icon: CircleDot },
  { label: "Details", icon: SlidersHorizontal },
];

const tabs = ["DNA", "BODY", "STYLE", "PERSONALITY", "STORY"] as const;
const pieceGroups: { key: PieceGroup; label: string }[] = [
  { key: "tops", label: "TOPS" },
  { key: "bottoms", label: "BOTTOMS" },
  { key: "full", label: "FULL BODY" },
  { key: "shoes", label: "SHOES" },
  { key: "acc", label: "ACCESSORIES" },
];

type FigureLayer = {
  index: number;
  token: number;
};

function Crop({ src, size, className = "", filter = "none" }: { src: string; size: number; className?: string; filter?: string }) {
  const k = size / 360;
  return (
    <span
      className={`face-crop ${className}`}
      aria-hidden="true"
      style={{
        backgroundImage: `url(${src})`,
        backgroundSize: `${1360 * k}px ${2048 * k}px`,
        backgroundPosition: `${-500 * k}px ${-46 * k}px`,
        filter,
      }}
    />
  );
}

function realismFilter(value: number) {
  const k = Math.max(0, (80 - value) / 80);
  return `saturate(${1 + k * 0.9}) contrast(${1 + k * 0.25}) blur(${k * 1.4}px) brightness(${1 + k * 0.05})`;
}

function backgroundRealismFilter(value: number) {
  const k = Math.max(0, (80 - value) / 80);
  return `blur(${k * 5}px) saturate(${1 + k * 0.5})`;
}

export function Studio() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);
  const [scale, setScale] = useState(1);
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("STYLE");
  const [activeSide, setActiveSide] = useState("Outfits");
  const [activeCategory, setActiveCategory] = useState<"all" | LookCategory>("all");
  const currentLook = useStudioStore((state) => state.look);
  const grade = useStudioStore((state) => state.grade);
  const realism = useStudioStore((state) => state.real);
  const height = useStudioStore((state) => state.height);
  const build = useStudioStore((state) => state.build);
  const framing = useStudioStore((state) => state.framing);
  const canUndo = useStudioStore((state) => state.past.length > 0);
  const canRedo = useStudioStore((state) => state.future.length > 0);
  const preview = useStudioStore((state) => state.preview);
  const commit = useStudioStore((state) => state.commit);
  const undo = useStudioStore((state) => state.undo);
  const redo = useStudioStore((state) => state.redo);
  const reset = useStudioStore((state) => state.reset);
  const [requestedLook, setRequestedLook] = useState(0);
  const [figureLayers, setFigureLayers] = useState<FigureLayer[]>([{ index: 0, token: 0 }]);
  const [scanKey, setScanKey] = useState(0);
  const [favorites, setFavorites] = useState<Set<number>>(() => new Set());
  const [cart, setCart] = useState<Set<string>>(() => new Set());
  const [openGroup, setOpenGroup] = useState<PieceGroup | null>(null);
  const [moreOpen, setMoreOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [gradeWindow, setGradeWindow] = useState(0);
  const [gradeWindowMoving, setGradeWindowMoving] = useState(false);
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [toast, setToast] = useState("");
  const swapTokenRef = useRef(0);

  const look = LOOKS[currentLook];
  const visibleLooks = LOOKS.filter(
    (item) => activeCategory === "all" || item.category === activeCategory,
  );

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const updateScale = () => {
      setScale(Math.min(window.innerWidth / 1600, window.innerHeight / 900));
    };

    const updateParallax = (event: PointerEvent) => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      scene.style.setProperty("--bx", `${-x * 22}px`);
      scene.style.setProperty("--by", `${-y * 12}px`);
      scene.style.setProperty("--mx", `${x * 10}px`);
    };

    updateScale();
    window.addEventListener("resize", updateScale);
    window.addEventListener("pointermove", updateParallax);

    return () => {
      window.removeEventListener("resize", updateScale);
      window.removeEventListener("pointermove", updateParallax);
    };
  }, []);

  useEffect(() => {
    for (const item of LOOKS) {
      const image = new Image();
      image.decoding = "async";
      image.src = item.stageSrc;
      void image.decode?.().catch(() => undefined);
    }
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(""), 1800);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  useEffect(() => {
    if (editingName) {
      nameRef.current?.focus();
      document.execCommand("selectAll", false);
    }
  }, [editingName]);

  useEffect(() => {
    setRequestedLook(currentLook);
  }, [currentLook]);

  useEffect(() => {
    if (!gradeWindowMoving) return;
    const timeout = window.setTimeout(() => setGradeWindowMoving(false), 350);
    return () => window.clearTimeout(timeout);
  }, [gradeWindowMoving]);

  const sceneStyle: SceneStyle = {
    "--s": scale,
    "--bx": "0px",
    "--by": "0px",
    "--mx": "0px",
    "--real": realismFilter(realism),
    "--grade": GRADES[grade].modelFilter,
  };

  const showLook = useCallback(async (index: number, shouldCommit = true) => {
    const token = swapTokenRef.current + 1;
    swapTokenRef.current = token;
    setRequestedLook(index);
    const latestLayer = figureLayers[figureLayers.length - 1];
    if (index === currentLook && latestLayer?.index === index) {
      if (figureLayers.length > 1) setFigureLayers([{ index, token: 0 }]);
      return;
    }
    const image = new Image();
    image.decoding = "async";
    image.src = LOOKS[index].stageSrc;
    try {
      await image.decode();
    } catch {
      if (token === swapTokenRef.current) setRequestedLook(currentLook);
      return;
    }
    if (token !== swapTokenRef.current) return;
    if (shouldCommit) commit({ look: index });
    setOpenGroup(null);
    setScanKey((key) => key + 1);
    setFigureLayers((layers) => [...layers, { index, token }]);
  }, [commit, currentLook, figureLayers]);

  const chooseLook = (index: number) => {
    void showLook(index);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.isContentEditable || target?.tagName === "INPUT" || target?.tagName === "TEXTAREA") return;

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "z") {
        event.preventDefault();
        const next = event.shiftKey ? redo() : undo();
        if (next && next.look !== currentLook) void showLook(next.look, false);
        return;
      }

      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        const delta = event.key === "ArrowRight" ? 1 : -1;
        const nextIndex = (currentLook + delta + LOOKS.length) % LOOKS.length;
        void showLook(nextIndex);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [currentLook, redo, showLook, undo]);

  const finishFigureSwap = (token: number, index: number) => {
    if (token === swapTokenRef.current) {
      setFigureLayers([{ index, token }]);
    } else {
      setFigureLayers((layers) => layers.filter((layer) => layer.token !== token));
    }
  };

  const cycleFraming = () => {
    const order: Framing[] = ["full", "mid", "portrait"];
    const next = order[(order.indexOf(framing) + 1) % order.length];
    commit({ framing: next });
  };

  const toggleCart = (group: PieceGroup, pieceIndex: number) => {
    const key = `${currentLook}-${group}-${pieceIndex}`;
    setCart((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else {
        next.add(key);
        setToast("Added to cart");
      }
      return next;
    });
  };

  const showToast = (message: string) => {
    setToast(message);
    setMoreOpen(false);
  };

  return (
    <main id="scene" ref={sceneRef} style={sceneStyle} aria-label="VYRA studio">
      <div id="grade" style={{ filter: [GRADES[grade].modelFilter, backgroundRealismFilter(realism)].filter((filter) => filter !== "none").join(" ") || "none" }}>
        <div id="bg" style={{ backgroundImage: `url(${BACKGROUND_SRC})` }} aria-hidden="true" />
        <div id="tint" style={{ background: GRADES[grade].tint }} aria-hidden="true" />
      </div>
      <div id="vignette" aria-hidden="true" />
      <div id="stage">
        <div className="brand-lockup" aria-label="VYRA Create a VYRA">
          <span className="brand-word">VYRA</span>
          <span className="brand-subtitle">CREATE A VYRA</span>
        </div>

        <nav id="tabs" className="glass" aria-label="Studio sections">
          <span
            id="tabInd"
            className="pill-on"
            style={{ left: `${4 + tabs.indexOf(activeTab) * 142.4}px` }}
            aria-hidden="true"
          />
          {tabs.map((tab) => (
            <button
              className={activeTab === tab ? "active" : ""}
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </nav>

        <div className="top-actions" aria-label="Studio actions">
          <button className="icon-button glass" type="button" aria-label="Cart">
            <ShoppingCart size={22} strokeWidth={1.8} />
            <span className={`badge ${cart.size ? "has-count" : ""}`}>{cart.size}</span>
          </button>
          <button
            className={`icon-button glass ${favorites.has(currentLook) ? "is-favorite" : ""}`}
            type="button"
            aria-label="Favorite current look"
            onClick={() =>
              setFavorites((current) => {
                const next = new Set(current);
                if (next.has(currentLook)) next.delete(currentLook);
                else next.add(currentLook);
                return next;
              })
            }
          >
            <Heart size={22} strokeWidth={1.8} fill={favorites.has(currentLook) ? "currentColor" : "none"} />
            <span className={`badge ${favorites.size ? "has-count" : ""}`}>{favorites.size}</span>
          </button>
          <button
            className="icon-button glass"
            type="button"
            aria-label="Toggle library"
            onClick={() => setLibraryOpen((open) => !open)}
          >
            <ShoppingBag size={22} strokeWidth={1.8} />
            <span className="badge">0</span>
          </button>
          <button
            className="icon-button glass"
            type="button"
            aria-label="More actions"
            onClick={() => setMoreOpen((open) => !open)}
          >
            <MoreHorizontal size={22} strokeWidth={1.8} />
          </button>
          <div className={`more-menu glass ${moreOpen ? "open" : ""}`}>
            {[
              ["Share look", "Share link copied"],
              ["Export render", "Exported 4K render"],
              ["Duplicate", "Duplicated as new VYRA"],
              ["Settings", "Settings saved"],
            ].map(([label, message]) => (
              <button key={label} type="button" onClick={() => showToast(message)}>
                {label}
              </button>
            ))}
          </div>
        </div>

        <section id="profile" className="glass" aria-label="Character profile">
          <Crop src={look.stageSrc} size={98} className="avatar" />
          <div className="profile-copy">
            <div className="name-row">
              <span
                ref={nameRef}
                className={`profile-name ${editingName ? "editing" : ""}`}
                contentEditable={editingName}
                suppressContentEditableWarning
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    setEditingName(false);
                    showToast("Name updated");
                  }
                }}
              >
                Han Seo-yeon
              </span>
              <button
                className="round-button"
                type="button"
                aria-label="Edit name"
                onClick={() => {
                  setEditingName((editing) => !editing);
                  if (editingName) showToast("Name updated");
                }}
              >
                <Pencil size={16} strokeWidth={1.8} />
              </button>
              <button className="round-button" type="button" aria-label="Shuffle identity">
                <Shuffle size={17} strokeWidth={1.8} />
              </button>
            </div>
            <div className="profile-meta">
              <span>23</span>
              <i aria-hidden="true" />
              <span>Seoul, KR</span>
              <i aria-hidden="true" />
              <span className="weather" title="Overcast · soft daylight">
                <Cloud size={17} strokeWidth={1.6} /> 14°C
              </span>
            </div>
          </div>
        </section>

        <aside id="side" className={`glass ${activeTab === "STYLE" ? "" : "is-hidden"}`} aria-label="Style menu">
          <span id="sideInd" className="pill-on" style={{ top: `${10 + sideOptions.findIndex((item) => item.label === activeSide) * 56}px` }} aria-hidden="true" />
          {sideOptions.map(({ label, icon: Icon }) => (
            <button
              className={activeSide === label ? "active" : ""}
              key={label}
              type="button"
              onClick={() => {
                setActiveSide(label);
                if (label === "Outfits") setActiveTab("STYLE");
              }}
            >
              <Icon size={22} strokeWidth={1.7} />
              <span>{label}</span>
            </button>
          ))}
        </aside>

        <button id="rand" className={`glass ${activeTab === "STYLE" ? "" : "is-hidden"}`} type="button">
          <Shuffle size={20} strokeWidth={1.8} />
          <span>Randomize VYRA</span>
        </button>

        <section id="panel" className="glass" aria-label="Studio controls">
          <div className={`panel-view ${activeTab === "STYLE" ? "active" : ""}`}>
            <div className="view-header">
              <h2>OUTFITS</h2>
              <span>{visibleLooks.length} {visibleLooks.length === 1 ? "look" : "looks"}</span>
            </div>
            <div className="category-row">
              {categoryOptions.map(({ label, value, icon: Icon }) => (
                <button
                  className={activeCategory === value ? "active" : ""}
                  key={value}
                  type="button"
                  aria-pressed={activeCategory === value}
                  onClick={() => setActiveCategory(value)}
                >
                  <span className="category-icon"><Icon size={23} strokeWidth={1.6} /></span>
                  <span>{label}</span>
                </button>
              ))}
            </div>
            <div className="look-grid">
              {visibleLooks.map((item) => {
                const index = LOOKS.indexOf(item);
                return (
                  <button
                    className={`look-card ${requestedLook === index ? "active" : ""}`}
                    key={`${activeCategory}-${item.name}`}
                    style={{ "--stagger": `${Math.max(0, visibleLooks.indexOf(item)) * 45}ms` } as React.CSSProperties}
                    type="button"
                    aria-pressed={requestedLook === index}
                    onClick={() => chooseLook(index)}
                    onDoubleClick={() =>
                      setFavorites((current) => {
                        const next = new Set(current);
                        if (next.has(index)) next.delete(index);
                        else next.add(index);
                        return next;
                      })
                    }
                  >
                    <span className="card-image"><img src={item.cardSrc} alt="" /></span>
                    <span className="look-name">{item.name}</span>
                    <span className={`card-heart ${favorites.has(index) ? "show" : ""}`}>
                      <Heart size={13} fill="currentColor" strokeWidth={1.5} />
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="accordion-list">
              {pieceGroups.map(({ key, label }) => {
                const pieces = look.pieces[key];
                const open = openGroup === key;
                return (
                  <div className={`accordion-row ${open ? "open" : ""}`} key={key}>
                    <button className="accordion-head" type="button" onClick={() => setOpenGroup(open ? null : key)}>
                      <span>{label} <small>· {pieces.length}</small></span>
                      <ChevronDown size={16} strokeWidth={1.8} />
                    </button>
                    <div className="accordion-body">
                      <div className="accordion-body-inner">
                        {pieces.length === 0 ? (
                          <span className="empty-piece">Nothing in this look</span>
                        ) : (
                          pieces.map((item, pieceIndex) => {
                            const cartKey = `${currentLook}-${key}-${pieceIndex}`;
                            const inCart = cart.has(cartKey);
                            return (
                              <div className="piece-line" key={item.name}>
                                <span><b>{item.name}</b><small>{item.color}</small></span>
                                <strong>${item.price}</strong>
                                <button className={inCart ? "added" : ""} type="button" aria-label={`${inCart ? "Remove" : "Add"} ${item.name}`} onClick={() => toggleCart(key, pieceIndex)}>
                                  {inCart ? <Check size={15} /> : <Plus size={15} />}
                                </button>
                              </div>
                            );
                          })
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className={`panel-placeholder ${activeTab !== "STYLE" ? "active" : ""}`}>
            <div className="view-header"><h2>{activeTab}</h2><span>foundation view</span></div>
            <p>Controls for this view arrive in the approved interaction phase.</p>
          </div>
        </section>

        <section id="ctrl" className="glass" aria-label="Character controls">
          <button type="button" disabled={!canUndo} aria-label="Undo" onClick={() => { const next = undo(); if (next && next.look !== currentLook) void showLook(next.look, false); }}><Undo2 size={17} /><span>Undo</span></button>
          <button type="button" disabled={!canRedo} aria-label="Redo" onClick={() => { const next = redo(); if (next && next.look !== currentLook) void showLook(next.look, false); }}><Redo2 size={17} /><span>Redo</span></button>
          <button type="button" className="pose" aria-label="Pose" onClick={cycleFraming}><PersonStanding size={17} /><span>{framing === "full" ? "Full" : framing === "mid" ? "Mid" : "Portrait"}</span></button>
          <button type="button" aria-label="Reset" onClick={() => { const next = reset(); if (next.look !== currentLook) void showLook(next.look, false); showToast("Reset to default"); }}><RotateCcw size={17} /><span>Reset</span></button>
        </section>

        <section id="real" className="glass" aria-label="Realism control">
          <div className="control-title"><span>Realism</span><b>{realism}%</b></div>
          <input type="range" min="0" max="100" value={realism} onChange={(event) => preview({ real: Number(event.target.value) })} onPointerUp={(event) => commit({ real: Number((event.target as HTMLInputElement).value) })} onPointerCancel={(event) => commit({ real: Number((event.target as HTMLInputElement).value) })} onKeyUp={(event) => commit({ real: Number((event.target as HTMLInputElement).value) })} style={{ "--p": `${realism}%` } as React.CSSProperties} aria-label="Realism" />
          <div className="range-labels"><span>Stylized</span><span>Hyper Realistic</span></div>
        </section>

        <section id="filt" className="glass" aria-label="Filter control">
          <div className="filter-picker">
            <span>Filter</span>
            <button type="button" className="filter-button" onClick={() => setFilterOpen((open) => !open)}>
              {GRADES[grade].name}<ChevronDown size={15} className={filterOpen ? "rotated" : ""} />
            </button>
            <div className={`filter-list glass ${filterOpen ? "open" : ""}`}>
              {GRADES.map((item, index) => <button type="button" key={item.name} onClick={() => { commit({ grade: index }); setFilterOpen(false); }}>{item.name}</button>)}
            </div>
          </div>
          <div className={`filter-thumbs ${gradeWindowMoving ? "is-shifting" : ""}`}>
            {Array.from({ length: 5 }, (_, offset) => (gradeWindow + offset) % GRADES.length).map((index) => {
              const item = GRADES[index];
              return (
              <button className={`filter-thumb ${grade === index ? "active" : ""}`} type="button" key={item.name} onClick={() => commit({ grade: index })} aria-label={item.name}>
                <Crop src={look.stageSrc} size={64} filter={item.modelFilter} />
                <i style={{ background: item.tint }} />
              </button>
              );
            })}
            <button className="filter-next" type="button" aria-label="Next filter" onClick={() => { setGradeWindow((windowIndex) => (windowIndex + 1) % GRADES.length); setGradeWindowMoving(true); }}>›</button>
          </div>
        </section>

        <section id="save" className="glass" aria-label="Library save">
          <button type="button" onClick={() => setLibraryOpen(true)}>SAVE TO LIBRARY</button>
        </section>

        <section id="lib" className={`glass ${libraryOpen ? "open" : ""}`} aria-label="Library drawer">
          <div className="view-header"><h2>LIBRARY</h2><span>0 saved</span></div>
          <p>Save a look to start your library.</p>
        </section>

        <div className={`toast ${toast ? "show" : ""}`} role="status"><Check size={15} />{toast}</div>

        <div id="modelWrap" className={framing}>
          <div id="shadow" aria-hidden="true" />
          <div id="modelInner" style={{ "--height": 1 + ((height - 168) / 168) * 0.9, "--build": 1 + ((build - 50) / 50) * 0.07 } as React.CSSProperties}>
            <div id="breath">
              <div id="figs">
                {figureLayers.map((layer) => (
                  <div
                    className={`fig ${layer.token === swapTokenRef.current && layer.token !== 0 ? "in" : ""} ${layer.token !== swapTokenRef.current && figureLayers.length > 1 ? "out" : ""}`}
                    key={layer.token}
                    onAnimationEnd={() => finishFigureSwap(layer.token, layer.index)}
                  >
                    <img src={LOOKS[layer.index].stageSrc} alt={`${LOOKS[layer.index].name} look`} />
                  </div>
                ))}
              </div>
              <div id="scan" key={scanKey} className={scanKey > 0 ? "go" : ""} aria-hidden="true" />
              <div id="hotspots" aria-label="Current look pieces">
                {pieceGroups.map(({ key, label }) => {
                  const pieces = look.pieces[key];
                  if (pieces.length === 0) return null;
                  const firstPiece = pieces[0];
                  const positions: Record<PieceGroup, [number, number]> = {
                    tops: [60, 24],
                    full: [60, 38],
                    bottoms: [38, 47],
                    shoes: [40, 95],
                    acc: [56, 14],
                  };
                  const [left, top] = positions[key];
                  return (
                    <button className="hotspot" key={key} type="button" style={{ left: `${left}%`, top: `${top}%` }} onClick={() => setOpenGroup(key)} aria-label={`Open ${label}`}>
                      <span />
                      <b>{firstPiece.name} · {firstPiece.color} · ${firstPiece.price}</b>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
