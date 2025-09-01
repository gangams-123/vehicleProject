import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../config/db.js";

interface FileAttributes {
  id: number;
  entityType: "vendor" | "customer" | "official" | "bankaccount";
  entityId: number;
  fileName: string;
  size: number;
  content: Buffer;
  fileType:String;
}

interface FileOptionalAttributes extends Optional<FileAttributes, "id"> {}

class File extends Model<FileAttributes, FileOptionalAttributes>
  implements FileAttributes
{
  public id!: number;
  public entityType!: "vendor" | "customer" | "official" | "bankaccount";
  public entityId!: number;
  public fileName!: string;
  public size!: number;
  public content!: Buffer;
  public fileType!:String;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

File.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    fileName: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    size: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    content: {
      type: DataTypes.BLOB("long"),
      allowNull: false,
    },
    entityType: {
      type: DataTypes.ENUM("vendor", "customer", "official", "bankaccount"),
      allowNull: false,
    },
    entityId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
    },
     fileType: {
      type: DataTypes.STRING(150),
      allowNull: false,
    }
  },
  {
    sequelize,
    tableName: "file",
    timestamps: true,
    indexes: [
      {
        name: "entity_index",
        unique: false,
        fields: ["entityId", "entityType"],
      },
    ],
  }
);

export default File;
