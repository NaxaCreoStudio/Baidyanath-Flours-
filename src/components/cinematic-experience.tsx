"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Menu, X, Wheat } from "lucide-react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function GrainWorld({ active }: { active: boolean }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x17140f, 0.035);
    const camera = new THREE.PerspectiveCamera(38, el.clientWidth / el.clientHeight, 0.1, 100);
    camera.position.set(0, 0.15, 9);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    el.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffe4b5, 1.6));
    const key = new THREE.PointLight(0xffc36b, 110, 24);
    key.position.set(3, 4, 5); scene.add(key);
    const rim = new THREE.PointLight(0xff7a32, 70, 20);
    rim.position.set(-4, -1, -3); scene.add(rim);

    const group = new THREE.Group();
    scene.add(group);

    // Procedural premium flour sack: folded paper body, sealed top and label.
    const bodyGeo = new THREE.BoxGeometry(2.05, 3.05, 0.72, 8, 10, 4);
    const pos = bodyGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      const x = pos.getX(i);
      pos.setX(i, x * (1 - 0.055 * Math.max(0, y / 1.5)));
      pos.setZ(i, pos.getZ(i) + 0.035 * Math.sin(y * 4 + x * 3));
    }
    bodyGeo.computeVertexNormals();
    const sack = new THREE.Mesh(bodyGeo, new THREE.MeshStandardMaterial({ color: 0xd9b978, roughness: 0.78 }));
    group.add(sack);

    const label = new THREE.Mesh(new THREE.PlaneGeometry(1.84, 1.48), new THREE.MeshStandardMaterial({ color: 0x263c2e, roughness: 0.7 }));
    label.position.set(0, 0.15, 0.372); group.add(label);
    const goldLine = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.018), new THREE.MeshBasicMaterial({ color: 0xd9b46d }));
    goldLine.position.set(0, 0.78, 0.38); group.add(goldLine);
    const bottomLine = goldLine.clone(); bottomLine.position.y = -0.48; group.add(bottomLine);

    const medallion = new THREE.Mesh(new THREE.CircleGeometry(0.29, 48), new THREE.MeshStandardMaterial({ color: 0xd8b56e, metalness: 0.45, roughness: 0.38 }));
    medallion.position.set(0, 0.15, 0.39); group.add(medallion);
    const medallionInner = new THREE.Mesh(new THREE.CircleGeometry(0.235, 48), new THREE.MeshStandardMaterial({ color: 0x263c2e, roughness: 0.65 }));
    medallionInner.position.set(0, 0.15, 0.402); group.add(medallionInner);

    const top = new THREE.Mesh(new THREE.BoxGeometry(2.03, 0.16, 0.74), new THREE.MeshStandardMaterial({ color: 0xb68b4d, roughness: 0.8 }));
    top.position.y = 1.6; group.add(top);
    group.rotation.y = -0.24;
    group.rotation.x = 0.04;

