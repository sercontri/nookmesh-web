// La página del buscador (docusaurus-search-local) pone su propio título sin la marca. Lo repetimos como en el resto
// de la web: «Buscar en la documentación - NookMesh». El <Head> de después gana al de la página original.
import React from 'react';
import Head from '@docusaurus/Head';
import {useLocation} from '@docusaurus/router';
import {translate} from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import SearchPage from '@theme-original/SearchPage';

export default function SearchPageConMarca(props) {
  const {siteConfig} = useDocusaurusContext();
  const q = new URLSearchParams(useLocation().search).get('q');
  const titulo = q
    ? translate({id: 'theme.SearchPage.existingResultsTitle', message: 'Search results for "{query}"'}, {query: q})
    : translate({id: 'theme.SearchPage.emptyResultsTitle', message: 'Search the documentation'});
  return (
    <>
      <SearchPage {...props} />
      <Head>
        <title>{`${titulo} ${siteConfig.titleDelimiter} ${siteConfig.title}`}</title>
      </Head>
    </>
  );
}
