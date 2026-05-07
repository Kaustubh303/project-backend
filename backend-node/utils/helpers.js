// Sanitize user record before sending to client (strip password_hash, _id-like fields)
const toClientUser = (user) => {
  if (!user) return null;
  const u = user.toJSON ? user.toJSON() : { ...user };
  delete u.password_hash;
  return u;
};

// Generate a short id (e.g. d-xxxxx, p-xxxxx)
const shortId = (prefix = "id") =>
  `${prefix}-${Math.random().toString(36).slice(2, 8)}`;

// Generate appointment token
const genToken = () =>
  "A-" + (100 + Math.floor(Math.random() * 900)).toString();

const todayISO = () => new Date().toISOString().slice(0, 10);

module.exports = { toClientUser, shortId, genToken, todayISO };