function GrainWorld({ active }: { active: boolean }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x17140f, 0.025);

    const camera = new THREE.PerspectiveCamera(
      38,
      el.clientWidth / el.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.15, 9);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    el.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffe4b5, 1.5));

    const key = new THREE.PointLight(0xffc36b, 115, 25);
    key.position.set(3, 4, 5);
    scene.add(key);

    const rim = new THREE.PointLight(0xff7a32, 75, 22);
    rim.position.set(-4, -1, -3);
    scene.add(rim);

    const group = new THREE.Group();
    scene.add(group);

    const paper = new THREE.MeshStandardMaterial({
      color: 0xd9bd87,
      roughness: 0.83,
      metalness: 0,
    });

    const darkGreen = new THREE.MeshStandardMaterial({
      color: 0x263c2e,
      roughness: 0.65,
    });

    const gold = new THREE.MeshStandardMaterial({
      color: 0xd8b56e,
      metalness: 0.35,
      roughness: 0.4,
    });

    // Main sculpted flour sack
    const bodyGeo = new THREE.BoxGeometry(2.05, 3.05, 0.72, 8, 10, 4);
    const pos = bodyGeo.attributes.position;

    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      const x = pos.getX(i);

      pos.setX(i, x * (1 - 0.055 * Math.max(0, y / 1.5)));
      pos.setZ(i, pos.getZ(i) + 0.035 * Math.sin(y * 4 + x * 3));
    }

    bodyGeo.computeVertexNormals();

    const sack = new THREE.Mesh(bodyGeo, paper);
    group.add(sack);

    // Front label
    const label = new THREE.Mesh(
      new THREE.PlaneGeometry(1.84, 1.48),
      darkGreen
    );
    label.position.set(0, 0.15, 0.372);
    group.add(label);

    const medallion = new THREE.Mesh(
      new THREE.CircleGeometry(0.29, 48),
      gold
    );
    medallion.position.set(0, 0.15, 0.39);
    group.add(medallion);

    const inner = new THREE.Mesh(
      new THREE.CircleGeometry(0.235, 48),
      darkGreen
    );
    inner.position.set(0, 0.15, 0.402);
    group.add(inner);

    const line = new THREE.Mesh(
      new THREE.PlaneGeometry(1.5, 0.018),
      new THREE.MeshBasicMaterial({ color: 0xd9b46d })
    );
    line.position.set(0, 0.78, 0.38);
    group.add(line);

    const lowerLine = line.clone();
    lowerLine.position.y = -0.48;
    group.add(lowerLine);

    // Separate opening flaps
    const leftPivot = new THREE.Group();
    leftPivot.position.set(-0.5, 1.52, 0);
    group.add(leftPivot);

    const leftFlap = new THREE.Mesh(
      new THREE.BoxGeometry(1.05, 0.38, 0.72),
      new THREE.MeshStandardMaterial({
        color: 0xc8a66d,
        roughness: 0.8,
        side: THREE.DoubleSide,
      })
    );
    leftFlap.position.set(0.5, 0.16, 0);
    leftPivot.add(leftFlap);

    const rightPivot = new THREE.Group();
    rightPivot.position.set(0.5, 1.52, 0);
    group.add(rightPivot);

    const rightFlap = new THREE.Mesh(
      new THREE.BoxGeometry(1.05, 0.38, 0.72),
      new THREE.MeshStandardMaterial({
        color: 0xb58c54,
        roughness: 0.8,
        side: THREE.DoubleSide,
      })
    );
    rightFlap.position.set(-0.5, 0.16, 0);
    rightPivot.add(rightFlap);

    group.rotation.y = -0.24;
    group.rotation.x = 0.04;

    // Flour particles: compact at first, then expand into an explosion
    const count = window.innerWidth < 700 ? 2200 : 4200;

    const positions = new Float32Array(count * 3);
    const origins = new Float32Array(count * 3);
    const destinations = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const j = i * 3;

      origins[j] = (Math.random() - 0.5) * 0.55;
      origins[j + 1] = 1.65 + Math.random() * 0.3;
      origins[j + 2] = (Math.random() - 0.5) * 0.55;

      const angle = Math.random() * Math.PI * 2;
      const radius = 2 + Math.random() * 5;
      const height = (Math.random() - 0.5) * 7;

      destinations[j] = Math.cos(angle) * radius;
      destinations[j + 1] = height;
      destinations[j + 2] = Math.sin(angle) * radius * 0.65;

      positions[j] = origins[j];
      positions[j + 1] = origins[j + 1];
      positions[j + 2] = origins[j + 2];
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    const particleMat = new THREE.PointsMaterial({
      color: 0xf0d6a5,
      size: 0.035,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
      sizeAttenuation: true,
    });

    const dust = new THREE.Points(particleGeo, particleMat);
    scene.add(dust);

    let explosionProgress = 0;
    let targetRotation = 0;
    let frame = 0;

    // Scroll controls the opening and explosion
    const scrollAnimation = ScrollTrigger.create({
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: 1,
      onUpdate: (self) => {
        explosionProgress = self.progress;
      },
    });

    const onPointer = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      targetRotation =
        ((event.clientX - rect.left) / rect.width - 0.5) * 0.42;
    };

    el.addEventListener("pointermove", onPointer);

    const clock = new THREE.Clock();

    const animate = () => {
      frame = requestAnimationFrame(animate);

      const t = clock.getElapsedTime();
      const p = THREE.MathUtils.smoothstep(
        explosionProgress,
        0.12,
        0.85
      );

      // Product rotation and camera movement
      group.rotation.y +=
        (targetRotation - group.rotation.y) * 0.025;

      group.position.y = Math.sin(t * 0.7) * 0.055;
      group.rotation.z = Math.sin(t * 0.35) * 0.012;

      camera.position.z = 9 - p * 1.1;
      camera.position.y = 0.15 + p * 0.3;
      camera.lookAt(0, 0, 0);

      // Open the two package flaps
      leftPivot.rotation.z = -p * 1.25;
      rightPivot.rotation.z = p * 1.25;

      // Reveal the flour explosion
      const arr = particleGeo.attributes.position.array as Float32Array;

      for (let i = 0; i < count; i++) {
        const j = i * 3;

        arr[j] =
          origins[j] +
          (destinations[j] - origins[j]) * p;

        arr[j + 1] =
          origins[j + 1] +
          (destinations[j + 1] - origins[j + 1]) * p +
          Math.sin(t * 1.4 + i * 0.03) * 0.035;

        arr[j + 2] =
          origins[j + 2] +
          (destinations[j + 2] - origins[j + 2]) * p;
      }

      particleGeo.attributes.position.needsUpdate = true;
      particleMat.opacity = 0.8 - p * 0.15;
      dust.rotation.y = t * 0.035;

      renderer.render(scene, camera);
    };

    animate();

    const resize = () => {
      if (!el) return;

      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
    };

    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(frame);
      scrollAnimation.kill();

      window.removeEventListener("resize", resize);
      el.removeEventListener("pointermove", onPointer);

      bodyGeo.dispose();
      particleGeo.dispose();
      paper.dispose();
      darkGreen.dispose();
      gold.dispose();
      particleMat.dispose();

      renderer.dispose();

      if (renderer.domElement.parentNode === el) {
        el.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className={`grain-world ${active ? "is-active" : ""}`}
      ref={host}
      aria-label="Interactive 3D flour package with scroll-controlled opening and flour particles"
    />
  );
}


