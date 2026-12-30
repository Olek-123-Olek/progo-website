import robot540 from "@/public/progo-540-q94.avif";
import robot720 from "@/public/progo-720-q94.avif";
import robot900 from "@/public/progo-900-q94.avif";
import robotImage from "@/public/progo-1080-q94.avif";
import { preload } from "react-dom";
import { RobotBlink } from "./RobotBlink";
import motion from "./Hero.module.css";
import { useTranslations } from "next-intl";
import { LocalizedLink } from "@/components/ui/LocalizedLink";
import { Icon } from "@/components/ui/Icon";
import { LINKS } from "@/lib/constants";

const robotSrc = robotImage.src;
const robotSet = [robot540, robot720, robot900, robotImage]
  .map(image => image.src + " " + image.width + "w").join(", ");
// The 1080:1500 viewBox fits the height of the hero artwork.
const robotSizes = "(min-width: 1024px) clamp(324px, min(30.96vw, 47.52svh), 439.2px), min(64.08vw, 324px)";

function Portrait({ id }: { id?: string }) {
  return (
    <foreignObject width="1080" height="1920" clipPath="url(#robot-outline)">
      {/* Native srcSet keeps the SVG layers and preload on the same candidate. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img id={id} src={robotSrc} srcSet={robotSet} sizes={robotSizes}
        fetchPriority="high" width={1080} height={1920} alt="" />
    </foreignObject>
  );
}

function Robot() {
  preload(robotSrc, { as: "image", type: "image/avif", fetchPriority: "high", imageSrcSet: robotSet, imageSizes: robotSizes });
  return (
    <svg viewBox="0 210 1080 1500" aria-hidden="true" className={`${motion.robot} relative h-full w-full`}>
      <defs>
        {/* Keep the original portrait intact, clipping its studio backdrop at display time. */}
        
          <path id="robot-half" d="M541 235 Q495 235 446 248 Q428 252 431 270
            Q307 304 269 416 Q225 425 213 441 Q207 451 207 476
            C182 483 181 584 209 596 Q212 626 219 633 Q243 649 276 653
            Q316 730 422 744 V760 Q400 759 361 782 L352 798 L344 796
            Q351 772 333 764 C282 729 187 776 168 840 Q151 889 190 904
            V914 Q181 912 175 926 Q139 995 167 996 Q151 1009 154 1027
            Q137 1022 130 1032 C83 1086 71 1201 117 1192 L116 1198
            Q97 1200 106 1262 Q110 1302 137 1293 L137 1300
            Q124 1307 145 1336 Q155 1352 163 1351 Q171 1367 212 1376
            Q222 1379 229 1368 Q254 1372 245 1340 Q239 1328 216 1316
            Q220 1303 205 1280 L211 1252 L231 1264 Q239 1312 269 1299
            Q290 1296 265 1245 Q262 1227 234 1201 L229 1190
            Q250 1193 259 1123 Q260 1069 238 1062 L249 1028
            Q261 1032 276 1003 Q295 1096 327 1118 L349 1128
            Q344 1152 349 1171 Q336 1170 332 1181 Q311 1237 326 1319
            Q329 1334 345 1335 L343 1350 Q325 1348 315 1370
            Q287 1426 301 1494 Q305 1503 318 1505 L291 1530
            Q245 1550 239 1615 Q229 1620 239 1661 Q245 1689 370 1685
            Q483 1685 495 1664 L513 1655 Q522 1643 518 1606 L514 1601
            Q507 1530 472 1518 L470 1514 Q491 1516 496 1453
            Q500 1360 462 1355 L462 1338 Q487 1344 500 1250
            L488 1237 Q512 1247 541 1244Z"/>
          <clipPath id="robot-outline"><use href="#robot-half"/><use href="#robot-half" transform="translate(1077 0) scale(-1 1)"/>
        </clipPath>
        <clipPath id="robot-body"><rect y="744" width="1080" height="1176"/></clipPath>
        <clipPath id="robot-head"><rect width="1080" height="744"/></clipPath>
      </defs>
      <g clipPath="url(#robot-body)">
      <Portrait id="progo-portrait" />
      </g>
      <RobotBlink><Portrait /></RobotBlink>
    </svg>
  );
}

