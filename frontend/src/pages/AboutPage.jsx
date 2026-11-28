import { BookOpen, Code2, Languages, Headphones, Search, Bookmark, BookMarked } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";

function AboutPage() {
  const { t } = useTranslation();

  const features = [
    { icon: BookOpen, title: t("about.features.readingTitle"), description: t("about.features.readingDescription") },
    { icon: Languages, title: t("about.features.tafsirTitle"), description: t("about.features.tafsirDescription") },
    { icon: Headphones, title: t("about.features.audioTitle"), description: t("about.features.audioDescription") },
    { icon: Search, title: t("about.features.searchTitle"), description: t("about.features.searchDescription") },
    { icon: Bookmark, title: t("about.features.bookmarksTitle"), description: t("about.features.bookmarksDescription") },
    { icon: BookMarked, title: t("about.features.settingsTitle"), description: t("about.features.settingsDescription") },
  ];

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="rounded-2xl border border-emerald-900/10 bg-white p-8 text-center shadow-sm dark:border-white/10 dark:bg-white/5 sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-700 text-white">
          <BookOpen size={32} />
        </div>
        <h1 className="mt-5 text-3xl font-bold text-slate-950 dark:text-white">
          {t("about.brand")}
        </h1>
        <p className="mt-3 text-base leading-8 text-slate-600 dark:text-slate-300">
          {t("about.tagline")}
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
          {t("about.description")}
        </p>
      </header>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-slate-950 dark:text-white">
          {t("about.featuresTitle")}
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, description }) => (
            <article key={title} className="flex gap-4 rounded-xl border border-emerald-900/10 bg-white p-5 dark:border-white/10 dark:bg-white/5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200">
                <Icon size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-950 dark:text-white">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-8 rounded-2xl border border-emerald-900/10 bg-white p-6 text-center shadow-sm dark:border-white/10 dark:bg-white/5 sm:p-8">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200">
          <Code2 size={23} />
        </div>
        <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">{t("about.developedBy")}</p>
        <h2 className="mt-1 text-2xl font-semibold text-slate-950 dark:text-white">Mahmoud Srour</h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{t("about.developerCaption")}</p>
      </section>
    </main>
  );
}

export default AboutPage;
