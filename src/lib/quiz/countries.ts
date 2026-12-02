/** Home-country list for the optional question. Names are drafts; Arabic needs review. */
export type Country = { code: string; currency: string; en: string; ar: string };

export const COUNTRIES: Country[] = [
  { code: "IN", currency: "INR", en: "India", ar: "الهند" },
  { code: "PK", currency: "PKR", en: "Pakistan", ar: "باكستان" },
  { code: "PH", currency: "PHP", en: "Philippines", ar: "الفلبين" },
  { code: "BD", currency: "BDT", en: "Bangladesh", ar: "بنغلاديش" },
  { code: "LK", currency: "LKR", en: "Sri Lanka", ar: "سريلانكا" },
  { code: "NP", currency: "NPR", en: "Nepal", ar: "نيبال" },
  { code: "EG", currency: "EGP", en: "Egypt", ar: "مصر" },
  { code: "JO", currency: "JOD", en: "Jordan", ar: "الأردن" },
  { code: "LB", currency: "LBP", en: "Lebanon", ar: "لبنان" },
  { code: "MA", currency: "MAD", en: "Morocco", ar: "المغرب" },
  { code: "TN", currency: "TND", en: "Tunisia", ar: "تونس" },
  { code: "SA", currency: "SAR", en: "Saudi Arabia", ar: "السعودية" },
  { code: "GB", currency: "GBP", en: "United Kingdom", ar: "المملكة المتحدة" },
  { code: "IE", currency: "EUR", en: "Ireland", ar: "أيرلندا" },
  { code: "DE", currency: "EUR", en: "Germany", ar: "ألمانيا" },
  { code: "FR", currency: "EUR", en: "France", ar: "فرنسا" },
  { code: "US", currency: "USD", en: "United States", ar: "الولايات المتحدة" },
  { code: "CA", currency: "CAD", en: "Canada", ar: "كندا" },
  { code: "AU", currency: "AUD", en: "Australia", ar: "أستراليا" },
  { code: "ZA", currency: "ZAR", en: "South Africa", ar: "جنوب أفريقيا" },
  { code: "NG", currency: "NGN", en: "Nigeria", ar: "نيجيريا" },
  { code: "KE", currency: "KES", en: "Kenya", ar: "كينيا" },
  { code: "RU", currency: "RUB", en: "Russia", ar: "روسيا" },
  { code: "CN", currency: "CNY", en: "China", ar: "الصين" },
];

export function countryByCode(code: string | null | undefined) {
  return COUNTRIES.find((c) => c.code === code) ?? null;
}
