import { Github, Mail, MessageCircle, ExternalLink } from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";

function ContactPage() {
  const { t } = useTranslation();

  const contacts = [
    {
      icon: Mail,
      title: t("contact.emailTitle"),
      description: t("contact.emailDescription"),
      value: "mahmoud.m.m.ahmed2017@gmail.com",
      href: "mailto:mahmoud.m.m.ahmed2017@gmail.com",
      action: t("contact.emailAction"),
    },
    {
      icon: MessageCircle,
      title: t("contact.whatsappTitle"),
      description: t("contact.whatsappDescription"),
      value: "+970 597 447 450",
      href: "https://wa.me/970597447450",
      action: t("contact.whatsappAction"),
    },
    {
      icon: Github,
      title: t("contact.githubTitle"),
      description: t("contact.githubDescription"),
      value: "github.com/000SMS000",
      href: "https://github.com/000SMS000",
      action: t("contact.githubAction"),
    },
  ];

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="rounded-2xl border border-emerald-900/10 bg-white p-8 text-center shadow-sm dark:border-white/10 dark:bg-white/5 sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-700 text-white">
          <Mail size={30} />
        </div>
        <h1 className="mt-5 text-3xl font-bold text-slate-950 dark:text-white">
          {t("contact.title")}
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
          {t("contact.description")}
        </p>
      </header>

      <section className="mt-8 grid gap-4 sm:grid-cols-2">
        {contacts.map(({ icon: Icon, title, description, value, href, action }) => (
          <article key={title} className="flex flex-col rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200">
              <Icon size={23} />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-slate-950 dark:text-white">{title}</h2>
            <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
            <p dir="ltr" className="mt-4 break-all text-sm font-medium text-slate-800 dark:text-slate-100">{value}</p>
            <a
              href={href}
              target={href.startsWith("https://") ? "_blank" : undefined}
              rel={href.startsWith("https://") ? "noreferrer" : undefined}
              className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-emerald-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-800"
            >
              {action}
              <ExternalLink size={15} />
            </a>
          </article>
        ))}
      </section>
    </main>
  );
}

export default ContactPage;
