import { User } from './User';
import { Admin } from './Admin';

User.hasOne(Admin, {
  foreignKey: 'userId',
  as: 'adminProfile',
  onDelete: 'CASCADE',
});

Admin.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
});

export { User, Admin };
