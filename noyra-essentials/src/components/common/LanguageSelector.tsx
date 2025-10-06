import { useRouter } from "next/router";

const languages = [
  { code: "en", label: "EN" },
  { code: "nl", label: "NL" },
  { code: "fr", label: "FR" },
];

export default function LanguageSelector() {
  const router = useRouter();
  const current = (router.locale as string) || "en";

  const switchLocale = async (code: string) => {
    // This relies on Next.js i18n config when enabled
    await router.push(router.asPath, router.asPath, { locale: code });
  };

  return (
    <div className="flex items-center gap-2 text-sm">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => switchLocale(lang.code)}
          className={
            "px-2 py-1 rounded " +
            (current === lang.code
              ? "bg-charcoal text-cream"
              : "bg-transparent text-charcoal hover:bg-beige/60")
          }
          aria-pressed={current === lang.code}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
}
