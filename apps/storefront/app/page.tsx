import { useTranslations } from 'next-intl';

export default function HomePage() {
  const t = useTranslations('home');

  return (
    <main>
      <h1>{t('hero')}</h1>
    </main>
  );
}
