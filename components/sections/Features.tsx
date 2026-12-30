import { useTranslations } from "next-intl";
import { Icon } from "@/components/ui/Icon";

const features = ["map", "plan", "fleet", "orders", "driver", "docs", "chat", "gps"] as const;

function Illustration({ map }: { map: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 480 136" className="mt-5 w-full rounded-2xl bg-[#eaf4ff]">
      {map ? (
        <>
          <path fill="#d0eddf" d="M0 0h130L68 62 0 43ZM355 136l30-68 95 18v50Z"/>
          <path d="M330 -15Q250 37 305 73T273 151" stroke="#abdafa" strokeWidth="19" fill="none"/>
          <path d="M-5 80L128 94 231 25 484 66M83 -8L62 142M-4 27L170 49 197 145M374 -5L350 140M133 142L270 90 483 118M457 -10L395 142M194 -8L260 144" stroke="white" strokeWidth="7" fill="none"/>
          {[[92,78],[231,36],[384,84]].map(([x,y],i)=>(
            <g key={x} transform={`translate(${x} ${y})`}>
              <path d="M-19 0a19 19 0 1 1 38 0Q19 11 0 29Q-19 11-19 0" fill={i===1?"#01866c":"#006ecb"} stroke="white" strokeWidth="3"/>
              <g transform="translate(-11 -12)" color="white"><Icon name="fleet" size={22}/></g>
            </g>
          ))}
        </>
      ) : (
        <>
          <rect x="22" y="12" width="436" height="112" rx="12" fill="white"/>
          <path d="M22 49H458M22 86H458M116 12V124M184 12V124M252 12V124M320 12V124M388 12V124" stroke="#dceaf8"/>
          {[31,68,105].map((y,i)=>(
            <g key={y} transform={`translate(0 ${y})`}>
              <g color="#4581b6" transform="translate(36 -11)"><Icon name="fleet" size={21}/></g>
              <rect x="64" y="-3" width="35" height="6" rx="3" fill="#d1e4f4"/>
              <rect x={[124,192,260][i]} y="-11" width={[117,156,182][i]} height="22" rx="7" fill={["#0073ce","#099477","#479bea"][i]}/>
              <path d={`M${138+i*68} 0h42`} stroke="white" strokeOpacity=".7" strokeWidth="4" strokeLinecap="round"/>
            </g>
          ))}
        </>
      )}
    </svg>
  );
}

export function Features() {
  const t = useTranslations("features");
  return (
    <section id="features" aria-labelledby="features-title" className="relative scroll-mt-20 bg-[#f4f9ff] px-4 py-12 text-[#062d52] sm:px-8 lg:py-16">
      <div className="mx-auto max-w-[1216px]">
        <p className="text-center text-xs font-bold tracking-[0.13em] text-[#0068bb] uppercase">{t("label")}</p>
        <h2 id="features-title" className="mt-4 text-center text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] font-bold tracking-[-0.045em]">
          {t("title")} <span className="inline-block text-[#0073ce]">{t("line")}</span>
        </h2>
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {features.map(key => {
            const large = key === "map" || key === "plan";
            return (
              <article key={key} className={`flex flex-col rounded-3xl border border-[#dce9f5] bg-white p-5 shadow-[0_8px_28px_#104e850b] motion-safe:transition-transform motion-safe:hover:-translate-y-1 xl:p-6 ${large ? "lg:col-span-3" : "lg:col-span-2"}`}>
                <div className="flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#eaf4ff] text-[#006ecb]">
                    {key === "gps" ? (
                      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                        <circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4"/>
                      </svg>
                    ) : <Icon name={key === "orders" ? "plan" : key === "plan" ? "excel" : key} size={25}/>}
                  </span>
                  <h3 className={`font-bold tracking-tight ${large ? "text-2xl" : "text-xl"}`}>{t(`items.${key}.title`)}</h3>
                </div>
                <p className="mt-3 flex-1 leading-relaxed text-[#435e78]">{t(`items.${key}.description`)}</p>
                {large && <Illustration map={key === "map"} />}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
