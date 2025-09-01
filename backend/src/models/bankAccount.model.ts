import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/db.js";

interface BankAccountAttributes {
  id: number;
  totalAmount: number;
  ifscCode: string;
  bankName: string;
  address: string;
  accountNo: string;
}

interface BankAccountOptionalAttributes extends Optional<BankAccountAttributes, "id"> {}

class BankAccount
  extends Model<BankAccountAttributes, BankAccountOptionalAttributes>
  implements BankAccountAttributes
{
  public id!: number;
  public totalAmount!: number;
  public ifscCode!: string;
  public bankName!: string;
  public address!: string;
  public accountNo!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

BankAccount.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    ifscCode: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    address: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    bankName: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    totalAmount: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    accountNo: {
      type: DataTypes.STRING(30), // better string, account numbers can be large
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "bankaccount",
    timestamps: true,
  }
);

export default BankAccount;
