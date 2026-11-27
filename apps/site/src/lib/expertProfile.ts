export const EXPERT_PROFILE = {
  name: "Dr. Megan Vincze",
  title: "Dermatologist & Technology Specialist",
  image: "/img/dr-megan-vincze.png",
  yearsExperience: "10+",
  masksReviewed: 18,
  testingHours: "200+",
} as const;

export const EXPERT_PROFILE_BIO =
  "Dr. Megan Vincze is a dermatologist and beauty technology expert with over 10 years of experience in skincare and beauty technology. She reviewed 18 popular LED face masks over 200+ hours, comparing published wavelengths, light coverage, comfort, eye safety, neck treatment, usability, reviews, price, and customer support.";

export const CA_EXPERT_PROFILE = {
  name: "BestLedFaceMask.org Editorial Team",
  title: "Editorial Review",
  image: "/icon-192.png",
  yearsExperience: "Editorial",
  masksReviewed: 5,
  testingHours: "Comprehensive",
} as const;

export const CA_EXPERT_PROFILE_BIO =
  "Our editorial team compared 5 popular LED face masks available in Canada, evaluating them based on published specifications, verified user feedback, and editorial criteria including wavelengths, light coverage, comfort, eye safety, neck treatment, usability, price, and customer support.";

export const EDITORIAL_EXPERT_PROFILE = {
  name: "Best LED Face Mask Editorial Team",
  title: "Research & Editorial Team",
  image: "/icon-192.png",
  yearsExperience: "10+",
  masksReviewed: 18,
  testingHours: "200+",
} as const;

export function getExpertProfile(marketKey: string) {
  if (marketKey === "ca") {
    return CA_EXPERT_PROFILE;
  }
  return EXPERT_PROFILE;
}

export function getExpertProfileBio(marketKey: string) {
  if (marketKey === "ca") {
    return CA_EXPERT_PROFILE_BIO;
  }
  return EXPERT_PROFILE_BIO;
}
