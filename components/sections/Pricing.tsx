import { useTranslations } from "next-intl";
import { PRICING_TIERS } from "@/lib/constants";
import { PricingCalculator, PricingRow } from "./PricingCalculator";

// Preserve the same narrow no-break thousands separator in every locale.
const formatter = new Intl.NumberFormat("fr-FR");
const prices = PRICING_TIERS.map(({ price }) =>
  price === null ? null : formatter.format(price)
);

export function Pricing() {
  const t = useTranslations("pricing");
  return (
    <PricingCalculator prices={prices}>
      <table className="w-full border-collapse text-sm md:text-base">
        <thead className="bg-[#f1f7ff] max-md:sr-only">
          <tr>
            <th scope="col" className="px-6 py-4">{t("tierName")}</th>
            <th scope="col" className="px-4 py-4 text-center">{t("vehicles")}</th>
            <th scope="col" className="px-4 py-4 text-center">{t("staff")}</th>
            <th scope="col" className="bg-[#006ac5] px-6 py-4 text-right text-white">
              {t("cost")} <span className="block text-xs font-normal">{t("period")}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {PRICING_TIERS.map((plan, index) => {
            const following = PRICING_TIERS[index + 1];
            const isCorporate = plan.name === "CORPORATE";
            return (
              <PricingRow key={plan.name} name={plan.name} label={t("plan")}>
                <td className="max-md:flex max-md:justify-between md:px-4 md:text-center">
                  <span className="text-slate-600 md:hidden">{t("vehicles")}</span>
                  {following ? plan.min + "–" + (following.min - 1) : plan.min + "+"}
                </td>
                <td className="max-md:flex max-md:flex-wrap max-md:justify-between max-md:gap-1 md:px-4 md:text-center">
                  <span className="text-slate-600 md:hidden">{t("staff")}</span>
                  {isCorporate && t("upTo") + " "}{plan.staff ?? t("custom")}
                </td>
                <td className="text-right font-bold text-[#005bab] max-md:flex max-md:flex-wrap max-md:justify-between max-md:gap-2 md:bg-blue-500/5 md:px-6 md:text-lg">
                  <span className="font-normal text-slate-600 md:hidden">{t("cost")} {t("period")}</span>
                  <span>{plan.price === null ? t("quote") : (isCorporate ? t("from") + " " : "") + prices[index] + " €"}</span>
                </td>
              </PricingRow>
            );
          })}
        </tbody>
      </table>
    </PricingCalculator>
  );
}
