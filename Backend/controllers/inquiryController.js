
const crypto = require("node:crypto");
const Inquiry = require("../models/inquiryModel");

// CREATE INQUIRY
const createInquiry = (req, res) => {
  try {
    const body = req.body || {};

    const requiredFields = [
      "referenceId",
      "customerName",
      "email",
      "phone",
      "message",
    ];

    const missingFields = requiredFields.filter(
      (field) =>
        typeof body[field] !== "string" ||
        !body[field].trim()
    );

    if (missingFields.length > 0) {
      return res.status(400).json({
        message: `Missing required fields: ${missingFields.join(", ")}`,
      });
    }

    const email = body.email.trim().toLowerCase();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: "Please enter a valid email address.",
      });
    }

    const inquiry = {
      ...body,
      email,
      customerName: body.customerName.trim(),
      phone: body.phone.trim(),
      message: body.message.trim(),

      _id: `inq-${crypto.randomUUID()}`,
      status: "Submitted",
      createdAt: new Date().toISOString(),
    };

    const savedInquiry = Inquiry.createInquiry(inquiry);

    return res.status(201).json({
      success: true,
      message: "Inquiry submitted successfully.",
      inquiry: savedInquiry,
    });
  } catch (error) {
    console.error("Create inquiry error:", error);

    return res.status(500).json({
      message: "Unable to save the inquiry. Please try again.",
    });
  }
};

// GET ALL INQUIRIES
const getInquiries = (req, res) => {
  try {
    const inquiries = Inquiry.getAllInquiries();

    return res.status(200).json({
      success: true,
      count: inquiries.length,
      inquiries,
    });
  } catch (error) {
    console.error("Get inquiries error:", error);

    return res.status(500).json({
      message: "Unable to fetch inquiries.",
    });
  }
};

module.exports = {
  createInquiry,
  getInquiries,
};
