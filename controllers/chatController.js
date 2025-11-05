import { supabase } from '../config/supabase.js';

// Send a message
export async function sendMessage(req, res) {
  try {
    const { chatId, fromId, toId, message } = req.body;
    if (!chatId || !fromId || !toId || !message) {
      return res.status(400).json({ error: "Missing fields" });
    }

    // Insert message into 'messages' table
    const { data, error } = await supabase
      .from('messages')
      .insert([
        {
          chatId,
          fromId,
          toId,
          message,
          timestamp: new Date().toISOString(),
          isRead: false,
        },
      ])
      .select('id')
      .single();

    if (error) throw error;

    // Update chat meta (last message info)
    const { error: metaError } = await supabase
      .from('chats')
      .update({
        lastMessage: message,
        updatedAt: new Date().toISOString(),
      })
      .eq('id', chatId);

    if (metaError) throw metaError;

    return res.json({ ok: true, id: data.id });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
}

// Get all messages in a chat
export async function getMessages(req, res) {
  try {
    const { chatId } = req.params;
    if (!chatId) return res.status(400).json({ error: "Missing chatId" });

    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .eq('chatId', chatId)
      .order('timestamp', { ascending: true });

    if (error) throw error;

    return res.json(data);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
}
