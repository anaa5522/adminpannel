
"use client";

import axios from "axios";
import { useState } from "react";
import { FiUploadCloud } from "react-icons/fi";

export default function AddProduct() {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    discountPrice: "",
    stock: "",
    description: "",
    status: "Active",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: "",
    });
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim())
      newErrors.name = "Please fill product name";

    if (!formData.category)
      newErrors.category = "Please select category";

    if (!formData.price)
      newErrors.price = "Please fill price";

    if (!formData.discountPrice)
      newErrors.discountPrice =
        "Please fill discount price";

    if (!formData.stock)
      newErrors.stock = "Please fill stock";

    if (!formData.description.trim())
      newErrors.description =
        "Please fill description";

    if (!image)
      newErrors.image = "Please upload image";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const addProduct = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setLoading(true);

      const data = new FormData();

      data.append("name", formData.name);
      data.append("category", formData.category);
      data.append("price", formData.price);
      data.append(
        "discountPrice",
        formData.discountPrice
      );
      data.append("stock", formData.stock);
      data.append(
        "description",
        formData.description
      );
      data.append("status", formData.status);
      data.append("image", image);

      const res = await axios.post(
        "${process.env.NEXT_PUBLIC_API_URL}/admin/products",
        data
      );

      if (res.data.success) {
        alert("Product Added Successfully");

        setFormData({
          name: "",
          category: "",
          price: "",
          discountPrice: "",
          stock: "",
          description: "",
          status: "Active",
        });

        setImage(null);
        setPreview("");
        setErrors({});
      }
    } catch (error) {
      console.log(error);
      alert("Product not added");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F2EA] py-10 lg:px-5 md:pt-16 pt-20 lg:pt-2">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-[#FCB13B] mb-8">
          Add New Product
        </h1>

        <form
          onSubmit={addProduct}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >

          {/* Product Name */}
          <div>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Product Name"
              className={`w-full border p-4 rounded-xl outline-none text-black
              ${
                errors.name
                  ? "border-red-500"
                  : "border-black"
              }`}
            />

            {errors.name && (
              <p className="text-red-500 text-sm mt-2">
                {errors.name}
              </p>
            )}
          </div>

          {/* Category */}
          <div>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={`w-full border p-4 rounded-xl outline-none text-black bg-white
              ${
                errors.category
                  ? "border-red-500"
                  : "border-black"
              }`}
            >
              <option value="">
                Select Category
              </option>

              <option value="GPS">
                GPS
              </option>

              <option value="WebRider">
                Web Rider
              </option>

              <option value="FuelSensor">
                Fuel Sensor
              </option>
            </select>

            {errors.category && (
              <p className="text-red-500 text-sm mt-2">
                {errors.category}
              </p>
            )}
          </div>

          {/* Price */}
          <div>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="Price"
              className={`w-full border p-4 rounded-xl outline-none text-black
              ${
                errors.price
                  ? "border-red-500"
                  : "border-black"
              }`}
            />

            {errors.price && (
              <p className="text-red-500 text-sm mt-2">
                {errors.price}
              </p>
            )}
          </div>

          {/* Discount Price */}
          <div>
            <input
              type="number"
              name="discountPrice"
              value={formData.discountPrice}
              onChange={handleChange}
              placeholder="Discount Price"
              className={`w-full border p-4 rounded-xl outline-none text-black
              ${
                errors.discountPrice
                  ? "border-red-500"
                  : "border-black"
              }`}
            />

            {errors.discountPrice && (
              <p className="text-red-500 text-sm mt-2">
                {errors.discountPrice}
              </p>
            )}
          </div>

          {/* Stock */}
          <div>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              placeholder="Stock"
              className={`w-full border p-4 rounded-xl outline-none text-black
              ${
                errors.stock
                  ? "border-red-500"
                  : "border-black"
              }`}
            />

            {errors.stock && (
              <p className="text-red-500 text-sm mt-2">
                {errors.stock}
              </p>
            )}
          </div>

          {/* Status */}
          <div>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full border border-black p-4 rounded-xl text-black bg-white"
            >
              <option value="Active">
                Active
              </option>

              <option value="Inactive">
                Inactive
              </option>
            </select>
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <textarea
              rows="5"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Product Description"
              className={`w-full border p-4 rounded-xl outline-none text-black
              ${
                errors.description
                  ? "border-red-500"
                  : "border-black"
              }`}
            />

            {errors.description && (
              <p className="text-red-500 text-sm mt-2">
                {errors.description}
              </p>
            )}
          </div>

          {/* Upload Image */}
          <div className="md:col-span-2">

            <label className="border-2 border-dashed border-gray-300 rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer hover:border-[#FCB13B] transition">

              <FiUploadCloud
                size={45}
                className="text-[#FCB13B]"
              />

              <p className="mt-3 text-gray-600">
                Click to Upload Product Image
              </p>

              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file =
                    e.target.files[0];

                  if (file) {
                    setImage(file);
                    setPreview(
                      URL.createObjectURL(
                        file
                      )
                    );

                    setErrors({
                      ...errors,
                      image: "",
                    });
                  }
                }}
              />
            </label>

            {errors.image && (
              <p className="text-red-500 text-sm mt-3">
                {errors.image}
              </p>
            )}

            {preview && (
              <div className="mt-6 flex items-center gap-5">

                <img
                  src={preview}
                  alt="Preview"
                  className="w-40 h-40 object-cover rounded-2xl border"
                />

                <div>
                  <h3 className="font-semibold text-black">
                    Image Preview
                  </h3>

                  <p className="text-gray-500 mt-2">
                    {image?.name}
                  </p>
                </div>

              </div>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="md:col-span-2 bg-[#FCB13B] hover:bg-[#e7a12f] transition text-white font-semibold py-4 rounded-xl text-lg"
          >
            {loading
              ? "Adding Product..."
              : "Add Product"}
          </button>

        </form>
      </div>
    </div>
  );
}

