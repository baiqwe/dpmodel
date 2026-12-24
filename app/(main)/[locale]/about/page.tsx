import Link from 'next/link';
export const runtime = 'edge';

export async function generateMetadata(props: { params: Promise<{ locale: string }> }) {
    const params = await props.params;
    const { locale } = params;

    const isZh = locale === 'zh';
    const title = isZh ? '关于我们' : 'About';
    const description = isZh ? '了解 DeepSeek Model1 的独立体验站，使用示例提示词测试代码、推理和技术解释。' : 'Explore the DeepSeek Model1 playground, try example prompts for coding and reasoning, and learn how to compare answers.';
    const canonical = '/'+locale+'/about';
    return { title, description, openGraph: { title, description, url: canonical },
        alternates: { canonical, languages: { en: '/en/about', zh: '/zh/about', 'x-default': '/en/about' } } };
}


export default async function About({ params }: { params: Promise<{locale:string}> }) {
    const {locale}=await params;
    const zh=locale==='zh';
    return <main className="mx-auto max-w-3xl px-6 pb-24 pt-32 leading-8">
        <h1 className="mb-6 text-4xl font-bold">{zh?'关于 DeepSeek Model1 体验站':'About the DeepSeek Model1 Playground'}</h1>
        <p>{zh?'这里是一个独立的模型体验站。你可以选择示例问题，或输入一段自己的提示词，观察模型如何解释技术概念、编写代码和拆解推理题。':'This independent playground lets you explore how a model explains technical concepts, writes code and works through reasoning problems. Start with an example question or write your own prompt.'}</p>
        <h2 className="mb-3 mt-10 text-2xl font-semibold">{zh?'试着比较两次回答':'Compare two answers'}</h2>
        <p>{zh?'先让模型写一个二分查找函数，再要求它解释输入为空或存在重复值时会发生什么。把两次答案放在同一组测试用例上验证。请使用虚构数据，不要输入密钥或个人资料。':'Ask for a binary search function. Then ask what happens when the input is empty or contains duplicate values. Run both answers against the same test cases. Use sample data and leave out credentials and personal details.'}</p>
        <Link className="mt-8 inline-block underline" href={'/'+locale}>{zh?'返回在线体验':'Open the playground'}</Link>
    </main>;
}
