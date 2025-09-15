// Dummy AI utility – replace with OpenAI / HuggingFace later
async function generateAITags(name, rules, template) {
  const tags = [];

  if (template.includes("discount")) tags.push("Promotional");
  if (template.includes("thank")) tags.push("Retention");
  if (rules && rules.city) tags.push("Geo-targeted");

  return tags.length ? tags : ["General"];
}

module.exports = { generateAITags };
