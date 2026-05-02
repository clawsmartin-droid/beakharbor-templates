async function main(params) {
  const { clientName, clientEmail, phone, filingType, taxYear, documents, ssn_last4, notes } = params;

  if (!clientName || !clientEmail) {
    return { success: false, error: "Client name and email are required" };
  }

  if (!filingType) {
    return { success: false, error: "Filing type is required (e.g., individual, business, amendment)" };
  }

  const submission = {
    clientName,
    clientEmail,
    phone: phone || "",
    filingType,
    taxYear: taxYear || new Date().getFullYear().toString(),
    documents: documents || [],
    ssn_last4: ssn_last4 || "",
    notes: notes || "",
    status: "pending_review",
    submittedAt: new Date().toISOString(),
    reviewedAt: null,
    assignedTo: null,
  };

  try {
    await this.data.insertRecord({ collection: "tax_submissions", data: submission });
  } catch (err) {
    return { success: false, error: "Failed to store submission" };
  }

  try {
    await this.feedItems.createFeedItem({
      title: "New Tax Filing",
      subtitle: clientName + " — " + filingType,
      itemType: "actionable",
      blocks: [
        { type: "text", text: "Client: " + clientName + " (" + clientEmail + ")" },
        { type: "text", text: "Type: " + filingType + " · Year: " + (taxYear || new Date().getFullYear()) },
        { type: "text", text: "Documents: " + (documents ? documents.length : 0) + " attached" },
      ],
    });
  } catch (err) {
    // Best-effort
  }

  return {
    success: true,
    message: "Tax filing submission received. We will review your documents and contact you within 2 business days.",
    reference: "TAX-" + Date.now().toString(36).toUpperCase(),
    submission: { clientName, filingType, taxYear: submission.taxYear, status: submission.status },
  };
}

module.exports = { main };
