import { supabase } from '../config/supabase.js';

export const addReview = async (req, res) => {
  try {
    console.log("📩 Received request body:", req.body);

    const { vendorId, plannerId, rating, comment } = req.body;

    // Validate input
    if (!vendorId || !plannerId || rating === undefined || !comment) {
      console.log("❌ Validation failed:", { vendorId, plannerId, rating, comment });
      return res.status(400).json({
        message: "All fields are required",
        received: req.body,
      });
    }

    // Insert into Supabase
    const { data, error } = await supabase
      .from('reviews')
      .insert([
        {
          vendorId,
          plannerId,
          rating,
          comment,
          createdAt: new Date().toISOString(),
        },
      ])
      .select('id')
      .single();

    if (error) throw error;

    console.log("✅ Review added with ID:", data.id);
    res.status(201).json({ message: "Review added successfully", id: data.id });

  } catch (err) {
    console.error("🔥 Error adding review:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
