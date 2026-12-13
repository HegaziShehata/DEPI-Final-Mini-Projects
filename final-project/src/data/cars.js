const photoIds = [
  "photo-1618843479313-40f8afb4b4d8",
  "photo-1555215695-3004980ad54e",
  "photo-1552519507-da3b142c6e3d",
  "photo-1492144534655-ae79c964c9d7",
  "photo-1606664515524-ed2f786a0bd6",
  "photo-1503376780353-7e6692767b70",
];

const models = [
  ["A 200 Sedan", "Sedan", 95, "Petrol", 5],
  ["A 220 Sedan", "Sedan", 110, "Petrol", 5],
  ["A 250 4MATIC Sedan", "Sedan", 125, "Petrol", 5],
  ["C 200 Sedan", "Sedan", 135, "Petrol", 5],
  ["C 300 Sedan", "Sedan", 155, "Petrol", 5],
  ["C 300 4MATIC Sedan", "Sedan", 165, "Petrol", 5],
  ["E 200 Sedan", "Luxury", 175, "Petrol", 5],
  ["E 300 Sedan", "Luxury", 195, "Petrol", 5],
  ["E 450 4MATIC Sedan", "Luxury", 220, "Hybrid", 5],
  ["S 500 4MATIC Sedan", "Luxury", 340, "Hybrid", 5],
  ["S 580 4MATIC Sedan", "Luxury", 390, "Hybrid", 5],
  ["CLA 250 Coupe", "Coupe", 145, "Petrol", 5],
  ["CLE 300 Coupe", "Coupe", 185, "Petrol", 4],
  ["CLE 450 4MATIC Coupe", "Coupe", 215, "Hybrid", 4],
  ["AMG GT 55 Coupe", "Sports", 420, "Petrol", 2],
  ["AMG GT 63 Coupe", "Sports", 490, "Petrol", 2],
  ["GLA 250 SUV", "SUV", 145, "Petrol", 5],
  ["GLB 250 SUV", "SUV", 155, "Petrol", 7],
  ["GLC 300 SUV", "SUV", 175, "Petrol", 5],
  ["GLC 300 4MATIC Coupe", "SUV", 190, "Petrol", 5],
  ["GLE 350 SUV", "SUV", 220, "Petrol", 5],
  ["GLE 450 4MATIC SUV", "SUV", 255, "Hybrid", 5],
  ["GLE 580 4MATIC SUV", "SUV", 310, "Hybrid", 5],
  ["GLS 450 4MATIC SUV", "SUV", 295, "Hybrid", 7],
  ["GLS 580 4MATIC SUV", "SUV", 360, "Hybrid", 7],
  ["G 550 SUV", "SUV", 390, "Petrol", 5],
  ["Mercedes-AMG G 63", "SUV", 560, "Petrol", 5],
  ["Mercedes-AMG GLE 53 Coupe", "SUV", 330, "Hybrid", 5],
  ["Mercedes-AMG GLS 63", "SUV", 490, "Hybrid", 7],
  ["Mercedes-Maybach S 580 4MATIC Sedan", "Luxury", 430, "Hybrid", 5],
  ["Mercedes-Maybach GLS 600 SUV", "Luxury", 470, "Hybrid", 5],
  ["EQA 350 4MATIC", "Electric", 185, "Electric", 5],
  ["EQB 350 4MATIC", "Electric", 205, "Electric", 7],
  ["EQE 350+ Sedan", "Electric", 225, "Electric", 5],
  ["EQE 500 4MATIC SUV", "Electric", 275, "Electric", 5],
  ["EQS 450+ Sedan", "Electric", 320, "Electric", 5],
  ["EQS 580 4MATIC Sedan", "Electric", 385, "Electric", 5],
  ["EQS 580 4MATIC SUV", "Electric", 410, "Electric", 5],
].map(([model, category, price, fuel, seats], index) => {
  const year = index % 3 === 0 ? 2026 : 2025;
  const images = [0, 1, 2, 3].map(
    (offset) =>
      `https://images.unsplash.com/${photoIds[(index + offset) % photoIds.length]}?auto=format&fit=crop&w=1200&q=85`,
  );
  const fallback = "/car-fallbacks/car.svg";
  return {
    id: index + 1,
    name: model.startsWith("Mercedes-") ? model : `Mercedes-Benz ${model}`,
    brand: "Mercedes-Benz",
    category,
    year,
    price,
    seats,
    transmission: "Automatic",
    fuel,
    image: images[0],
    images,
    fallback,
    description: `${year} ${model} — discover refined Mercedes-Benz comfort, confident performance and thoughtful technology, ready for your next journey.`,
  };
});

export default models;
