import type { Status } from "./site";

type ContactDetails = {
  emails: readonly string[];
  whatsappNumber: string;
  status: Status;
};

// Contact channels confirmed by Baduz for publication.
export const confirmedDetails: ContactDetails = {
  emails: ["info@baduz.co.ke", "enquiry@baduz.co.ke"],
  whatsappNumber: "+254112738100",
  status: "approved",
};
