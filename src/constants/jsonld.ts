import type {
  BreadcrumbList,
  DryCleaningOrLaundry,
  FAQPage,
  Organization,
  Service,
  WebSite,
} from "schema-dts"

import { company, whatsapp } from "@/data/common.json"
import services from "@/data/services.json"

export const SITE = "https://amanikarpet.net"

/** The parent company's own site is the canonical home of its entity. */
export const PARENT_SITE = "https://badiuzzaman.co.id"

const ORGANIZATION_ID = `${PARENT_SITE}/#organization`
const BUSINESS_ID = `${SITE}/#localbusiness`
const WEBSITE_ID = `${SITE}/#website`

export const serviceId = (slug: string) => `${SITE}/layanan/${slug}/#service`

export const organizationSchema: Organization = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "PT Badiuzzaman Cipta Amani",
  url: PARENT_SITE,
  email: "badiuzzamanciptaamani@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Ruko Bumi Asri, Jl. Cikiray Kidul No. A6, Sukamanah",
    addressLocality: "Cisaat",
    addressRegion: "Jawa Barat",
    postalCode: "43152",
    addressCountry: "ID",
  },
  sameAs: [
    "https://www.instagram.com/badiuzzamanentrepreneur",
    "https://glints.com/id/companies/pt-badiuzzaman-cipta-amani/6d576fec-79db-4b96-a4cb-feebc88118c3",
    "https://companieshouse.id/badiuzzaman-cipta-amani",
  ],
  subOrganization: { "@id": BUSINESS_ID },
}

export const businessSchema: DryCleaningOrLaundry = {
  "@type": "DryCleaningOrLaundry",
  "@id": BUSINESS_ID,
  name: company.name,
  alternateName: ["Amani Karpet", "Laundry Karpet Sukabumi Amani"],
  slogan: company.tagline,
  description: company.description,
  url: `${SITE}/`,
  logo: `${SITE}/logo.png`,
  image: [`${SITE}/logo.png`, `${SITE}/images/hero.webp`, `${SITE}/images/car-cta.webp`],
  telephone: whatsapp.phone,
  hasMap: company.mapsUrl,
  currenciesAccepted: "IDR",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Ruko Bumi Asri, Jl. Cikiray-Cijambu No. A6, Sukamanah",
    addressLocality: "Cisaat",
    addressRegion: "Jawa Barat",
    postalCode: "43152",
    addressCountry: "ID",
  },
  areaServed: [
    { "@type": "City", name: "Kota Sukabumi" },
    { "@type": "AdministrativeArea", name: "Kabupaten Sukabumi" },
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "08:00",
    closes: "20:00",
  },
  knowsAbout: [
    "Laundry karpet",
    "Cuci karpet",
    "Cuci karpet masjid",
    "Antar jemput laundry",
    "Cuci sofa home service",
    "Cuci kasur home service",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Layanan laundry karpet",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@id": serviceId(s.id) },
    })),
  },
  parentOrganization: { "@id": ORGANIZATION_ID },
}

export const websiteSchema: WebSite = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE}/`,
  name: company.name,
  inLanguage: "id-ID",
  publisher: { "@id": BUSINESS_ID },
}

/** `image` is the page's absolute share-image URL (see ogImage in utils/images). */
export function serviceSchema(service: (typeof services)[number], image: string): Service {
  return {
    "@type": "Service",
    "@id": serviceId(service.id),
    name: `Cuci ${service.name} Sukabumi`,
    serviceType: "Laundry karpet",
    description: service.metaDescription,
    url: `${SITE}/layanan/${service.id}/`,
    image,
    provider: { "@id": BUSINESS_ID },
    areaServed: { "@type": "City", name: "Sukabumi" },
    offers: {
      "@type": "Offer",
      description: service.offer ?? "Gratis antar jemput untuk 3 km pertama dari workshop di Cisaat",
      priceCurrency: "IDR",
      availability: "https://schema.org/InStock",
    },
  }
}

export function faqSchema(items: { q: string; a: string }[]): FAQPage {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  }
}

/** `items` run from the home page down to the current page. */
export function breadcrumbSchema(items: { name: string; url: string }[]): BreadcrumbList {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: new URL(item.url, SITE).href,
    })),
  }
}

export const businessRef = { "@id": BUSINESS_ID }
export const websiteRef = { "@id": WEBSITE_ID }
