async function main(params) {
  const { customerName, customerEmail, phone, serviceType, date, duration, guests, location, details } = params;

  if (!customerName || !customerEmail) {
    return { success: false, error: "Name and email are required" };
  }

  if (!serviceType) {
    return { success: false, error: "Service type is required" };
  }

  const RATES = {
    "party-bus": { base: 500, perHour: 150, perGuest: 5 },
    "limo": { base: 300, perHour: 100, perGuest: 8 },
    "event-planning": { base: 1000, perHour: 75, perGuest: 15 },
    "photography": { base: 250, perHour: 200, perGuest: 0 },
    "consulting": { base: 0, perHour: 150, perGuest: 0 },
    "custom": { base: 0, perHour: 100, perGuest: 0 },
  };

  const rate = RATES[serviceType] || RATES["custom"];
  const hours = parseFloat(duration) || 3;
  const guestCount = parseInt(guests) || 1;

  const estimate = rate.base + (rate.perHour * hours) + (rate.perGuest * guestCount);

  const quote = {
    customerName,
    customerEmail,
    phone: phone || "",
    serviceType,
    date: date || "TBD",
    duration: hours + " hours",
    guests: guestCount,
    location: location || "",
    details: details || "",
    estimate: estimate,
    currency: "USD",
    status: "pending",
    quoteRef: "Q-" + Date.now().toString(36).toUpperCase(),
    createdAt: new Date().toISOString(),
    validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
  };

  try {
    await this.data.insertRecord({ collection: "quotes", data: quote });
  } catch (err) {
    return { success: false, error: "Failed to save quote" };
  }

  try {
    await this.feedItems.createFeedItem({
      title: "New Quote Request",
      subtitle: customerName + " — $" + estimate,
      itemType: "actionable",
      blocks: [
        { type: "text", text: "Service: " + serviceType + " · " + hours + "h · " + guestCount + " guests" },
        { type: "text", text: "Estimate: $" + estimate.toLocaleString() },
        { type: "text", text: "Date: " + (date || "TBD") + " · " + (location || "TBD") },
      ],
    });
  } catch (err) {
    // Best-effort
  }

  return {
    success: true,
    message: "Your quote has been generated! We will follow up within 24 hours.",
    quote: {
      ref: quote.quoteRef,
      service: serviceType,
      estimate: "$" + estimate.toLocaleString(),
      validUntil: quote.validUntil,
    },
  };
}

module.exports = { main };
