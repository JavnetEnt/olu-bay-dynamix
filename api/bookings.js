export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const {
    customerName,
    customerPhone,
    destinationState,
    cityOrSiteAddress,
    blockSpec,
    quantity,
    targetDate,
    notes
  } = req.body;

  if (!customerName || !customerPhone || !destinationState || !cityOrSiteAddress) {
    return res.status(400).json({ error: 'Please fill in all required fields.' });
  }

  const isAbujaBlockOrder = destinationState === 'FCT - Abuja';
  const randomCode = Math.floor(1000 + Math.random() * 9000);
  const bookingId = isAbujaBlockOrder
    ? `OBD-BLK-${randomCode}`
    : `OBD-DEP-${randomCode}`;

  const message = isAbujaBlockOrder
    ? [
        `*NEW BLOCK ORDER (ABUJA) - OLU BAY DYNAMIX*`,
        `*Order ID:* ${bookingId}`,
        `*Client:* ${customerName} (${customerPhone})`,
        `*Delivery Location:* ${cityOrSiteAddress}, Abuja (FCT)`,
        `*Block Type:* ${blockSpec}`,
        `*Quantity:* ${quantity || 'Not specified'} blocks`,
        `*Delivery Date:* ${targetDate || 'As soon as possible'}`,
        notes ? `*Notes:* ${notes}` : ''
      ].filter(Boolean).join('\n')
    : [
        `*NEW INTERSTATE MACHINE DEPLOYMENT - OLU BAY DYNAMIX*`,
        `*Booking ID:* ${bookingId}`,
        `*Client:* ${customerName} (${customerPhone})`,
        `*Destination:* ${cityOrSiteAddress}, ${destinationState} State`,
        `*Block Spec Needed:* ${blockSpec}`,
        `*Est. Project Volume:* ${quantity || 'Not specified'} blocks`,
        `*Target Mobilization:* ${targetDate || 'Flexible'}`,
        notes ? `*Site Notes:* ${notes}` : ''
      ].filter(Boolean).join('\n');

  const whatsappNumber = process.env.UNCLE_WHATSAPP || '2348012345678';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return res.status(201).json({
    success: true,
    bookingId,
    whatsappUrl
  });
}