const CommunicationLog = require("../models/CommunicationLog");

// Simulate sending messages (90% success / 10% fail)
async function simulateCampaignDelivery(campaign, customers) {
  let sent = 0, failed = 0;

  for (const customer of customers) {
    const success = Math.random() < 0.9;
    const status = success ? "SENT" : "FAILED";
    if (success) sent++; else failed++;

    await CommunicationLog.create({
      campaignId: campaign._id,
      customerId: customer._id,
      status,
      message: campaign.messageTemplate.replace("{{name}}", customer.name)
    });
  }

  campaign.sent = sent;
  campaign.failed = failed;
  await campaign.save();

  return { sent, failed };
}

module.exports = { simulateCampaignDelivery };
