import { notFound } from 'next/navigation';

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const { locale } = await params;

  // Define valid locales
  const validLocales = ['en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'ja', 'ko', 'zh'];
  
  // Validate that the incoming `locale` parameter is valid
  if (!validLocales.includes(locale)) {
    notFound();
  }

  return <>{children}</>;
}
