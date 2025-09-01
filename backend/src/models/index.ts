import sequelize from "../config/db.js";

import Vendor from "./vendor.model.js";
import Address from "./address.model.js";
import BankAccount from "./bankAccount.model.js";
import File from "./file.model.js";

// -------------------- Associations --------------------

// Vendor ↔ Address
Vendor.hasMany(Address, {
  foreignKey: "entityId",
  constraints: false,
  scope: { entityType: "vendor" },
});

Address.belongsTo(Vendor, {
  foreignKey: "entityId",
  constraints: false,
});

// BankAccount ↔ File
BankAccount.hasMany(File, {
  foreignKey: "entityId",
  constraints: false,
  scope: { entityType: "bankaccount" },
    onDelete: 'CASCADE'
});

File.belongsTo(BankAccount, {
  foreignKey: "entityId",
  constraints: false,
});

export { sequelize, Vendor, Address, BankAccount, File };
