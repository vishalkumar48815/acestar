import type { Metadata } from "next";
import { GalleryBrowser } from "@/components/media/gallery-browser";
import { ClosingCta } from "@/components/sections/home/closing-cta";
import { PageHero } from "@/components/solutions/page-hero";
import { Section, SectionHead } from "@/components/solutions/primitives";
import { getAlbums } from "@/server/content/media";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "Gallery - Acestar", path: "/gallery/" });

export default async function GalleryPage() {
  const albums = await getAlbums();

  return (
    <>
      <PageHero
        hero={{
          eyebrow: "Media · Gallery",
          title: "Moments that made us.",
          accent: "made us.",
          lead: "Summits, championships, conferences and award nights: a look at the people and events behind Acestar.",
          primary: { label: "Browse photos", href: "#photos" },
          secondary: { label: "Latest news", href: "/news" },
          crumbs: [{ label: "Home", href: "/" }, { label: "Media" }, { label: "Gallery" }],
          // Five real Acestar event photos as floating cards (scripts/hero-art/build-gallery-hero-cards.py),
          // kept in the same spot as the earlier artwork. Previous versions: gallery-hero-frames2 / gallery-hero-wall.
          image: { src: "/images/media/gallery-hero-cards.webp", width: 2880, height: 1100, alt: "" },
          imageDark: { src: "/images/media/gallery-hero-cards-dark.webp", width: 2880, height: 1100, alt: "" },
          imageFit: "backdrop",
          // No blurred full-width copy: blurring the photo cards only gives a grey smudge.
          ambient: false,
          // The art box is a fixed height on desktop, so the cards keep the same size at every width;
          // scale them down on narrower desktops so they stay clear of the headline.
          imageClass:
            "origin-[97%_46%] lg:max-[70rem]:scale-[0.66] min-[70rem]:max-[80rem]:scale-[0.76] min-[80rem]:max-[87.5rem]:scale-[0.88]",
        }}
      />

      <Section id="photos" labelledBy="photos-title" className="pt-0 lg:pt-4">
        <SectionHead
          align="center"
          eyebrow="Memories with Acestar"
          title="Every milestone, shared together."
          body="Since 2008, the moments with our customers, partners, students and team that keep us moving forward."
          id="photos-title"
          className="mb-10"
        />
        <GalleryBrowser albums={albums} />
      </Section>

      <ClosingCta />
    </>
  );
}
