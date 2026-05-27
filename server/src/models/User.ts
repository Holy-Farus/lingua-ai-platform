import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

interface UserAttributes {
  id: number;
  email: string;
  password: string;
  username: string;
  role: 'user' | 'admin';
  nativeLanguage?: string;
  learningLanguage?: string;
  level?: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  avatar?: string;
  streak?: number;
  totalXP?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface UserCreationAttributes extends Optional<
  UserAttributes,
  'id' | 'role' | 'streak' | 'totalXP'
> {}

class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
  public id!: number;
  public email!: string;
  public password!: string;
  public username!: string;
  public role!: 'user' | 'admin';
  public nativeLanguage?: string;
  public learningLanguage?: string;
  public level?: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  public avatar?: string;
  public streak?: number;
  public totalXP?: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM('user', 'admin'),
      defaultValue: 'user',
    },
    nativeLanguage: {
      type: DataTypes.STRING,
      defaultValue: 'ru',
    },
    learningLanguage: {
      type: DataTypes.STRING,
      defaultValue: 'en',
    },
    level: {
      type: DataTypes.ENUM('A1', 'A2', 'B1', 'B2', 'C1', 'C2'),
      defaultValue: 'A1',
    },
    avatar: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    streak: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    totalXP: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  },
  {
    sequelize,
    tableName: 'users',
    timestamps: true,
  }
);

export { User };
