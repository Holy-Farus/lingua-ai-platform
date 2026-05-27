import app from './app';
import { sequelize } from './config/database';

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Проверка подключения к БД
    await sequelize.authenticate();
    console.log('✅ Database connection established successfully.');

    // Синхронизация моделей (в разработке)
    await sequelize.sync({ alter: process.env.NODE_ENV === 'development' });
    console.log('✅ Database synchronized.');

    // Запуск сервера
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📍 Health check: http://localhost:${PORT}/api/health`);
    });
  } catch (error) {
    console.error('❌ Unable to start server:', error);
    process.exit(1);
  }
};

startServer();
