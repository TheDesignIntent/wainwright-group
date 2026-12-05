import { Landing } from "@/components/landing";
import {
  getCauses,
  getCoaching,
  getListings,
  getServices,
  getSite,
  getTestimonials,
  getVideos,
} from "@/lib/content";

export default async function HomePage() {
  const [site, services, testimonials, causes, listings, videos, coaching] =
    await Promise.all([
      getSite(),
      getServices(),
      getTestimonials(),
      getCauses(),
      getListings(),
      getVideos(),
      getCoaching(),
    ]);

  return (
    <Landing
      site={site}
      services={services}
      testimonials={testimonials}
      causes={causes}
      listings={listings}
      videos={videos}
      coaching={coaching}
    />
  );
}
