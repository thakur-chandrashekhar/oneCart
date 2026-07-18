import User from "../model/userModel.js"
import mongoose from "mongoose";


export const getCurrentUser = async (req,res) => {
    try {
        let user = await User.findById(req.userId).select("-password")
        if(!user){
           return res.status(404).json({message:"user is not found"}) 
        }
        return res.status(200).json(user)
    } catch (error) {
         console.log(error)
    return res.status(500).json({message:`getCurrentUser error ${error}`})
    }
}

export const getAdmin = async (req,res) => {
    try {
        let adminEmail = req.adminEmail;
        if(!adminEmail){
            return res.status(404).json({message:"Admin is not found"}) 
        }
        return res.status(201).json({
            email:adminEmail,
            role:"admin"
        })
    } catch (error) {
        console.log(error)
    return res.status(500).json({message:`getAdmin error ${error}`})
    }
}

// ================= ADDRESS MANAGEMENT =================

export const addAddress = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const {
      firstName,
      lastName,
      email,
      street,
      city,
      state,
      pinCode,
      country,
      phone,
      lat,
      lng,
      label,
      isDefault,
    } = req.body;

    const newAddress = {
      _id: new mongoose.Types.ObjectId().toString(),
      firstName,
      lastName,
      email,
      street,
      city,
      state,
      pinCode,
      country,
      phone,
      lat: Number(lat) || null,
      lng: Number(lng) || null,
      label: label || "Home",
      isDefault: isDefault === true || user.addresses.length === 0,
    };

    if (newAddress.isDefault) {
      user.addresses.forEach((addr) => {
        addr.isDefault = false;
      });
    }

    user.addresses.push(newAddress);
    await user.save();

    return res.status(201).json(user);
  } catch (error) {
    console.log("addAddress error", error);
    return res.status(500).json({ message: "Error adding address" });
  }
};

export const updateAddress = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const { id } = req.params;
    const {
      firstName,
      lastName,
      email,
      street,
      city,
      state,
      pinCode,
      country,
      phone,
      lat,
      lng,
      label,
      isDefault,
    } = req.body;

    const addressIndex = user.addresses.findIndex((addr) => addr._id === id);
    if (addressIndex === -1) {
      return res.status(404).json({ message: "Address not found" });
    }

    const updatedAddress = {
      ...user.addresses[addressIndex],
      firstName,
      lastName,
      email,
      street,
      city,
      state,
      pinCode,
      country,
      phone,
      lat: Number(lat) || null,
      lng: Number(lng) || null,
      label: label || "Home",
      isDefault: isDefault === true,
    };

    if (updatedAddress.isDefault) {
      user.addresses.forEach((addr) => {
        addr.isDefault = false;
      });
    }

    user.addresses[addressIndex] = updatedAddress;
    user.markModified("addresses");
    await user.save();

    return res.status(200).json(user);
  } catch (error) {
    console.log("updateAddress error", error);
    return res.status(500).json({ message: "Error updating address" });
  }
};

export const deleteAddress = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const { id } = req.params;
    const addressToDelete = user.addresses.find((addr) => addr._id === id);

    if (!addressToDelete) {
      return res.status(404).json({ message: "Address not found" });
    }

    user.addresses = user.addresses.filter((addr) => addr._id !== id);

    if (addressToDelete.isDefault && user.addresses.length > 0) {
      user.addresses[0].isDefault = true;
    }

    user.markModified("addresses");
    await user.save();

    return res.status(200).json(user);
  } catch (error) {
    console.log("deleteAddress error", error);
    return res.status(500).json({ message: "Error deleting address" });
  }
};

export const setDefaultAddress = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const { id } = req.params;
    const addressExists = user.addresses.some((addr) => addr._id === id);

    if (!addressExists) {
      return res.status(404).json({ message: "Address not found" });
    }

    user.addresses.forEach((addr) => {
      addr.isDefault = addr._id === id;
    });

    user.markModified("addresses");
    await user.save();

    return res.status(200).json(user);
  } catch (error) {
    console.log("setDefaultAddress error", error);
    return res.status(500).json({ message: "Error setting default address" });
  }
};