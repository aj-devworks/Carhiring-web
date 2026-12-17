export const vehicles = [
  {
    id: 1,
    name: "Toyota Prado",
    type: "car",
    image: "../../../public/photos/car1.jpeg",
    seats: 7,
    transmission: "Automatic",
    fuel: "Diesel",
    pricePerDay: 12000,
    available: true,
  },
  {
    id: 2,
    name: "Honda CB500",
    type: "car",
    image: "../../../public/photos/car2.jpeg",
    seats: 2,
    transmission: "Manual",
    fuel: "Petrol",
    pricePerDay: 3500,
    available: true,const setAvailability = (id, available) => {
  setVehicles((prev) =>
    prev.map((v) => (v.id === id ? { ...v, available } : v))
  );
};
  },
  {
    id: 3,
    name: "Toyota Hiace",
    type: "car",
    image: "../../../public/photos/car3.jpeg",
    seats: 14,
    transmission: "Manual",
    fuel: "Diesel",
    pricePerDay: 9000,
    available: true,
  },
];
