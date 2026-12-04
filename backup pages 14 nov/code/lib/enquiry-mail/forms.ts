// Form definitions shared by every site form. Field order here is the row
// order in the lead email. To add a form: add an entry here, then call
// submitEnquiry("<formType>", { ...fields }) from the React side (and add
// the type to EnquiryFormType in lib/enquiry.ts).

export type FieldType = "text" | "email" | "phone" | "multiline" | "list";

export type FieldDef = {
  label: string;
  required: boolean;
  type?: FieldType;
};

export type FormDef = {
  name: string;
  badge: string;
  fields: Record<string, FieldDef>;
};

export const FORMS: Record<string, FormDef> = {
  contact: {
    name: "Contact Us Form",
    badge: "New Contact Enquiry",
    fields: {
      name: { label: "Name", required: true },
      email: { label: "Email", required: true, type: "email" },
      phone: { label: "Phone", required: true, type: "phone" },
      message: { label: "Message", required: false, type: "multiline" },
    },
  },
  quote: {
    name: "Get a Quote Form",
    badge: "New Quote Request",
    fields: {
      name: { label: "Name", required: true },
      email: { label: "Email", required: true, type: "email" },
      phone: { label: "Phone", required: true, type: "phone" },
      address: { label: "Postal Address", required: true },
      interests: { label: "Interested In", required: false, type: "list" },
      enquiry: { label: "Enquiry", required: true, type: "multiline" },
    },
  },
};
