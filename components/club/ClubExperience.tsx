"use client";

import Link from "next/link";

type Props = {
  active: "home" | "matches" | "turfs" | "shop" | "profile";
  title: string;
  eyebrow: string;
  description: string;
  primaryHref: string;
  primaryLabel: string;
};

const navigation = [
  { id: "home", label: "CLUB", href: "/club", number: "01" },
  { id: "matches", label: "MATCHES", href: "/club/matches", number: "02" },
  { id: "turfs", label: "TURFS", href: "/club/turfs", number: "03" },
  { id: "shop", label: "SHOP", href: "/club/shop", number: "04" },
  { id: "profile", label: "PROFILE", href: "/club/profile", number: "05" },
] as const;

const destinations = [
  { number: "01", title: "MATCHDAY", subtitle: "Find your next game.", href: "/club/matches", tag: "PLAY" },
  { number: "02", title: "THE GROUNDS", subtitle: "Discover football turfs.", href: "/club/turfs", tag: "EXPLORE" },
  { number: "03", title: "THE EXCHANGE", subtitle: "Rewards, coupons and merchandise.", href: "/club/shop", tag: "SHOP" },
  { number: "04", title: "PLAYER DOSSIER", subtitle: "Your profile and booking history.", href: "/club/profile", tag: "ACCOUNT" },
];

