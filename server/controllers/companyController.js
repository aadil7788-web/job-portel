import Company from "../models/companyModels.js";
import cloudinary from "../config/cloudinary.js";
import getDataUri from "../utils/datauri.js";

export const registerCompany = async (req, res) => {
  try {

    const { name } = req.body;

    if (!name) {
      return res.status(400).json({
        message: "Company name is required",
        success: false,
      });
    }

    const company = await Company.findOne({ name });

    if (company) {
      return res.status(400).json({
        message: "Company already exists",
        success: false,
      });
    }

    await Company.create({
      name,
      userId: req.id,
    });

    return res.status(201).json({
      message: "Company registered successfully",
      success: true,
    });

  } catch (error) {
    console.log(error);
  }
};

export const getCompanies = async (req, res) => {
  try {
     const userId = req.id;

    const companies = await Company.find().sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      companies,
    });

  } catch (error) {
    console.error("ERROR:",error);

    return res.status(500).json({
      message: "Server Error",
      success: false,
    });
  }
};

export const getCompanyById = async (req, res) => {
  try {
    const companyId = req.params.id;

    const company = await Company.findById(companyId);

    if (!company) {
      return res.status(404).json({
        message: "Company not found",
        success: false,
      });
    }

    return res.status(200).json({
      success: true,
      company,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server Error",
      success: false,
    });
  }
};

export const updateCompany = async (req, res) => {
  try {
    const { name, description, website, location } = req.body;
    const file = req.file;
    let logo = "";

    if (file) {
      const fileUri = getDataUri(file);

      const cloudResponse = await cloudinary.uploader.upload(
        fileUri.content,
        {
          folder: "job-portal/company-logo",
        }
      );
console.log("Cloudinary Response:", cloudResponse);
      logo = cloudResponse.secure_url;
    }

    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({
        message: "Company not found",
        success: false,
      });
    }

    if (name) company.name = name;
    if (description) company.description = description;
    if (website) company.website = website;
    if (location) company.location = location;
    if (logo) company.logo = logo;

    await company.save();

    return res.status(200).json({
      message: "Company updated successfully",
      success: true,
      company,
    });

  } catch (error) {
    console.error("update company Error:",error);

    return res.status(500).json({
      message: "Server Error",
      success: false,
    });
  }
};