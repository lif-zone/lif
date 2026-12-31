import React from 'react';
import ReactDOM from 'react-dom';
import {App_wrapper} from '../utils/context.js';
import {locale, pathname, redirect} from './router.js';
import './style.css';

// The original Next.js pages use JSX without importing React.
globalThis.React = React;
document.documentElement.lang = locale;
let page = pathname.slice(1) || 'index';
if (page=='dna' || page.startsWith('dna/')){
    // The DNA pages refer to webpack's generated name for their jQuery import.
    globalThis.jquery__WEBPACK_IMPORTED_MODULE_1__ = (await import('jquery')).default;
}
let root = document.body.appendChild(document.createElement('div'));
let destination = redirect(location.pathname);
if (destination)
    location.replace(destination);
else if (/^(index|about|team|use-cases|dna(\/[a-z_]+)*)$/.test(page)){
    let {default: Page, getStaticProps} = await import('../pages/'+page+'.js');
    let {props} = await getStaticProps({locale});
    ReactDOM.render(<App_wrapper><Page {...props}/></App_wrapper>, root);
    if (location.hash)
        document.getElementById(location.hash.slice(1))?.scrollIntoView();
} else
    ReactDOM.render(<a href="/">Page not found. Return to LIF</a>, root);
