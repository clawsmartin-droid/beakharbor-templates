async function main(params) {
  const { name, email, message, source } = params;

  if (!email) {
    return { success: false, error: "Email is required" };
  }

  const lead = {
    name: name || "Unknown",
    email,
    message: message || "",
    source: source || "website",
    capturedAt: new Date().toISOString(),
    status: "new",
  };

  try {
    await this.data.insertRecord({ collection: "leads", data: lead });
  } catch (err) {
    return { success: false, error: "Failed to store lead" };
  }

  return {
    success: true,
    message: "Lead captured successfully",
    lead: { name: lead.name, email: lead.email, capturedAt: lead.capturedAt },
  };
}

module.exports = { main };
