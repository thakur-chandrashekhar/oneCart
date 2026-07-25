import React, { useState, useEffect, useContext, useCallback, useRef } from "react";
import Title from "../component/Title";
import CartTotal from "../component/CartTotal";
import razorpay from "../assets/Razorpay.jpg";
import { shopDataContext } from "../context/ShopContext";
import { authDataContext } from "../context/AuthContext";
import { userDataContext } from "../context/UserContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Loading from "../component/Loading";

function PlaceOrder() {
  const [method, setMethod] = useState("cod");
  const navigate = useNavigate();

  const { cartItem, setCartItem, getCartAmount, delivery_fee, products, coupon, discount } =
    useContext(shopDataContext);

  const { serverUrl } = useContext(authDataContext);
  const { userData, getCurrentUser } = useContext(userDataContext);

  const [loading, setLoading] = useState(false);
  const [saveAddress, setSaveAddress] = useState(false);
  const [addressLabel, setAddressLabel] = useState("Home");
  const [selectedAddressId, setSelectedAddressId] = useState(null);

  const [postOffices, setPostOffices] = useState([]);
  const [selectedPostOffice, setSelectedPostOffice] = useState("");
  const [pincodeLoading, setPincodeLoading] = useState(false);

  const streetInputRef = useRef(null);

  const setStreetInputRef = useCallback((node) => {
    streetInputRef.current = node;
    if (node && window.google && window.google.maps && window.google.maps.places) {
      initAutocomplete(node);
    }
  }, []);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    pinCode: "",
    country: "",
    phone: "",
    lat: null,
    lng: null,
  });

  // Load Google Maps script dynamically
  useEffect(() => {
    if (window.google && window.google.maps && window.google.maps.places) {
      if (streetInputRef.current) initAutocomplete(streetInputRef.current);
      return;
    }

    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "AIzaSyDII9oWJeaxIv353SrStjM2LWGZCJIeIgs";
    if (!apiKey) {
      console.warn("VITE_GOOGLE_MAPS_API_KEY is not defined in environment.");
      return;
    }

    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
    script.async = true;
    script.defer = true;
    script.onload = () => {
      initAutocomplete();
    };
    document.head.appendChild(script);
  }, []);



  const initAutocomplete = (inputElement) => {
    if (!inputElement) return;
    if (inputElement.dataset.autocompleteInitialized) return;
    inputElement.dataset.autocompleteInitialized = "true";

    const autocomplete = new window.google.maps.places.Autocomplete(
      inputElement,
      {
        types: ["address"],
        componentRestrictions: { country: "in" },
      }
    );

    autocomplete.addListener("place_changed", () => {
      const place = autocomplete.getPlace();
      if (!place.geometry) {
        toast.error("No details available for selected location.");
        return;
      }

      let streetName = "";
      let cityName = "";
      let stateName = "";
      let postalCode = "";
      let countryName = "India";

      for (const component of place.address_components) {
        const componentType = component.types[0];

        switch (componentType) {
          case "street_number":
            streetName = component.long_name + " " + streetName;
            break;
          case "route":
            streetName += component.long_name;
            break;
          case "sublocality_level_1":
          case "sublocality":
            streetName += (streetName ? ", " : "") + component.long_name;
            break;
          case "locality":
          case "administrative_area_level_2":
            cityName = component.long_name;
            break;
          case "administrative_area_level_1":
            stateName = component.long_name;
            break;
          case "postal_code":
            postalCode = component.long_name;
            break;
          case "country":
            countryName = component.long_name;
            break;
        }
      }

      const formattedStreet = place.formatted_address || streetName || inputElement.value;

      setFormData((prev) => ({
        ...prev,
        street: formattedStreet,
        city: cityName || prev.city,
        state: stateName || prev.state,
        pinCode: postalCode || prev.pinCode,
        country: countryName || "India",
        lat: place.geometry.location.lat(),
        lng: place.geometry.location.lng(),
      }));

      inputElement.value = formattedStreet;

      if (postalCode) {
        fetchPincodeDetails(postalCode);
      }
    });
  };

  const fetchPincodeDetails = async (pincode) => {
    if (!/^[1-9][0-9]{5}$/.test(pincode)) return;
    setPincodeLoading(true);
    try {
      const response = await axios.get(
        `https://api.postalpincode.in/pincode/${pincode}`
      );
      const data = response.data[0];
      if (data.Status === "Success" && data.PostOffice && data.PostOffice.length > 0) {
        const offices = data.PostOffice;
        setPostOffices(offices);
        const firstOffice = offices[0];
        setFormData((prev) => ({
          ...prev,
          state: firstOffice.State,
          city: firstOffice.District,
          country: "India",
        }));
        setSelectedPostOffice(firstOffice.Name);
      } else {
        toast.error("Invalid PIN code. Please check.");
        setPostOffices([]);
      }
    } catch (error) {
      console.log("Pincode API error:", error);
      setPostOffices([]);
    } finally {
      setPincodeLoading(false);
    }
  };

  const onChangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setFormData((data) => ({ ...data, [name]: value }));

    if (name === "pinCode" && value.length === 6) {
      fetchPincodeDetails(value);
    }
  };

  const handleDeleteAddress = async (id) => {
    try {
      await axios.delete(serverUrl + `/api/user/address/${id}`, {
        withCredentials: true,
      });
      toast.success("Address deleted successfully");
      getCurrentUser();
      if (selectedAddressId === id) {
        setSelectedAddressId(null);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to delete address");
    }
  };

  const handleSetDefaultAddress = async (id) => {
    try {
      await axios.patch(
        serverUrl + `/api/user/address/${id}/default`,
        {},
        { withCredentials: true }
      );
      toast.success("Default address updated");
      getCurrentUser();
    } catch (error) {
      console.log(error);
      toast.error("Failed to set default address");
    }
  };

  const initPay = (order) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_live_TE8pqettUiCBS2",
      amount: order.amount,
      currency: order.currency,
      name: "OneCart",
      description: "Order Payment",
      order_id: order.razorpay_order_id,

      handler: async function (response) {
        try {
          const verifyData = {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            receipt: order.receipt,
          };

          const { data } = await axios.post(
            serverUrl + "/api/order/verifyrazorpay",
            verifyData,
            { withCredentials: true }
          );

          if (data) {
            toast.success("Payment Successful");
            setCartItem({});
            navigate("/order");
          }
        } catch (error) {
          console.log(error);
          toast.error("Payment Verification Failed");
        }
      },

      theme: {
        color: "#3399cc",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    const streetVal = streetInputRef.current ? streetInputRef.current.value : formData.street;
    const currentFormData = { ...formData, street: streetVal };

    // Validation Checks
    const { pinCode, phone, street, city, state, country } = currentFormData;

    if (!/^[1-9][0-9]{5}$/.test(pinCode)) {
      toast.error("Please enter a valid 6-digit Indian PIN code");
      setLoading(false);
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      toast.error("Please enter a valid 10-digit Indian phone number (starting with 6-9)");
      setLoading(false);
      return;
    }

    if (!street || street.trim().length < 5) {
      toast.error("Please enter a complete street address (including building/house number)");
      setLoading(false);
      return;
    }

    if (!city || !state || !country) {
      toast.error("City, State, and Country are required");
      setLoading(false);
      return;
    }

    try {
      // Save Address to DB if requested
      if (saveAddress) {
        try {
          await axios.post(
            serverUrl + "/api/user/address",
            { ...currentFormData, label: addressLabel },
            { withCredentials: true }
          );
          getCurrentUser();
        } catch (err) {
          console.error("Failed to save address:", err);
        }
      }

      let orderItems = [];

      for (const items in cartItem) {
        for (const item in cartItem[items]) {
          if (cartItem[items][item] > 0) {
            const itemInfo = structuredClone(
              products.find((product) => product._id === items)
            );

            if (itemInfo) {
              itemInfo.size = item;
              itemInfo.quantity = cartItem[items][item];
              orderItems.push(itemInfo);
            }
          }
        }
      }

      const finalShippingFee = coupon === 'FREESHIP' ? 0 : delivery_fee;
      const finalAmount = Math.max(0, getCartAmount() + finalShippingFee - discount);

      let orderData = {
        address: currentFormData,
        items: orderItems,
        amount: finalAmount,
      };

      switch (method) {
        case "cod": {
          const result = await axios.post(
            serverUrl + "/api/order/placeorder",
            orderData,
            { withCredentials: true }
          );

          if (result.data) {
            setCartItem({});
            toast.success("Order Placed");
            navigate("/order");
          } else {
            toast.error(result.data.message || "Order Placed Error");
          }

          break;
        }

        case "razorpay": {
          const resultRazorpay = await axios.post(
            serverUrl + "/api/order/razorpay",
            orderData,
            { withCredentials: true }
          );

          if (resultRazorpay.data) {
            initPay(resultRazorpay.data);
            toast.success("Order Created");
          }

          break;
        }

        default:
          break;
      }
    } catch (error) {
      console.log(error);
      toast.error("Order Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-[100vw] min-h-[100vh] bg-[#f7f8fa] dark:bg-[#0c0d0e] text-gray-800 dark:text-gray-200 flex items-start justify-center flex-col lg:flex-row gap-[50px] px-4 py-24 overflow-x-hidden transition-colors duration-300">
      {/* ✅ LEFT SIDE FORM */}
      <div className="lg:w-[50%] w-[100%] flex flex-col justify-start">
        {/* Saved Addresses Section */}
        {userData && userData.addresses && userData.addresses.length > 0 && (
          <div className="px-[10px] mb-6 lg:w-[75%] w-[100%] mx-auto">
            <h3 className="text-[17px] font-bold mb-3 text-gray-800 dark:text-white">Saved Addresses</h3>
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-300">
              {userData.addresses.map((addr) => (
                <div
                  key={addr._id}
                  className={`min-w-[230px] p-[15px] rounded-2xl border bg-white dark:bg-[#151719] cursor-pointer flex flex-col justify-between shadow-sm transition-all ${
                    selectedAddressId === addr._id
                      ? "border-2 border-[#0f62fe]"
                      : "border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700"
                  }`}
                  onClick={() => {
                    setSelectedAddressId(addr._id);
                    setFormData({
                      firstName: addr.firstName,
                      lastName: addr.lastName,
                      email: addr.email || userData.email || "",
                      street: addr.street,
                      city: addr.city,
                      state: addr.state,
                      pinCode: addr.pinCode,
                      country: addr.country,
                      phone: addr.phone,
                      lat: addr.lat,
                      lng: addr.lng,
                    });
                    if (streetInputRef.current) {
                      streetInputRef.current.value = addr.street;
                    }
                  }}
                >
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[10px] bg-[#0f62fe] px-2.5 py-0.5 rounded-full text-white font-bold">
                        {addr.label}
                      </span>
                      {addr.isDefault && (
                        <span className="text-[10px] text-[#0f62fe] font-bold">
                          Default
                        </span>
                      )}
                    </div>
                    <p className="font-bold text-[14px] text-gray-800 dark:text-gray-100">
                      {addr.firstName} {addr.lastName}
                    </p>
                    <p className="text-[12px] text-gray-500 dark:text-gray-400 mt-1 truncate">
                      {addr.street}
                    </p>
                    <p className="text-[12px] text-gray-500 dark:text-gray-400">
                      {addr.city}, {addr.state} - {addr.pinCode}
                    </p>
                    <p className="text-[11px] text-gray-400 dark:text-gray-500 mt-1.5">{addr.phone}</p>
                  </div>
                  <div className="flex justify-between mt-3 text-[12px]">
                    <button
                      type="button"
                      className="text-red-500 hover:text-red-700 font-semibold"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteAddress(addr._id);
                      }}
                    >
                      Delete
                    </button>
                    {!addr.isDefault && (
                      <button
                        type="button"
                        className="text-[#0f62fe] hover:underline font-semibold"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSetDefaultAddress(addr._id);
                        }}
                      >
                        Set Default
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <form
          id="orderForm"
          onSubmit={onSubmitHandler}
          className="lg:w-[75%] w-[100%] mx-auto"
        >
          <div className="py-[10px]">
            <Title text1={"DELIVERY"} text2={"INFORMATION"} />
          </div>

          <div className="w-[100%] flex items-center justify-between px-[10px] gap-3">
            <input
              type="text"
              placeholder="First name"
              className="w-[48%] h-[50px] rounded-xl bg-white border border-gray-300 text-gray-800 placeholder-gray-400 text-[15px] px-[20px] shadow-sm shadow-gray-50 focus:border-[#0f62fe] outline-none focus:ring-1 focus:ring-[#0f62fe] transition-colors"
              required
              onChange={onChangeHandler}
              name="firstName"
              value={formData.firstName}
            />
            <input
              type="text"
              placeholder="Last name"
              className="w-[48%] h-[50px] rounded-xl bg-white border border-gray-300 text-gray-800 placeholder-gray-400 text-[15px] px-[20px] shadow-sm shadow-gray-50 focus:border-[#0f62fe] outline-none focus:ring-1 focus:ring-[#0f62fe] transition-colors"
              required
              onChange={onChangeHandler}
              name="lastName"
              value={formData.lastName}
            />
          </div>

          <div className="w-[100%] px-[10px] mt-4">
            <input
              type="email"
              placeholder="Email address"
              className="w-[100%] h-[50px] rounded-xl bg-white border border-gray-300 text-gray-800 placeholder-gray-400 text-[15px] px-[20px] shadow-sm shadow-gray-50 focus:border-[#0f62fe] outline-none focus:ring-1 focus:ring-[#0f62fe] transition-colors"
              required
              onChange={onChangeHandler}
              name="email"
              value={formData.email}
            />
          </div>

          <div className="w-[100%] px-[10px] mt-4">
            <input
              ref={setStreetInputRef}
              type="text"
              placeholder="House No., Building, Street, Landmark"
              className="w-[100%] h-[50px] rounded-xl bg-white border border-gray-300 text-gray-800 placeholder-gray-400 text-[15px] px-[20px] shadow-sm shadow-gray-50 focus:border-[#0f62fe] outline-none focus:ring-1 focus:ring-[#0f62fe] transition-colors"
              required
              name="street"
              onChange={(e) => setFormData((prev) => ({ ...prev, street: e.target.value }))}
            />
          </div>

          <div className="w-[100%] flex items-center justify-between px-[10px] gap-3 mt-4">
            <input
              type="text"
              placeholder="City/District"
              className="w-[48%] h-[50px] rounded-xl bg-white border border-gray-300 text-gray-800 placeholder-gray-400 text-[15px] px-[20px] shadow-sm shadow-gray-50 focus:border-[#0f62fe] outline-none focus:ring-1 focus:ring-[#0f62fe] transition-colors"
              required
              onChange={onChangeHandler}
              name="city"
              value={formData.city}
            />
            <input
              type="text"
              placeholder="State"
              className="w-[48%] h-[50px] rounded-xl bg-white border border-gray-300 text-gray-800 placeholder-gray-400 text-[15px] px-[20px] shadow-sm shadow-gray-50 focus:border-[#0f62fe] outline-none focus:ring-1 focus:ring-[#0f62fe] transition-colors"
              required
              onChange={onChangeHandler}
              name="state"
              value={formData.state}
            />
          </div>

          <div className="w-[100%] flex items-center justify-between px-[10px] gap-3 mt-4">
            <div className="w-[48%] relative">
              <input
                type="text"
                placeholder="Pincode (6-digit)"
                className="w-[100%] h-[50px] rounded-xl bg-white border border-gray-300 text-gray-800 placeholder-gray-400 text-[15px] px-[20px] shadow-sm shadow-gray-50 focus:border-[#0f62fe] outline-none focus:ring-1 focus:ring-[#0f62fe] transition-colors"
                required
                maxLength={6}
                onChange={onChangeHandler}
                name="pinCode"
                value={formData.pinCode}
              />
              {pincodeLoading && (
                <div className="absolute right-3 top-3.5 text-[12px] text-gray-400">
                  Checking...
                </div>
              )}
            </div>
            <input
              type="text"
              placeholder="Country"
              className="w-[48%] h-[50px] rounded-xl bg-white border border-gray-300 text-gray-800 placeholder-gray-400 text-[15px] px-[20px] shadow-sm shadow-gray-50 focus:border-[#0f62fe] outline-none focus:ring-1 focus:ring-[#0f62fe] transition-colors"
              required
              onChange={onChangeHandler}
              name="country"
              value={formData.country}
            />
          </div>

          {postOffices.length > 0 && (
            <div className="w-[100%] px-[10px] mt-3">
              <label className="text-[13px] font-bold text-gray-650">Select Post Office Area:</label>
              <select
                value={selectedPostOffice}
                onChange={(e) => {
                  const officeName = e.target.value;
                  setSelectedPostOffice(officeName);
                  const cleanStreet = formData.street.includes(", ")
                    ? formData.street.split(", ").slice(1).join(", ")
                    : formData.street;
                  const newStreet = officeName + ", " + cleanStreet;
                  setFormData((prev) => ({
                    ...prev,
                    street: newStreet,
                  }));
                  if (streetInputRef.current) {
                    streetInputRef.current.value = newStreet;
                  }
                }}
                className="w-[100%] h-[42px] rounded-xl bg-white text-gray-700 px-2 mt-1 outline-none border border-gray-300 focus:border-[#0f62fe] text-[14px]"
              >
                {postOffices.map((office, idx) => (
                  <option key={idx} value={office.Name}>
                    {office.Name} ({office.BranchType})
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="w-[100%] px-[10px] mt-4">
            <input
              type="text"
              placeholder="Phone (10-digit)"
              className="w-[100%] h-[50px] rounded-xl bg-white border border-gray-300 text-gray-800 placeholder-gray-400 text-[15px] px-[20px] shadow-sm shadow-gray-50 focus:border-[#0f62fe] outline-none focus:ring-1 focus:ring-[#0f62fe] transition-colors"
              required
              maxLength={10}
              onChange={onChangeHandler}
              name="phone"
              value={formData.phone}
            />
          </div>

          <div className="w-[100%] px-[10px] mt-4 flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <input
                type="checkbox"
                id="saveAddressCheckbox"
                checked={saveAddress}
                onChange={(e) => setSaveAddress(e.target.checked)}
                className="w-[18px] h-[18px] rounded border-gray-300 text-[#0f62fe] focus:ring-[#0f62fe] cursor-pointer"
              />
              <label
                htmlFor="saveAddressCheckbox"
                className="text-[14px] font-semibold text-gray-700 dark:text-gray-300 cursor-pointer"
              >
                Save this address for future checkouts
              </label>
            </div>

            {saveAddress && (
              <div className="flex items-center gap-4 mt-1">
                <span className="text-[13px] text-gray-500">Address Label:</span>
                {["Home", "Work", "Other"].map((lbl) => (
                  <label
                    key={lbl}
                    className="flex items-center gap-1.5 cursor-pointer text-[13px] text-gray-700 dark:text-gray-300"
                  >
                    <input
                      type="radio"
                      name="addressLabel"
                      value={lbl}
                      checked={addressLabel === lbl}
                      onChange={(e) => setAddressLabel(e.target.value)}
                      className="w-[15px] h-[15px] border-gray-300 text-[#0f62fe] focus:ring-[#0f62fe]"
                    />
                    <span>{lbl}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        </form>
      </div>

      {/* ✅ RIGHT SIDE PAYMENT */}
      <div className="lg:w-[50%] w-[100%] flex items-center justify-center">
        <div className="lg:w-[75%] w-[100%] flex items-center justify-center gap-[15px] flex-col bg-white dark:bg-[#151719] p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm">
          <CartTotal />

          <div className="py-[10px]">
            <Title text1={"PAYMENT"} text2={"METHOD"} />
          </div>

          <div className="w-[100%] flex flex-wrap items-center justify-center gap-[15px] mt-[5px]">
            <button
              type="button"
              onClick={() => setMethod("razorpay")}
              className={`w-[150px] h-[48px] rounded-xl overflow-hidden cursor-pointer bg-white dark:bg-[#151719] border p-2 flex items-center justify-center transition-all ${
                method === "razorpay"
                  ? "border-[2px] border-[#0f62fe] shadow-sm shadow-blue-500/10"
                  : "border-gray-300 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-700"
              }`}
            >
              <img
                src={razorpay}
                className="w-full h-full object-contain"
                alt="Razorpay"
              />
            </button>

            <button
              type="button"
              onClick={() => setMethod("cod")}
              className={`w-[200px] h-[48px] bg-white dark:bg-[#151719] border text-[13px] px-[20px] rounded-xl text-gray-700 dark:text-gray-300 font-bold cursor-pointer transition-all shadow-sm flex items-center justify-center ${
                method === "cod"
                  ? "border-[2px] border-[#0f62fe] shadow-sm shadow-blue-500/10"
                  : "border-gray-300 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-700"
              }`}
            >
              CASH ON DELIVERY
            </button>
          </div>

          {/* ✅ PLACE ORDER button */}
          <div className="w-full flex justify-center lg:justify-end mt-6">
            <button
              type="submit"
              form="orderForm"
              className="w-full lg:w-auto text-[15px] font-bold bg-[#0f62fe] hover:bg-[#004ee6] py-[12px] px-[50px] rounded-xl text-white flex items-center justify-center gap-[10px] shadow-md shadow-blue-500/15 cursor-pointer active:scale-95 transition-all duration-200"
            >
              {loading ? <Loading /> : "PLACE ORDER"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PlaceOrder;
