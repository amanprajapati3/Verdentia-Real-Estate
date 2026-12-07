import estateData from "./realestate.json";

export type RawEstateData = typeof estateData;

export interface SectionProps<T = unknown> {
  data?: T;
  className?: string;
  contentClassName?: string;
  variant?: string;
  isEditable?: boolean;
  onUpdate?: (newData: Partial<T>) => void;
}

const sec = estateData.VerdantiaEstates.sections;

export type EstateBrandData = typeof sec.Brand.variants.EstateBrand1;
export type EstateHeaderData = typeof sec.Header.variants.EstateHeader1;
export type EstateBannerData = typeof sec.Banner.variants.EstateBanner1;
export type EstateAboutData = typeof sec.AboutSection.variants.EstateAbout1;
export type EstatePropertiesData = typeof sec.Properties.variants.EstateProperties1;
export type EstateGalleryData = typeof sec.Gallery.variants.EstateGallery1;
export type EstateStatsData = typeof sec.Stats.variants.EstateStats1;
export type EstateTestimonialData = typeof sec.Testimonial.variants.EstateTestimonial1;
export type EstateFaqData = typeof sec.Faq.variants.EstateFaq1;
export type EstateContactData = typeof sec.Contact.variants.EstateContact1;
export type EstateFooterData = typeof sec.Footer.variants.EstateFooter1;

export const site = {
  brand: sec.Brand.variants.EstateBrand1,
  navbar: sec.Header.variants.EstateHeader1,
  banner: sec.Banner.variants.EstateBanner1,
  about: sec.AboutSection.variants.EstateAbout1,
  properties: sec.Properties.variants.EstateProperties1,
  gallery: sec.Gallery.variants.EstateGallery1,
  stats: sec.Stats.variants.EstateStats1,
  testimonial: sec.Testimonial.variants.EstateTestimonial1,
  faq: sec.Faq.variants.EstateFaq1,
  contact: sec.Contact.variants.EstateContact1,
  footer: sec.Footer.variants.EstateFooter1,
};

export default estateData;