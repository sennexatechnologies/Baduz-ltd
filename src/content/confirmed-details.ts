import type { Status } from "./site";

type ContactDetails = {
  emails: readonly string[];
  whatsappNumber: string;
  phoneNumbers: readonly string[];
  status: Status;
};

// Contact channels confirmed by Baduz for publication.
export const confirmedDetails: ContactDetails = {
  emails: ["farzan@baduz.co.ke"],
  whatsappNumber: "+254112738100",
  phoneNumbers: ["0112738100", "0769786786"],
  status: "approved",
};