const route = "M56 380 Q6 140 350 127 T639 345 Q547 550 148 477";
export function Hero() {
  const t = useTranslations("intro");
  const nav = useTranslations("nav");
  return (
    <section id="trial" className="relative isolate overflow-hidden pt-16 text-[#062d52] lg:pt-20"
      style={{background:"radial-gradient(ellipse at 82% 55%, #cbe8ff 0%, #edf7ff 31%, transparent 64%),linear-gradient(115deg,#fff 28%,#f4faff)"}}>
      <div className="mx-auto grid max-w-[1440px] items-center gap-6 px-5 py-10 sm:px-8 lg:grid-cols-[53fr_47fr] lg:gap-0 lg:py-12 xl:px-14"
        style={{minHeight:"calc(100svh - 80px)"}}>
        <div className="relative z-10 text-center lg:text-left">
          <p className="flex items-center justify-center gap-3 text-[11px] font-bold tracking-[0.13em] text-[#0068bb] uppercase sm:text-[13px] lg:justify-start">
            <span className="h-0.5 w-8 bg-[#0078d4]" />{t("badge")}
          </p>
          <h1 className="mt-6 text-[clamp(2rem,9.3vw,4.6rem)] leading-[1.08] font-bold tracking-[-0.05em] lg:text-[clamp(3rem,4.95vw,4.65rem)]">
            {t("title")} <span className="block text-[#0073ce]">{t("line")}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[540px] text-base leading-relaxed text-[#435e78] sm:text-xl lg:mx-0">{t("body")}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-5 lg:justify-start xl:gap-8">
            <LocalizedLink href={LINKS.startAccess} className="inline-flex min-h-14 items-center gap-4 rounded-xl bg-[#006ecb] px-6 font-semibold text-white shadow-[0_8px_22px_#0078d430] hover:bg-[#005bab]">
              {t("cta")} <Icon name="arrow" size={19}/>
            </LocalizedLink>
            <a href="#how-it-works" className="inline-flex items-center gap-2 font-semibold hover:text-[#006ecb]">
              <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="12" stroke="#0073ce" strokeWidth="1.6" fill="none"/><path d="M10 8l8 5-8 5Z" fill="#0073ce"/></svg>
              {nav("howItWorks")}
            </a>
          </div>
          <p className="mt-5 flex items-center justify-center gap-2 text-sm text-[#49647c] lg:justify-start"><Icon name="check" size={17} className="text-[#0073ce]"/>{t("trial")}</p>
        </div>
        <div data-motion-group="" className="relative mx-auto mt-3 sm:mt-0 h-[min(89vw,450px)] w-full max-w-[630px] lg:h-[clamp(450px,min(43vw,66svh),610px)]">
          <svg aria-hidden="true" viewBox="0 0 700 600" className="absolute -left-[10%] h-full w-[120%]" fill="none">
            <circle cx="350" cy="300" r="260" stroke="#fff" strokeWidth="2"/>
            <circle className={motion.orbit} cx="350" cy="300" r="295" stroke="#88c6f4" strokeDasharray="2 8"/>
            <path d={route} stroke="#67afe6" strokeWidth="2" strokeDasharray="6 7"/>
            <path d={route} pathLength="1000" className={motion.route} strokeLinecap="round" strokeWidth="7" stroke="#0078d4"/>
            {[ [56,380],[639,345],[148,477],[520,151] ].map(([x,y])=><circle key={x} cx={x} cy={y} r="7" stroke="white" strokeWidth="4" fill="#0078d4"/>)}
          </svg>
          <div className={`${motion.shadow} absolute inset-x-1/4 bottom-0 h-[5%] rounded-[100%] bg-[#154e85]/30 blur-md`}/>
          <Robot/>
          {(["fleet","docs"] as const).map(key=>(
            <div key={key} className={`${motion[key]} absolute flex items-center gap-2 rounded-2xl max-sm:scale-[0.8] max-sm:origin-center border border-white bg-white/95 p-2 pr-3 text-xs font-semibold shadow-[0_12px_36px_#195f9d24] sm:gap-3 sm:p-3 sm:pr-5 sm:text-base ${key==="fleet"?"-top-1 -left-3 sm:top-[9%] sm:left-0":"-right-3 bottom-[6%] sm:right-0 lg:bottom-[9%]"}`}>
              <span className="grid size-8 place-items-center rounded-xl bg-[#e8f4ff] text-[#006ecb] sm:size-11"><Icon name={key} size={22}/></span>{t(key)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
