export const SITE_URL = 'https://www.thinkthenrun.com'

export const ORGANIZATION_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`

export const organization = {
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: 'ThinkThenRun',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.png`,
}

export const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: 'ThinkThenRun',
  url: SITE_URL,
  description: 'AI로 서비스를 만들고 운영하며, AI를 쓰면서 배운 것을 기록하는 개인 홈페이지입니다.',
  inLanguage: 'ko',
  publisher: { '@id': ORGANIZATION_ID },
}

export const webPage = (path: string, name: string, description: string) => ({
  '@type': 'WebPage',
  '@id': `${SITE_URL}${path}#webpage`,
  url: `${SITE_URL}${path}`,
  name,
  description,
  inLanguage: 'ko',
  isPartOf: { '@id': WEBSITE_ID },
  publisher: { '@id': ORGANIZATION_ID },
})

export const collectionPage = (
  path: string,
  name: string,
  description: string,
  items: { slug: string; title: string }[]
) => ({
  '@type': 'CollectionPage',
  '@id': `${SITE_URL}${path}#page`,
  url: `${SITE_URL}${path}`,
  name,
  description,
  inLanguage: 'ko',
  isPartOf: { '@id': WEBSITE_ID },
  publisher: { '@id': ORGANIZATION_ID },
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `${SITE_URL}/insights/${item.slug}`,
      name: item.title,
    })),
  },
})

export const breadcrumbList = (
  items: { name: string; url: string }[]
) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
})

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString()
