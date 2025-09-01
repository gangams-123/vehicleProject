import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/db.js";

interface VendorAttributes {
  id: number;
  name: string;
  email: string;
  phone: string;
}

interface VendorOptionalAttributes extends Optional<VendorAttributes, "id"> {}

class Vendor extends Model<VendorAttributes, VendorOptionalAttributes>
  implements VendorAttributes
{
  public id!: number;
  public name!: string;
  public email!: string;
  public phone!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Vendor.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(150),
      allowNull: false,
      validate: { isEmail: true },
    },
    phone: {
      type: DataTypes.STRING(20),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "vendor",
    timestamps: true,
  }
);

export default Vendor;
