-- 多网络独立数据库设置脚本（服务器版本）
-- 需要在服务器上使用root用户执行: mysql -u root -p < setup-databases-server.sql

-- 创建BSC Mainnet监控数据库
CREATE DATABASE IF NOT EXISTS ngp_monitor_bsc CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 创建Polygon Mainnet监控数据库
CREATE DATABASE IF NOT EXISTS ngp_monitor_polygon CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 创建Ethereum Mainnet监控数据库
CREATE DATABASE IF NOT EXISTS ngp_monitor_ethereum CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 授权ngp_user用户访问这些数据库
GRANT ALL PRIVILEGES ON ngp_monitor_bsc.* TO 'ngp_user'@'localhost';
GRANT ALL PRIVILEGES ON ngp_monitor_polygon.* TO 'ngp_user'@'localhost';
GRANT ALL PRIVILEGES ON ngp_monitor_ethereum.* TO 'ngp_user'@'localhost';

-- 刷新权限
FLUSH PRIVILEGES;

-- 显示创建的数据库
SHOW DATABASES LIKE 'ngp_monitor%';


