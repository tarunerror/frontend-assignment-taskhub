function toPublicUser(userDoc) {
  return {
    id: userDoc._id.toString(),
    email: userDoc.email,
    name: userDoc.name,
    createdAt: userDoc.createdAt,
    updatedAt: userDoc.updatedAt,
  };
}

module.exports = {
  toPublicUser,
};
