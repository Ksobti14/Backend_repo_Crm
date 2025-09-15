// Convert UI/AI rules into MongoDB filter
function buildFilter(rules) {
  const filter = {};
  rules.forEach(rule => {
    const { field, operator, value } = rule;
    switch (operator) {
      case ">": filter[field] = { $gt: value }; break;
      case "<": filter[field] = { $lt: value }; break;
      case "=": filter[field] = value; break;
      case "!=": filter[field] = { $ne: value }; break;
    }
  });
  return filter;
}

module.exports = { buildFilter };
