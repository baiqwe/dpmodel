// Use only verified public destinations. Exclude utility files and legacy template pages.
const siteUrl = 'https://deepseekmodel1.cc';
const routes = ['', '/pricing', '/about'];
module.exports = {
    siteUrl, generateIndexSitemap: false, generateRobotsTxt: false,
    transform: async () => null,
    additionalPaths: async () => ['en','zh'].flatMap(lang => routes.map(route => ({
        loc: '/' + lang + route,
        alternateRefs: ['en','zh','x-default'].map(hreflang => ({
            hreflang, hrefIsAbsolute: true,
            href: siteUrl + '/' + (hreflang === 'x-default' ? 'en' : hreflang) + route
        }))
    }))),
};
