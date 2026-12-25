const fs = require("fs");

const findData = (filePath) => {
  try {
    if (!fs.existsSync(filePath)) return [];
    const raw = fs.readFileSync(filePath, "utf8").trim();
    if (!raw) return [];
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.log(error);
    return [];
  }
};

const insertData = (filePath, data) => {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.log(error);
    return false;
  }
};

const findById = (filePath, id) => {
  const items = findData(filePath);
  return items.find((item) => item.id === id) || null;
};

const updateById = (filePath, id, updatedItem) => {
  const items = findData(filePath);
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return false;
  items.splice(index, 1, updatedItem);
  return insertData(filePath, items);
};

const deleteById = (filePath, id) => {
  const items = findData(filePath);
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return false;
  items.splice(index, 1);
  return insertData(filePath, items);
};

module.exports = { findData, insertData, findById, updateById, deleteById };
