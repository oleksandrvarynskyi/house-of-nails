import { assetPath } from "@/utils/assetPath";

export type ServiceCategory = {
  id: string;
  title: string;
  description: string;
  startingPrice: number;
  images: string[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "manicure",
    title: "Manicure",
    description:
      "Precision care, elegant finishes and beautifully crafted nails.",
    startingPrice: 52.5,
    images: [assetPath("/images/services/manicure.webp")],
  },
  {
    id: "pedicure",
    title: "Pedicure",
    description:
      "Thoughtful foot and nail care for comfort and effortless beauty.",
    startingPrice: 60.9,
    images: [assetPath("/images/services/pedicure.webp")],
  },
  {
    id: "combined",
    title: "2-in-1 Experience",
    description:
      "Manicure and pedicure performed simultaneously by two nail technicians.",
    startingPrice: 107.5,
    images: [
      assetPath("/images/services/combined-manicure.webp"),
      assetPath("/images/services/combined-pedicure.webp"),
    ],
  },
];
