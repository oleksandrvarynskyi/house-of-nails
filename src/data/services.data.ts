export type Service = {
  id: string;
  name: string;
  vagaroName: string;
  price: number | null;
  bookingUrl: string;
};

export type ServiceCategory = {
  id: string;
  title: string;
  services: Service[];
};

const BOOKING_URL = "https://www.vagaro.com/houseofnailsinc/book-now";

function createService(
  id: string,
  name: string,
  vagaroName: string,
  price: number | null,
): Service {
  const params = new URLSearchParams({
    V3ServiceId: id,
    ServiceName: vagaroName,
  });

  return {
    id,
    name,
    vagaroName,
    price,
    bookingUrl: `${BOOKING_URL}?${params.toString()}`,
  };
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "manicure",
    title: "Manicure",
    services: [
      createService(
        "cBNHh3YBqahFJ7aGrb-iwQ==",
        "Full Gel Removal + Manicure (No Polish)",
        "Full gel removal+manicure (no polish)",
        57.75,
      ),
      createService(
        "UO2li3KEDqJtJRz3BsPgFw==",
        "Manicure + Regular Polish",
        "Manicure+regular polish",
        57.75,
      ),
      createService(
        "fX1HKB72htKoixRCiAy5kg==",
        "Manicure (No Polish)",
        "Manicure (no polish)",
        52.5,
      ),
      createService(
        "MLDGnyIzNj7tHRGmf6ByrA==",
        "Manicure + Gel Polish",
        "Manicure +gel polish",
        63,
      ),
      createService(
        "4w~sNYanYf6FIekrd~Z53Q==",
        "Manicure + Gel Polish (Hard Gel)",
        "Manicure +gel polish (hard gel)",
        70.35,
      ),
      createService(
        "XaYrFEiN3MzaYmpgeGPIBQ==",
        "Nail Extensions Refill + Manicure",
        "Nail extensions refill+manicure",
        70.35,
      ),
      createService(
        "GI9fzb-0ktO0SaBNapvHfA==",
        "Nail Extensions (New Set) + Manicure",
        "Nail extension new set+manicure",
        90,
      ),
    ],
  },
  {
    id: "pedicure",
    title: "Pedicure",
    services: [
      createService(
        "9bMS3IlM3JiBcYR4X9fmfg==",
        "Pedicure (No Polish)",
        "Pedicure (no polish)",
        60.9,
      ),
      createService(
        "5gbI1LkbMuS~bfglFCJfgg==",
        "Male Pedicure",
        "Male pedicure",
        66.15,
      ),
      createService(
        "cOYR1iYB3KHWgqTTk24RnQ==",
        "Pedicure + Gel Polish (Toes Only)",
        "Pedicure toes only+gel polish (no feet)",
        71.4,
      ),
      createService(
        "mbByDHgVlmGUvziD7ovMjg==",
        "Pedicure + Gel Polish (Feet Included)",
        "Pedicure (feet inc.)+gel polish",
        78.75,
      ),
      createService(
        "XwdZCeL3P2eerwP9sr8KEQ==",
        "Pedicure + Regular Polish",
        "Pedicure+ regular polish",
        66.15,
      ),
    ],
  },
  {
    id: "combined",
    title: "2-in-1 Services",
    services: [
      createService(
        "CP4CaTf5rLKGINCNmzK59A==",
        "Manicure + Pedicure",
        "Manicure + pedicure",
        107.5,
      ),
      createService(
        "UpUnyUo-dDy2c9YS0QwsvQ==",
        "Regular Polish Manicure + Regular Polish Pedicure",
        "Mani reg polish+pedi reg polish",
        122.75,
      ),
      createService(
        "nQgJ0naE5o4nr9ImQHvvJw==",
        "Regular Polish Manicure + Gel Polish Pedicure",
        "Mani reg polish+pedi gel polish",
        null,
      ),
      createService(
        "D17DgdW1tfJQq~ulKEIcDw==",
        "Regular Polish Manicure + Pedicure (No Polish)",
        "Mani reg polish+pedi no polish",
        null,
      ),
      createService(
        "wKJGDiZO78ytlFaYTzKglQ==",
        "Gel Polish Manicure + Pedicure (No Polish)",
        "Mani gel polish+ pedi no polish",
        null,
      ),
      createService(
        "X0EVnRxDoWq7hCSlMtbldw==",
        "Manicure (No Polish) + Gel Polish Pedicure",
        "Mani n/polish+pedi gel polish",
        null,
      ),
      createService(
        "FhOvfaWhs2HFPF0e-z0S4g==",
        "Hard Gel Manicure + Regular Polish Pedicure",
        "Mani hard gel+pedi reg polish",
        null,
      ),
      createService(
        "IOiguZUxJmjuaqQkxCqMSw==",
        "Hard Gel Manicure + Gel Polish Pedicure",
        "Mani hard gel+pedi gel polish",
        null,
      ),
      createService(
        "7~hjncMWhgLXPy51sYdh~Q==",
        "Gel Polish Manicure + Regular Polish Pedicure",
        "Manic gel polish+Pedi reg polish",
        null,
      ),
      createService(
        "89y72bzfWPTdIVGv9ci5VQ==",
        "Gel Polish Manicure + Gel Polish Pedicure",
        "Mani gel polish+pedi gel polish",
        null,
      ),
    ],
  },
];
