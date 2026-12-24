import { PricingSection } from "@/components/marketing/pricing-section";
import { setRequestLocale } from 'next-intl/server';
import { Metadata } from "next";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    const title = locale === 'zh' ? '方案与价格' : 'Plans and Pricing';
    const description = locale === 'zh' ? '查看 DeepSeek Model1 的可用方案与价格。' : 'Compare available DeepSeek Model1 plans and pricing.';
    const canonical = '/' + locale + '/pricing';
    return { title, description, openGraph: { title, description, url: canonical },
        alternates: { canonical, languages: { en: '/en/pricing', zh: '/zh/pricing', 'x-default': '/en/pricing' } } };
}

type Props = {
    params: Promise<{ locale: string }>;
}

export default async function PricingPage({ params }: Props) {
    const { locale } = await params;
    setRequestLocale(locale);

    return (
        <div className="bg-background min-h-screen pt-20">
            <PricingSection locale={locale} />
        </div>
    );
}
