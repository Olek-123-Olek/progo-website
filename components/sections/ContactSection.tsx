import { useTranslations } from "next-intl";
import { ContactForm } from "@/components/ui/ContactForm";
import { Icon } from "@/components/ui/Icon";
import { CONTACT_EMAIL } from "@/lib/constants";
import styles from "./ContactSection.module.css";

function Europe() {
  return (
    <svg data-motion-group="" aria-hidden="true" viewBox="0 0 450 195" className="mx-auto w-full max-w-[460px] text-sky-200/75">
      <defs>
        <pattern id="contact-land" width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.25" fill="#ace4ff" />
        </pattern>
      </defs>
      <g fill="url(#contact-land)" opacity=".68">
        <path d="M56 178L65 139 108 142 114 123 92 110 112 107 130 98 151 92 164 83 165 70 177 65 175 83 190 87 213 80 239 79 250 68 245 57 272 50 292 27 329 35 360 28 430 44 441 104 398 123 354 112 325 124 305 121 315 134 291 131 293 124 273 132 271 151 245 159 257 185 238 172 219 147 193 129 183 131 213 159 200 171 201 159 175 140 161 129 148 140 128 138 122 154 102 159 90 179 69 183Z"/>
        <path d="M169 55L186 35 214 8 247 0 279 7 261 19 268 43 245 51 228 40 242 17 218 40 219 55 206 70 192 74 188 52 172 63Z M95 100L108 88 93 66 109 52 114 68 126 80 132 95Z M74 91L82 72 94 77 88 94Z M160 149L166 145 164 165 157 165Z M182 175L201 171 199 181Z M262 165L290 149 321 146 360 165 310 182 269 178Z"/>
      </g>
      <path id="contact-routes" d="M86 162Q96 118 134 115T201 98Q221 70 253 96T318 105M134 115Q171 92 194 147M201 98Q185 68 210 49" strokeWidth="1.6" fill="none" stroke="currentColor" />
      <use href="#contact-routes" className={styles.routes} stroke="white" fill="none" />
      {[[86,162],[134,115],[201,98],[253,96],[318,105],[194,147],[210,49]].map(([x,y])=>(
        <circle key={x} cx={x} cy={y} r="4" fill="white" stroke="#68ddff" strokeOpacity=".45" strokeWidth="6" paintOrder="stroke"/>
      ))}
    </svg>
  );
}

export function ContactSection() {
  const t = useTranslations("contact");
  return (
    <section id="contact" className="relative scroll-mt-20 bg-gradient-to-b from-[#eff8ff] to-white px-4 py-12 sm:px-8 lg:py-20">
      <div className="mx-auto grid max-w-[1216px] overflow-hidden rounded-[28px] border border-blue-100 bg-white shadow-[0_20px_64px_#104e8517] lg:grid-cols-[42%_58%]">
        <div className="flex flex-col justify-between gap-5 bg-gradient-to-br from-[#0081db] via-[#0061b7] to-[#063975] p-6 text-white sm:p-9 xl:p-11">
          <div>
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.13em]"><span className="h-0.5 w-8 bg-sky-200"/>{t("badge")}</p>
            <h2 className="mt-4 text-balance text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-[1.1] tracking-[-0.04em]">{t("title")}</h2>
            <p className="mt-4 leading-relaxed text-blue-50">{t("description")}</p>
          </div>
          <Europe />
          <div className="space-y-3">
            {(["point1","point2","point3"] as const).map(key=>(
              <div key={key} className="flex items-start gap-3 text-sm leading-relaxed">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-white/15"><Icon name="check" size={15}/></span>
                {t(key)}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-3 border-t border-white/25 pt-5">
            <Icon name="email" size={24}/>
            <p className="text-sm text-blue-100">{t("emailNote")} <a href={`mailto:${CONTACT_EMAIL}`} className="block text-xl font-bold text-white hover:underline">{CONTACT_EMAIL}</a></p>
          </div>
        </div>
        <div data-motion-group="" className={styles.form}><ContactForm /></div>
      </div>
    </section>
  );
}

