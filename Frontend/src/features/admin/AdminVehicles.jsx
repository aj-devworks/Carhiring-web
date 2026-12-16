import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Plus, Trash2 } from "lucide-react";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { useVehicles } from "../../hooks/useVehicles";
import { photos } from "../vehicles/photos";

function AdminVehicles() {
  const { vehicles, addVehicle, updatePrice, toggleAvailable, removeVehicle } =
    useVehicles();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      type: "car",
      transmission: "Automatic",
      fuel: "Petrol",
      image: "",
    },
  });

  const preview = watch("image");

  const onSubmit = (data) => {
    // Mock for now. We'll save through the API later.
    addVehicle({
      id: Date.now(),
      name: data.name,
      type: data.type,
      image: data.image,
      seats: Number(data.seats),
      transmission: data.transmission,
      fuel: data.fuel,
      pricePerDay: Number(data.pricePerDay),
      available: true,
    });
    toast.success("Vehicle added");
    reset();
  };

  const handleRemove = (id) => {
    removeVehicle(id);
    toast.success("Vehicle removed");
  };

  const selectClass =
    "w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-yellow-500";

  return (
    <section className="px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-display text-3xl font-bold text-gray-900">
          Manage Vehicles
        </h1>
        <p className="mt-2 text-gray-600">
          Add vehicles and set their daily rental prices.
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-8 grid gap-5 rounded-2xl bg-white p-8 shadow-lg md:grid-cols-3"
        >
          <Input
            label="Vehicle Name"
            placeholder="Toyota Prado"
            error={errors.name?.message}
            {...register("name", { required: "Name is required" })}
          />

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Type
            </label>
            <select className={selectClass} {...register("type")}>
              <option value="car">Car</option>
              <option value="bike">Bike</option>
              <option value="group">Group</option>
            </select>
          </div>

          <Input
            label="Price per Day (KES)"
            type="number"
            placeholder="12000"
            error={errors.pricePerDay?.message}
            {...register("pricePerDay", {
              required: "Price is required",
              min: { value: 1, message: "Must be greater than 0" },
            })}
          />

          <Input
            label="Seats"
            type="number"
            placeholder="5"
            error={errors.seats?.message}
            {...register("seats", {
              required: "Seats is required",
              min: { value: 1, message: "At least 1 seat" },
            })}
          />

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Transmission
            </label>
            <select className={selectClass} {...register("transmission")}>
              <option>Automatic</option>
              <option>Manual</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Fuel
            </label>
            <select className={selectClass} {...register("fuel")}>
              <option>Petrol</option>
              <option>Diesel</option>
              <option>Hybrid</option>
              <option>Electric</option>
              <option value="tourist">Tourist</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Vehicle Photo
            </label>
            <select
              className={selectClass}
              {...register("image", { required: "Please choose a photo" })}
            >
              <option value="">Select a photo</option>
              {photos.map((p) => (
                <option key={p.src} value={p.src}>
                  {p.label}
                </option>
              ))}
            </select>
            {errors.image && (
              <p className="mt-1 text-sm text-red-600">
                {errors.image.message}
              </p>
            )}
            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="mt-3 h-32 w-48 rounded-lg object-cover"
              />
            )}
          </div>

          <div className="flex items-end">
            <Button type="submit" className="w-full">
              <span className="inline-flex items-center justify-center gap-2">
                <Plus size={18} /> Add Vehicle
              </span>
            </Button>
          </div>
        </form>

        <div className="mt-10 overflow-x-auto rounded-2xl bg-white shadow-lg">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-6 py-4">Photo</th>
                <th className="px-6 py-4">Vehicle</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Price / Day (KES)</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map((v) => (
                <tr key={v.id} className="border-t">
                  <td className="px-6 py-4">
                    <img
                      src={v.image}
                      alt={v.name}
                      className="h-12 w-16 rounded-lg object-cover"
                    />
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">
                    {v.name}
                  </td>
                  <td className="px-6 py-4 capitalize text-gray-600">
                    {v.type}
                  </td>
                  <td className="px-6 py-4">
                    <input
                      type="number"
                      value={v.pricePerDay}
                      onChange={(e) => updatePrice(v.id, e.target.value)}
                      className="w-28 rounded-lg border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-yellow-500"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => toggleAvailable(v.id)}
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        v.available
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {v.available ? "Available" : "Booked"}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleRemove(v.id)}
                      className="text-red-500 hover:text-red-700"
                      aria-label={`Remove ${v.name}`}
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default AdminVehicles;
