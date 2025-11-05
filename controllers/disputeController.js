import { supabase } from '../config/supabase.js';

// Create dispute
export async function createDispute(req, res) {
  try {
    const { plannerId, vendorId, eventId, description } = req.body;

    if (!plannerId || !vendorId || !description) {
      return res.status(400).json({ error: "Missing fields" });
    }

    const { data, error } = await supabase
      .from('disputes')
      .insert([
        {
          plannerId,
          vendorId,
          eventId: eventId || null,
          description,
          status: 'open',
          responses: [],
          createdAt: new Date().toISOString(),
        },
      ])
      .select('id')
      .single();

    if (error) throw error;

    return res.json({ ok: true, id: data.id });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
}

// Get a single dispute by ID
export async function getDispute(req, res) {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from('disputes')
      .select('*')
      .eq('id', id)
      .single();

    if (error && error.code === 'PGRST116') {
      return res.status(404).json({ error: "Not found" });
    } else if (error) throw error;

    return res.json(data);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
}

// Update dispute (status or response)
export async function updateDispute(req, res) {
  try {
    const { id } = req.params;
    const { status, response } = req.body;

    // Fetch existing dispute
    const { data: existing, error: fetchError } = await supabase
      .from('disputes')
      .select('*')
      .eq('id', id)
      .single();

    if (fetchError && fetchError.code === 'PGRST116') {
      return res.status(404).json({ error: "Not found" });
    } else if (fetchError) throw fetchError;

    const updates = {};
    if (status) updates.status = status;
    if (response)
      updates.responses = [...(existing.responses || []), response];

    const { error } = await supabase
      .from('disputes')
      .update(updates)
      .eq('id', id);

    if (error) throw error;

    return res.json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
}
