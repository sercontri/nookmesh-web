// Títulos de pestaña con la marca siempre delante: «NookMesh · Página». Con muchas pestañas abiertas se ve de qué
// marca es cada una (regla de todas las webs Nook). Docusaurus, por defecto, la pone detrás («Página | NookMesh»).
import React from 'react';
import {TitleFormatterProvider} from '@docusaurus/theme-common/internal';

const formatter = ({title, siteTitle, titleDelimiter}) => {
  const t = title?.trim();
  if (!t || t === siteTitle || t.startsWith(`${siteTitle} ${titleDelimiter} `)) return t || siteTitle;
  return `${siteTitle} ${titleDelimiter} ${t}`;
};

export default function ThemeProviderTitleFormatter({children}) {
  return <TitleFormatterProvider formatter={formatter}>{children}</TitleFormatterProvider>;
}
