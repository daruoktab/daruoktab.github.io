<script lang="ts">
  import './layout.css';
  import { page } from '$app/state';
  import icon from '$lib/assets/images/tangent.webp';
  import profileImage from '$lib/assets/images/image1-1024.webp';

  const siteUrl = 'https://daruoktab.dev';
  const siteTitle = $derived(page.data.title ?? 'Page not found | Daru Okta Buana');
  const canonical = $derived(page.data.canonical ?? new URL(page.url.pathname, siteUrl).href);
  const siteDescription = $derived(
    page.data.description ??
      'Daru Okta Buana is an AI/ML Engineer specializing in artificial intelligence, machine learning models, RAG pipelines, and deep learning. Explore projects in scaling AI models.',
  );
  const structuredData = $derived({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        name: 'Daru Okta Buana',
        alternateName: 'Daru',
        url: siteUrl,
        image: `${siteUrl}${profileImage}`,
        jobTitle: 'AI/ML Engineer',
        email: 'daruoktab@gmail.com',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bekasi',
          addressCountry: 'Indonesia',
        },
        description:
          'I am an AI/ML Engineer with a focus on designing, training, and deploying deep learning models, RAG pipelines, and intelligent applications.',
        sameAs: [
          'https://github.com/daruoktab',
          'https://www.linkedin.com/in/daru-okta-buana/',
          'https://www.instagram.com/daruoktabuana/',
        ],
        knowsAbout: [
          'Artificial Intelligence',
          'Machine Learning',
          'Deep Learning',
          'Python',
          'PyTorch',
          'TensorFlow',
          'RAG pipelines',
          'Large Language Models',
        ],
      },
      {
        '@type': 'WebSite',
        name: 'Daru Okta Buana - AI/ML Engineer',
        url: siteUrl,
        description:
          'Daru Okta Buana is an AI/ML Engineer specializing in artificial intelligence, machine learning models, RAG pipelines, and deep learning. Explore projects in scaling AI models.',
        author: { '@type': 'Person', name: 'Daru Okta Buana' },
      },
    ],
  });

  let { children } = $props();
</script>

<svelte:head>
  <title>{siteTitle}</title>
  <meta name="description" content={siteDescription} />
  <meta
    name="keywords"
    content="Daru Okta Buana, AI Engineer, ML Engineer, AI/ML, Python, TensorFlow, PyTorch, RAG pipelines, Large Language Models, Deep Learning, Portfolio"
  />
  <meta name="author" content="Daru Okta Buana" />
  <meta name="robots" content={page.status === 404 ? 'noindex, follow' : 'index, follow'} />
  <meta name="theme-color" content="#ffffff" />
  <link rel="canonical" href={canonical} />
  <meta property="og:type" content="website" />
  <meta property="og:url" content={canonical} />
  <meta property="og:title" content={siteTitle} />
  <meta property="og:description" content={siteDescription} />
  <meta property="og:image" content={`${siteUrl}${profileImage}`} />
  <meta property="og:image:alt" content="Daru Okta Buana profile portrait" />
  <meta property="og:site_name" content="Daru Okta Buana" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content={siteTitle} />
  <meta name="twitter:description" content={siteDescription} />
  <meta name="twitter:image" content={`${siteUrl}${profileImage}`} />
  <meta name="twitter:image:alt" content="Daru Okta Buana profile portrait" />
  {@html `${String.fromCharCode(60)}script type="application/ld+json">${JSON.stringify(
    structuredData,
  ).replace(/</g, '\\u003c')}${String.fromCharCode(60)}/script>`}
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
  <link
    href="https://fonts.googleapis.com/css2?family=Caveat:wght@400..700&family=Google+Sans:ital,opsz,wght@0,17..18,400..700;1,17..18,400..700&display=swap"
    rel="stylesheet"
  />
  <link rel="icon" href={icon} />
</svelte:head>
{@render children()}
