import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';
import json6 from 'json-6';
export {Trans, useTranslation} from 'react-i18next';

// Run the pages' existing getStaticProps in the browser.
export async function serverSideTranslations(locale, namespaces){
    let resources = {};
    await Promise.all(namespaces.map(async ns=>{
        let res = await fetch('/locales/'+locale+'/'+ns+'.json6');
        if (!res.ok)
            throw Error('Loading '+res.url+' failed: '+res.status);
        resources[ns] = json6.parse(await res.text());
    }));
    await i18n.use(initReactI18next).init({lng: locale, ns: namespaces,
        defaultNS: 'common', resources: {[locale]: resources},
        interpolation: {escapeValue: false}});
    return {};
}
