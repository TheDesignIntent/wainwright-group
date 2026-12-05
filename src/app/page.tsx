import { Landing } from "@/components/landing";
import {
  getCauses,
  getListings,
  getServices,
  getSite,
  getTestimonials,
  getVideos,
} from "@/lib/content";

export default async function HomePage() {
  const [site, services, testimonials, causes, listings, videos] =
    await Promise.all([
      getSite(),
      getServices(),
      getTestimonials(),
      getCauses(),
      getListings(),
      getVideos(),
    ]);

  return (
    <Landing
      site={site}
      services={services}
      testimonials={testimonials}
      causes={causes}
      listings={listings}
      videos={videos}
    />
  );
}
