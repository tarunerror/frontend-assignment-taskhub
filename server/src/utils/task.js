function toTaskResponse(taskDoc) {
  return {
    id: taskDoc._id.toString(),
    title: taskDoc.title,
    description: taskDoc.description,
    status: taskDoc.status,
    priority: taskDoc.priority,
    dueDate: taskDoc.dueDate,
    ownerId: taskDoc.ownerId.toString(),
    createdAt: taskDoc.createdAt,
    updatedAt: taskDoc.updatedAt,
  };
}

module.exports = {
  toTaskResponse,
};
