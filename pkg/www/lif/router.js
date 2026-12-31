import React from 'react';

const prefix = /^\/(en|he)(?=\/|$)/;
export const locale = location.pathname.match(prefix)?.[1] ||
    document.cookie.match(/(?:^|; *)NEXT_LOCALE=(en|he)\b/)?.[1] || 'en';
export const pathname = location.pathname.replace(prefix, '')
    .replace(/\/$/, '') || '/';

// Match the explicit locale paths in next.config.js before stripping the prefix.
export function redirect(path){
    if (/^\/(en|he)\/faq\/?$/.test(path))
        return 'https://github.com/lif-zone/lif-kernel';
}

export function useRouter(){
    return {locale, pathname, asPath: pathname+location.search+location.hash,
        push: url=>location.assign(url)};
}

export default function Link({href, children}){
    let url = new URL('/'+locale+href, location.origin);
    let webapp = new URL(location.href).searchParams.get('webapp');
    if (webapp)
        url.searchParams.set('webapp', webapp);
    return React.cloneElement(children, {href: redirect(url.pathname) || url.href});
}