export default function ClubExperience(props: Props) {
  return (
    <main className="club-root">
      <div className="club-grain" />
      <header className="club-header">
        <Link href="/club" className="club-brand">
          <span className="club-brand-mark">T</span>
          <span>TURFZY<span className="club-brand-sub"> / CLUB</span></span>
        </Link>
        <span className="club-header-status"><i /> THE GAME IS ALWAYS ON</span>
        <Link href="/" className="club-exit">MAIN SITE ↗</Link>
      </header>

      <nav className="club-nav" aria-label="Club navigation">
        {navigation.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className={`club-nav-link ${props.active === item.id ? "is-active" : ""}`}
            aria-current={props.active === item.id ? "page" : undefined}
          >
            <span>{item.number}</span>{item.label}
          </Link>
        ))}
      </nav>

      <section className="club-hero">
        <div className="club-hero-copy">
          <div className="club-eyebrow"><span /> {props.eyebrow}</div>
          <h1>{props.active === "home" ? <>YOUR CITY.<br /><em>YOUR SQUAD.</em><br />YOUR GAME.</> : props.title}</h1>
          <p>{props.description}</p>
          <Link href={props.primaryHref} className="club-primary">
            {props.primaryLabel} <span>↗</span>
          </Link>
        </div>
        <div className="club-hero-art" aria-hidden="true">
          <div className="club-orbit club-orbit-one" />
          <div className="club-orbit club-orbit-two" />
          <div className="club-ball">T</div>
          <div className="club-art-label">EST. FOR THE GAME<br />KOLKATA · INDIA</div>
          <div className="club-art-index">T / 001</div>
        </div>
        <div className="club-hero-bottom">
          <span>BUILT FOR THE LOVE OF FOOTBALL</span>
          <span>22°34' N — 88°22' E</span>
        </div>
      </section>

      {props.active === "home" ? (
        <>
          <section className="club-section">
            <div className="club-section-heading">
              <div><span className="club-kicker">THE CLUB DIRECTORY / 001</span><h2>ENTER YOUR<br /><em>ARENA.</em></h2></div>
              <p>Everything you need to get out there.<br />One club. One community.</p>
            </div>
            <div className="club-destinations">
              {destinations.map((item) => (
                <Link href={item.href} className="club-destination" key={item.number}>
                  <span className="club-destination-number">{item.number} / TURFZY</span>
                  <span className="club-destination-tag">{item.tag} ↗</span>
                  <h3>{item.title}</h3>
                  <p>{item.subtitle}</p>
                  <span className="club-destination-arrow">↗</span>
                </Link>
              ))}
            </div>
          </section>
          <section className="club-manifesto">
            <span className="club-kicker">THE TURFZY STANDARD</span>
            <p>NOT JUST A GAME.<br /><em>A COMMUNITY BUILT AROUND IT.</em></p>
            <span className="club-manifesto-foot">YOUR CITY. YOUR SQUAD. YOUR GAME.</span>
          </section>
        </>
      ) : (
        <section className="club-section club-feature">
          <span className="club-kicker">THE CLUB / {props.active.toUpperCase()}</span>
          <h2>READY WHEN<br /><em>YOU ARE.</em></h2>
          <p className="club-feature-copy">{props.description}</p>
          <Link href={props.primaryHref} className="club-primary">
            {props.primaryLabel} <span>↗</span>
          </Link>
          <p className="club-feature-note">This opens the existing TURFZY feature, preserving its current functionality and account integration.</p>
        </section>
      )}

      <footer className="club-footer">
        <Link href="/club" className="club-footer-brand">TURFZY<span> CLUB</span></Link>
        <span>KOLKATA · FOOTBALL COMMUNITY</span>
        <span>THE PITCH IS WAITING.</span>
      </footer>

      <style jsx global>{`
        .club-root{--ink:#080b09;--panel:#101612;--line:rgba(220,230,215,.13);--green:#b8f36b;--gold:#c6a66a;min-height:100vh;background:var(--ink);color:#f2f3ed;font-family:Arial,Helvetica,sans-serif;position:relative;overflow:hidden;padding:0 5.5%;isolation:isolate}
        .club-grain{position:absolute;inset:0;pointer-events:none;z-index:-1;opacity:.13;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.25'/%3E%3C/svg%3E")}
        .club-header{height:82px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line);position:relative;z-index:2}
        .club-brand{display:flex;align-items:center;gap:12px;text-decoration:none;color:#fff;font-size:15px;font-weight:900;letter-spacing:2px}
        .club-brand-mark{width:34px;height:38px;display:grid;place-items:center;border:1px solid var(--gold);color:var(--gold);font-family:Georgia,serif;font-size:25px;transform:skew(-5deg)}
        .club-brand-sub{color:var(--gold);font-weight:400}
        .club-header-status,.club-exit,.club-kicker,.club-eyebrow,.club-hero-bottom,.club-destination-number,.club-destination-tag,.club-art-label,.club-art-index,.club-manifesto-foot{font-size:9px;letter-spacing:2px}
        .club-header-status{color:#aab2a6}.club-header-status i,.club-eyebrow span{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--green);margin-right:9px;box-shadow:0 0 14px var(--green)}
        .club-exit{color:var(--gold);text-decoration:none}
        .club-nav{height:58px;display:flex;align-items:center;gap:clamp(15px,4vw,55px);border-bottom:1px solid var(--line);position:relative;z-index:2}
        .club-nav-link{height:100%;display:flex;align-items:center;gap:10px;color:#858d83;text-decoration:none;font-size:10px;font-weight:800;letter-spacing:1.5px;position:relative;transition:color .25s}
        .club-nav-link span{font-size:8px;color:#667064}.club-nav-link:hover,.club-nav-link.is-active{color:var(--green)}
        .club-nav-link.is-active:after{content:"";position:absolute;bottom:-1px;left:0;right:0;height:2px;background:var(--green);box-shadow:0 0 14px var(--green)}
        .club-hero{min-height:570px;display:grid;grid-template-columns:1.1fr .9fr;align-items:center;position:relative;border-bottom:1px solid var(--line);padding:55px 0 80px}
        .club-hero-copy{position:relative;z-index:1;animation:club-rise .8s both}
        .club-eyebrow,.club-kicker{color:var(--green);font-weight:800}
        .club-eyebrow{margin-bottom:28px}
        .club-hero h1{font-size:clamp(52px,8.5vw,112px);line-height:.88;letter-spacing:-.075em;font-weight:950;margin:0;max-width:850px}
        .club-hero h1 em,.club-section-heading h2 em,.club-feature h2 em{font-family:Georgia,serif;font-weight:400;color:var(--green);letter-spacing:-.07em}
        .club-hero-copy>p,.club-feature-copy{color:#a4aca1;font-size:14px;line-height:1.8;max-width:390px;margin:28px 0}
        .club-primary{display:inline-flex;align-items:center;gap:35px;padding:17px 22px;background:var(--green);color:#10150d;text-decoration:none;font-size:10px;font-weight:900;letter-spacing:1.5px;transition:transform .25s,box-shadow .25s}
        .club-primary:hover{transform:translateY(-4px);box-shadow:0 12px 38px #b8f36230}.club-primary span{font-size:17px}
        .club-hero-art{height:420px;position:relative;display:grid;place-items:center;overflow:hidden}
        .club-orbit{position:absolute;border:1px solid #b8f36b35;border-radius:50%;aspect-ratio:1;animation:club-spin 28s linear infinite}
        .club-orbit-one{width:min(90%,390px)}.club-orbit-two{width:min(70%,300px);border-style:dashed;animation-direction:reverse;animation-duration:38s}
        .club-ball{width:190px;height:190px;border-radius:50%;display:grid;place-items:center;font-family:Georgia,serif;font-size:100px;color:var(--gold);border:1px solid #c6a66a88;background:radial-gradient(circle at 35% 30%,#344735,#101710 62%,#070907);box-shadow:0 0 100px #a8e95a20,inset 0 0 45px #b8f36b18;animation:club-float 5s ease-in-out infinite}
        .club-art-label{position:absolute;left:0;bottom:25px;color:#8c9789;line-height:1.9}.club-art-index{position:absolute;right:0;top:30px;color:var(--gold)}
        .club-hero-bottom{position:absolute;bottom:25px;left:0;right:0;display:flex;justify-content:space-between;color:#667064}
        .club-section{padding:100px 0}.club-section-heading{display:flex;justify-content:space-between;align-items:end;margin-bottom:35px}
        .club-section-heading h2,.club-feature h2{font-size:clamp(42px,6vw,76px);line-height:.9;letter-spacing:-.07em;margin:20px 0 0}
        .club-section-heading>p{color:#879184;font-size:12px;line-height:1.8}
        .club-destinations{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
        .club-destination{min-height:245px;background:linear-gradient(145deg,#172019,#0c100d);border:1px solid var(--line);padding:23px;position:relative;text-decoration:none;color:#fff;overflow:hidden;transition:transform .3s,border-color .3s}
        .club-destination:before{content:"";position:absolute;width:180px;height:180px;border:1px solid #b8f36b15;border-radius:50%;right:-90px;bottom:-90px;transition:transform .5s}
        .club-destination:hover{transform:translateY(-7px);border-color:#b8f36b80}.club-destination:hover:before{transform:scale(1.7)}
        .club-destination-number{color:#7e8a7a}.club-destination-tag{float:right;color:var(--green)}
        .club-destination h3{font-size:22px;letter-spacing:-1px;margin:65px 0 8px}.club-destination p{font-size:11px;color:#929d90}.club-destination-arrow{position:absolute;right:22px;bottom:20px;color:var(--green);font-size:22px}
        .club-manifesto{padding:75px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
        .club-manifesto>p{font-size:clamp(27px,5vw,58px);font-weight:900;line-height:1.1;letter-spacing:-.06em}.club-manifesto>p em{font-family:Georgia,serif;color:var(--green);font-weight:400}
        .club-manifesto-foot{color:#7e887b}.club-feature{min-height:430px}.club-feature-note{font-size:10px;color:#697467;margin-top:25px}
        .club-footer{min-height:100px;display:flex;justify-content:space-between;align-items:center;gap:15px;border-top:1px solid var(--line);color:#707b6d;font-size:9px;letter-spacing:1.5px}
        .club-footer-brand{color:#fff;text-decoration:none;font-weight:900;font-size:15px;letter-spacing:2px}.club-footer-brand span{color:var(--gold)}
        @keyframes club-rise{from{opacity:0;transform:translateY(25px)}to{opacity:1;transform:translateY(0)}}
        @keyframes club-spin{to{transform:rotate(360deg)}}@keyframes club-float{0%,100%{transform:translateY(0) rotate(-5deg)}50%{transform:translateY(-15px) rotate(5deg)}}
        @media(max-width:760px){.club-root{padding:0 5%}.club-header{height:68px}.club-header-status{display:none}.club-nav{justify-content:space-between;gap:5px;height:56px}.club-nav-link{font-size:8px;letter-spacing:.5px;gap:4px}.club-nav-link span{display:none}.club-hero{grid-template-columns:1fr;padding:65px 0 70px;min-height:auto}.club-hero h1{font-size:clamp(54px,14vw,85px)}.club-hero-art{height:280px;margin-top:20px}.club-ball{width:135px;height:135px;font-size:72px}.club-orbit-one{width:250px}.club-orbit-two{width:195px}.club-hero-bottom{font-size:7px}.club-section{padding:65px 0}.club-section-heading{display:block}.club-section-heading>p{margin-top:20px}.club-destinations{grid-template-columns:repeat(2,minmax(0,1fr))}.club-destination{min-height:205px;padding:16px}.club-destination h3{font-size:18px;margin-top:55px}.club-footer{flex-wrap:wrap;padding:25px 0}.club-footer span:last-child{display:none}}
        @media(prefers-reduced-motion:reduce){.club-root *{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
      `}</style>
    </main>
  );
}
