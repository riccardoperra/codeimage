import {createFileRoute} from '@tanstack/solid-router';
import {lazy} from 'solid-js';
import {NoHydration} from 'solid-js/web';
import {CommandMenu} from '~/components/CommandMenu/CommandMenu';
import {CommandMenuTrigger} from '~/components/CommandMenu/CommandMenuTrigger';
import {createCommandMenu} from '~/components/CommandMenu/createCommandMenu';
import {metaCopy, studioCopy} from '~/content/copy';
import {faqJsonLd} from '~/content/faq';
import {
  cliNpmUrl,
  editorUrl,
  ogImageUrl,
  repositoryUrl,
  websiteUrl,
} from '~/core/constants';
import {loadRepositoryStars} from '~/core/repositoryStats';
import {createHeroEditor} from '~/sections/Hero/heroEditor';
import {Hero} from '~/sections/Hero/Hero';
import {Nav} from '~/sections/Nav/Nav';

const Animate = lazy(() => import('~/sections/Animate/Animate'));
const Looks = lazy(() => import('~/sections/Looks/Looks'));
const Annotate = lazy(() => import('~/sections/Annotate/Annotate'));
const Export = lazy(() => import('~/sections/Export/Export'));
const Cli = lazy(() => import('~/sections/Cli/Cli'));
const Agents = lazy(() => import('~/sections/Agents/Agents'));
const Faq = lazy(() => import('~/sections/Faq/Faq'));
const CodeUi = lazy(() => import('~/sections/CodeUi/CodeUi'));
const OpenSource = lazy(() => import('~/sections/OpenSource/OpenSource'));
const Closing = lazy(() => import('~/sections/Closing/Closing'));
const Footer = lazy(() => import('~/sections/Footer/Footer'));

const softwareApplication = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: metaCopy.siteName,
  url: websiteUrl,
  description: metaCopy.description,
  image: ogImageUrl,
  installUrl: editorUrl,
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Web',
  author: {'@type': 'Person', name: metaCopy.author},
  sameAs: [repositoryUrl, cliNpmUrl],
  offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
  license: 'https://opensource.org/licenses/MIT',
};

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      {title: metaCopy.title},
      {name: 'description', content: metaCopy.description},
      {property: 'og:type', content: 'website'},
      {property: 'og:site_name', content: metaCopy.siteName},
      {property: 'og:url', content: websiteUrl},
      {property: 'og:title', content: metaCopy.title},
      {property: 'og:description', content: metaCopy.description},
      {property: 'og:image', content: ogImageUrl},
      {property: 'og:image:width', content: String(metaCopy.ogImageWidth)},
      {property: 'og:image:height', content: String(metaCopy.ogImageHeight)},
      {property: 'og:image:alt', content: metaCopy.ogImageAlt},
      {name: 'twitter:card', content: 'summary_large_image'},
      {name: 'twitter:title', content: metaCopy.title},
      {name: 'twitter:description', content: metaCopy.description},
      {name: 'twitter:image', content: ogImageUrl},
      {name: 'twitter:image:alt', content: metaCopy.ogImageAlt},
      {'script:ld+json': softwareApplication},
      {'script:ld+json': faqJsonLd},
    ],
    links: [{rel: 'canonical', href: websiteUrl}],
  }),
  loader: async () => ({stars: await loadRepositoryStars()}),
  component: Home,
});

function Home() {
  const data = Route.useLoaderData();
  const editor = createHeroEditor();
  const commandMenu = createCommandMenu();

  return (
    <>
      <Nav />
      <main id="main">
        <Hero
          editor={editor}
          stars={data().stars}
          commands={
            <CommandMenuTrigger
              controller={commandMenu}
              label={studioCopy.commands}
              search
            />
          }
        />
        <Animate />
        <Agents />
        <Looks />
        <Annotate editor={editor} commandMenu={commandMenu} />
        <NoHydration>
          <Export />
        </NoHydration>
        <Cli />
        <Faq />
        <CodeUi />
        <NoHydration>
          <OpenSource />
        </NoHydration>
        <Closing editor={editor} />
      </main>
      <NoHydration>
        <Footer />
      </NoHydration>
      <CommandMenu
        controller={commandMenu}
        editor={editor}
        reveal={() => scrollTo({top: 0})}
      />
    </>
  );
}
