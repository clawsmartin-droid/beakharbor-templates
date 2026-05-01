async function main(params) {
  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

  let records = [];
  try {
    const result = await this.data.queryRecords({
      collection: "leads",
      query: { capturedAt: { $gte: weekAgo.toISOString() } },
      limit: 200,
    });
    records = result?.records || result?.data || [];
  } catch (err) {
    // Collection may not exist yet
  }

  const summary = {
    period: weekAgo.toLocaleDateString() + " — " + now.toLocaleDateString(),
    totalLeads: Array.isArray(records) ? records.length : 0,
    generatedAt: now.toISOString(),
  };

  try {
    await this.feedItems.createFeedItem({
      title: "Weekly Report",
      subtitle: summary.period,
      itemType: "informational",
      blocks: [
        { type: "text", text: "New leads this week: " + summary.totalLeads },
        { type: "text", text: "Report generated: " + summary.generatedAt },
      ],
    });
  } catch (err) {
    // Feed item creation is best-effort
  }

  return { success: true, report: summary };
}

module.exports = { main };
