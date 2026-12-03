import { getTestimonials } from "../lib/content/testimonials";
import { StudentTestimonialsGrid } from "./student-testimonials-grid";

/** Video stories: read on the server (YouTube playlist + editor text), shown by the client grid. */
export async function StudentTestimonials() {
  return <StudentTestimonialsGrid testimonials={await getTestimonials()} />;
}
