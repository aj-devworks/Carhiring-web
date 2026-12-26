import { useMemo } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Plus, Trash2 } from "lucide-react";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { useVehicles } from "../../hooks/useVehicles";
import client, { getErrorMessage, imageUrl } from "../../api/client";

function AdminVehicles() {
  const { vehicles, loading, refresh } = useVehicles();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { type: "car", transmission: "Automatic", fuel: "Petrol" },
  });

  const imageFile = watch("image");
  const preview = useMemo(
    () => (imageFile?.[0] ? URL.createObjectURL(imageFile[0]) : null),
    [imageFile],
  );

  const onSubmit = async (data) => {
    const form = new FormData();
    form.append("name", data.name);
    form.append("type", data.type);
    form.append("seats", data.seats);
    form.append("transmission", data.transmission);
    form.append("fuel", data.fuel);
    form.append("pricePerDay", data.pricePerDay);
    form.append("image", data.image[0]);

    try {
      await client.post("/vehicles", form);
      toast.success("Vehicle added");
      reset();
      refresh();
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  const updateVehicle = async (id, changes, successMessage) => {
    try {
      await client.patch(`/vehicles/${id}`, changes);
      if (successMessage) toast.success(successMessage);
      refresh();
    } catch (error) {
      toast.error(getErrorMessage(error));
      refresh();
    }
  };

  const handlePriceBlur = (vehicle, value) => {
    const price = Number(value);
    if (!price || price === vehicle.pricePerDay) return;
    updateVehicle(vehicle.id, { pricePerDay: price }, "Price updated");
  };

  const handlePhotoChange = async (vehicle, event) => {
    const file = event.target.files?.[0];
    event.target.value = ""; // lets the same file be chosen again later
    if (!file) return;

    const form = new FormData();
    form.append("image", file);

    const toastId = toast.loading("Uploading photo...");
    try {
      await client.patch(`/vehicles/${vehicle.id}`, form);
      toast.success("Photo updated", { id: toastId });
      refresh();
    } catch (error) {
      toast.error(getErrorMessage(error), { id: toastId });
    }
  };

  const handleRemove = async (vehicle) => {
    if (!window.confirm(`Delete ${vehicle.name}?`)) return;
    try {
      await client.delete(`/vehicles/${vehicle.id}`);
      toast.success("Vehicle removed");
      refresh();
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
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
              <option value="tourist">Tourist</option>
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
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Vehicle Photo
            </label>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm file:mr-4 file:rounded-full file:border-0 file:bg-yellow-500 file:px-4 file:py-2 file:font-semibold file:text-gray-900 hover:file:bg-yellow-400"
              {...register("image", { required: "Photo is required" })}
            />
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
            <Button type="submit" disabled={isSubmitting} className="w-full">
              <span className="inline-flex items-center justify-center gap-2">
                <Plus size={18} />
                {isSubmitting ? "Adding..." : "Add Vehicle"}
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
                    <label className="block w-16 cursor-pointer">
                      <img
                        src={imageUrl(v.image)}
                        alt={v.name}
                        className="h-12 w-16 rounded-lg bg-gray-100 object-cover"
                      />
                      <span className="mt-1 block text-center text-[11px] font-medium text-yellow-700 hover:underline">
                        Change
                      </span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={(e) => handlePhotoChange(v, e)}
                      />
                    </label>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">
                    {v.name}
                  </td>
                  <td className="px-6 py-4 capitalize text-gray-600">
                    {v.type}
                  </td>
                  <td className="px-6 py-4">
                    <input
                      key={`${v.id}-${v.pricePerDay}`}
                      type="number"
                      defaultValue={v.pricePerDay}
                      onBlur={(e) => handlePriceBlur(v, e.target.value)}
                      className="w-28 rounded-lg border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-yellow-500"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() =>
                        updateVehicle(v.id, { available: !v.available })
                      }
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        v.available
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {v.available ? "Available" : "Unavailable"}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleRemove(v)}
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

          {loading && (
            <p className="p-6 text-center text-gray-500">Loading...</p>
          )}
        </div>
      </div>
    </section>
  );
}

export default AdminVehicles;