const products = [
  { no: "01", name: "STONEGROUND ATTA", sub: "The everyday, elevated.", desc: "A warm, golden world inspired by the quiet ritual of fresh rotis and the nourishment of whole wheat.", tone: "atta", note: "WHOLE WHEAT" },
  { no: "02", name: "GOLDEN BESAN", sub: "A little more golden.", desc: "A sunlit celebration of gram flour: rich, versatile and made for the recipes that bring everyone together.", tone: "besan", note: "GRAM FLOUR" },
  { no: "03", name: "FINE MAIDA", sub: "Made for the magic.", desc: "A softer, lighter canvas for baking, festive treats and the little moments worth making.", tone: "maida", note: "REFINED WHEAT" }
];

export default function CinematicExperience() {
  const [entered, setEntered] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState(0);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!entered) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".hero-copy > *", { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: 0.12, ease: "power3.out", delay: 0.15 });
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((node) => {
        gsap.fromTo(node, { y: 42, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: node, start: "top 82%", once: true } });
      });
      gsap.to(".hero-orbit", { rotate: 360, duration: 44, repeat: -1, ease: "none" });
      gsap.to(".grain-glow", { scale: 1.14, opacity: 0.75, duration: 3.5, yoyo: true, repeat: -1, ease: "sine.inOut" });
      gsap.to(".story-visual", { yPercent: -12, ease: "none", scrollTrigger: { trigger: ".story-section", start: "top bottom", end: "bottom top", scrub: 1 } });
    }, mainRef);
    return () => ctx.revert();
  }, [entered]);

  const enter = () => setEntered(true);
  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main ref={mainRef} className={`site-shell ${entered ? "entered" : "intro-mode"}`}>
      <div className="noise" />
      {!entered && <section className="intro-screen">
        <div className="intro-grain intro-grain-a" /><div className="intro-grain intro-grain-b" />
        <div className="intro-top"><span>BF / EST. IN EVERY KITCHEN</span><span>THE GRAIN, REIMAGINED</span></div>
        <div className="intro-center">
          <div className="intro-emblem"><Wheat size={28} strokeWidth={1.1}/></div>
          <p className="eyebrow">A NEW CHAPTER IN EVERYDAY GOODNESS</p>
          <h1>BAIDYANATH<br/><i>FLOURS</i></h1>
          <p className="intro-line">FROM GRAIN TO GREATNESS.</p>
          <button className="enter-button" onClick={enter}><span>ENTER EXPERIENCE</span><ArrowUpRight size={17}/></button>
        </div>
        <div className="intro-bottom"><span>SCROLL LESS. FEEL MORE.</span><span>DESIGNED BY NAXACREO STUDIO</span></div>
      </section>}

      {entered && <>
        <header className="nav">
          <button className="wordmark" onClick={() => scrollTo("home")} aria-label="Baidyanath Flours home">B<span>F</span><small>BAIDYANATH FLOURS</small></button>
          <nav className="desktop-nav"><button onClick={() => scrollTo("story")}>OUR STORY</button><button onClick={() => scrollTo("products")}>THE FLOURS</button><button onClick={() => scrollTo("craft")}>OUR PROMISE</button></nav>
          <button className="nav-cta" onClick={() => scrollTo("products")}>DISCOVER THE RANGE <ArrowUpRight size={14}/></button>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
        </header>
        {menuOpen && <div className="mobile-menu"><button onClick={() => scrollTo("story")}>Our story</button><button onClick={() => scrollTo("products")}>The flours</button><button onClick={() => scrollTo("craft")}>Our promise</button></div>}

        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot"/> THE ART OF EVERYDAY GOODNESS</p>
            <h2>Goodness<br/>takes <em>grain.</em></h2>
            <p className="hero-desc">Rooted in the grain. Made for the moments that matter. Discover flour, reimagined.</p>
            <button className="text-link" onClick={() => scrollTo("story")}>EXPLORE OUR WORLD <ArrowDown size={15}/></button>
          </div>
          <div className="hero-stage">
            <div className="grain-glow"/>
            <div className="hero-orbit"><span/><span/><span/></div>
            <GrainWorld active={entered}/>
            <div className="stage-caption"><span>01 / THE ORIGIN</span><span>PURE GRAIN. ENDLESS POSSIBILITY.</span></div>
            <div className="stage-seal">A<br/>BETTER<br/>BASIS</div>
          </div>
          <div className="hero-footer"><span>WHEAT / GRAM / CRAFT</span><span>SCROLL TO DISCOVER <ArrowDown size={12}/></span></div>
        </section>

        <section className="manifesto story-section" id="story">
          <div className="manifesto-index reveal">01 — A SIMPLE BELIEF</div>
          <div className="manifesto-copy reveal"><p className="eyebrow">THE HEART OF THE HOME</p><h2>Every great meal<br/>starts <em>somewhere.</em></h2><p>Before the first recipe, before the warmth of the kitchen, there is a single ingredient with the power to bring people together. The grain. We celebrate its possibility.</p></div>
          <div className="manifesto-side story-visual"><div className="grain-disc"><Wheat size={88} strokeWidth={0.7}/><span>GRAIN<br/>TO TABLE</span></div><div className="side-note">A DAILY RITUAL.<br/>A TIMELESS ROOT.</div></div>
          <div className="manifesto-bottom"><span>02 / THE BELIEF</span><span>GOOD FOOD BEGINS WITH GOOD FOUNDATIONS.</span></div>
        </section>

        <section className="product-section" id="products">
          <div className="product-heading reveal"><div><p className="eyebrow">THREE EXPRESSIONS OF GRAIN</p><h2>Meet your<br/><em>everyday essentials.</em></h2></div><p>Thoughtfully imagined for the rituals, recipes and celebrations that make a house a home.</p></div>
          <div className="product-tabs">{products.map((p, i) => <button key={p.no} className={activeProduct === i ? "selected" : ""} onClick={() => setActiveProduct(i)}><span>{p.no}</span>{p.name}<ArrowUpRight size={14}/></button>)}</div>
          <div className={`product-feature ${products[activeProduct].tone}`} key={activeProduct}>
            <div className="product-art">
              <div className="product-halo"/><div className="product-grain product-grain-one"/><div className="product-grain product-grain-two"/>
              <div className="mini-pack"><div className="pack-fold"/><div className="pack-brand">BAIDYANATH</div><div className="pack-type">{products[activeProduct].name.split(" ")[0]}<br/>FLOUR</div><div className="pack-mark"><Wheat size={34}/></div><div className="pack-foot">{products[activeProduct].note}</div></div>
              <span className="art-vertical">THE BAIDYANATH COLLECTION / 2026</span>
            </div>
            <div className="product-info"><span className="product-number">{products[activeProduct].no} / THE COLLECTION</span><p className="eyebrow">BAIDYANATH FLOURS</p><h3>{products[activeProduct].name}</h3><h4>{products[activeProduct].sub}</h4><p>{products[activeProduct].desc}</p><button className="outline-link" onClick={() => scrollTo("craft")}>DISCOVER OUR PROMISE <ArrowUpRight size={15}/></button></div>
          </div>
          <div className="product-footnote"><span>THE EVERYDAY COLLECTION</span><span>MADE FOR YOUR TABLE <Wheat size={13}/></span></div>
        </section>

        <section className="craft-section" id="craft">
          <div className="craft-art"><div className="craft-ring"/><div className="craft-sun"/><div className="craft-stalk"><Wheat size={170} strokeWidth={0.65}/></div><span className="craft-vertical">ROOTED IN THE SIMPLE THINGS</span></div>
          <div className="craft-copy reveal"><p className="eyebrow">OUR PROMISE TO THE EVERYDAY</p><h2>Respect the<br/><em>grain.</em> Honour<br/>the table.</h2><p>Our design philosophy begins with a simple thought: the best things do not need to shout. They need to show up, day after day, in the moments that matter.</p><div className="promise-list"><span><b>01</b> INGREDIENT-LED THINKING</span><span><b>02</b> MADE FOR REAL KITCHENS</span><span><b>03</b> ROOTED IN EVERYDAY RITUALS</span></div></div>
        </section>

        <section className="closing">
          <p className="eyebrow">A GOOD THING BEGINS HERE</p><h2>Bring home<br/><em>the goodness.</em></h2><button onClick={() => scrollTo("home")}>BACK TO THE BEGINNING <ArrowUpRight size={15}/></button>
          <div className="closing-grain"><Wheat size={190} strokeWidth={0.55}/></div>
        </section>
        <footer className="footer"><div className="footer-brand">BAIDYANATH<br/><i>FLOURS</i><small>FROM GRAIN TO GREATNESS.</small></div><div className="footer-right"><span>AN ORIGINAL DIGITAL EXPERIENCE</span><span>DESIGNED & DEVELOPED BY <b>NAXACREO STUDIO</b></span><span>© 2026 BAIDYANATH FLOURS — CONCEPT IDENTITY</span></div></footer>
      </>}
    </main>
  );
}
