import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  url?: string;
  type?: string;
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  tags?: string[];
  location?: {
    name: string;
    address: string;
    city: string;
    region: string;
    country: string;
  };
}

const defaultKeywords = [
  'digital agency', 'creative agency', 'web design', 'branding', 'UI UX design',
  'web development', 'digital marketing', 'brand identity', 'app development',
  'NOVA Digital', 'creative studio', 'design agency', 'San Francisco',
  'motion design', 'design systems', 'ecommerce', 'fintech design',
];

export default function SEO({
  title,
  description,
  keywords = [],
  image = 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200',
  url = typeof window !== 'undefined' ? window.location.href : 'https://novadigital.com',
  type = 'website',
  publishedTime,
  modifiedTime,
  author,
  tags = [],
  location,
}: SEOProps) {
  const fullTitle = `${title} | NOVA Digital`;
  const allKeywords = [...new Set([...defaultKeywords, ...keywords, ...tags])].join(', ');

  const structuredData: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': type === 'article' ? 'BlogPosting' : 'WebPage',
      headline: title,
      description: description,
      url: url,
      image: image,
      ...(author && { author: { '@type': 'Person', name: author } }),
      ...(publishedTime && { datePublished: publishedTime }),
      ...(modifiedTime && { dateModified: modifiedTime }),
      publisher: {
        '@type': 'Organization',
        name: 'NOVA Digital',
        logo: {
          '@type': 'ImageObject',
          url: 'https://novadigital.com/logo.png',
        },
      },
    },
  ];

  if (location) {
    structuredData.push({
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'NOVA Digital',
      description: 'Creative digital agency specializing in brand identity, web design, and digital strategy.',
      url: 'https://novadigital.com',
      telephone: '+1-415-555-1234',
      email: 'hello@novadigital.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: location.address,
        addressLocality: location.city,
        addressRegion: location.region,
        addressCountry: location.country,
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 37.7749,
        longitude: -122.4194,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '09:00',
          closes: '18:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: 'Saturday',
          opens: '10:00',
          closes: '16:00',
        },
      ],
      priceRange: '$$$',
      sameAs: [
        'https://twitter.com/novadigital',
        'https://instagram.com/novadigital',
        'https://linkedin.com/company/novadigital',
        'https://dribbble.com/novadigital',
      ],
    });
  }

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={allKeywords} />
      <meta name="author" content={author || 'NOVA Digital'} />
      <meta name="robots" content="index, follow" />
      <meta name="geo.region" content="US-CA" />
      <meta name="geo.placename" content="San Francisco" />
      <meta name="geo.position" content="37.7749;-122.4194" />
      <meta name="ICBM" content="37.7749, -122.4194" />

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content="NOVA Digital" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:see_also" content="https://twitter.com/novadigital" />
      <meta property="og:see_also" content="https://linkedin.com/company/novadigital" />
      <meta property="og:see_also" content="https://instagram.com/novadigital" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@novadigital" />
      <meta name="twitter:creator" content="@novadigital" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Article specific */}
      {type === 'article' && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {type === 'article' && modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}
      {type === 'article' && author && (
        <meta property="article:author" content={author} />
      )}
      {tags.map((tag, i) => (
        <meta key={i} property="article:tag" content={tag} />
      ))}

      {/* Canonical */}
      <link rel="canonical" href={url} />

      {/* Structured Data */}
      {structuredData.map((data, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(data)}
        </script>
      ))}
    </Helmet>
  );
}
