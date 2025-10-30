import Contact from "../models/Contact.js";

// @desc    Create new contact message
// @route   POST /api/contact
// @access  Public
export const createContact = async (req, res) => {
  try {
    const { firstName, lastName, email, number, message } = req.body;

    if (!firstName || !email || !number || !message) {
      return res.status(400).json({ error: "Please fill all required fields." });
    }

    const newContact = new Contact({
      firstName,
      lastName,
      email,
      number,
      message,
    });

    await newContact.save();

    res.status(201).json({ success: true, message: "Message saved successfully!" });
  } catch (error) {
    console.error("Error saving contact:", error);
    res.status(500).json({ error: "Server error. Please try again later." });
  }
};

// @desc    Get all contact messages (optional, for admin panel)
// @route   GET /api/contact
// @access  Private/Admin
export const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json(contacts);
  } catch (error) {
    console.error("Error fetching contacts:", error);
    res.status(500).json({ error: "Server error. Please try again later." });
  }
};
