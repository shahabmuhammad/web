import type { Metadata } from 'next';
import Content from '../content/en/404';
import copy from '../content/en/meta.json';
import { sans } from '../lib/fonts';
import './globals.css';
import './design.css';

export const metadata: Metadata = { title: copy['404'].title, description: copy['404'].description };

export default function NotFound(){return <html data-theme="studio" lang="en" dir="ltr" className={sans.variable}><body><Content/></body></html>;}
