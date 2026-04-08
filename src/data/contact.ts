export const contactDetails = {
  companyName: "Rudisa Woninginrichting N.V.",
  brandName: "RUDISA",
  address: "Gemenelandsweg 98 - 100, Paramaribo, Suriname",
  phone: "+597 424-547",
  phoneHref: "tel:+597424547",
  email: "rudiswon@rudisa.net",
  emailHref: "mailto:rudiswon@rudisa.net",
  website: "https://www.rudisawi.com/",
  websiteLabel: "rudisawi.com",
  whatsapp: "+597 862-7660",
  whatsappHref: "https://wa.me/5978627660",
  whatsappMessage:
    "Hallo, ik heb uw website bezocht en ik wil graag meer informatie over jullie collectie en interieuradvies.",
  service: "In-store pickup",
} as const;

export const openingHours = [
  { day: "Maandag", hours: "08:00 - 16:30" },
  { day: "Dinsdag", hours: "08:00 - 16:30" },
  { day: "Woensdag", hours: "08:00 - 16:30" },
  { day: "Donderdag", hours: "08:00 - 16:30" },
  { day: "Vrijdag", hours: "08:00 - 16:30" },
  { day: "Zaterdag", hours: "08:00 - 13:00" },
] as const;

export const whatsappUrl = `${contactDetails.whatsappHref}?text=${encodeURIComponent(contactDetails.whatsappMessage)}`;