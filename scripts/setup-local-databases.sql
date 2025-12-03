-- 本地数据库创建SQL脚本
-- 使用root权限执行: sudo mysql < setup-local-databases.sql
-- 或: mysql -u root -p < setup-local-databases.sql

-- 创建BSC Mainnet监控数据库
CREATE DATABASE IF NOT EXISTS ngp_monitor_bsc CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 创建Polygon Mainnet监控数据库
CREATE DATABASE IF NOT EXISTS ngp_monitor_polygon CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 创建Ethereum Mainnet监控数据库
CREATE DATABASE IF NOT EXISTS ngp_monitor_ethereum CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 如果ngp_user存在，授权访问这些数据库
-- 如果用户不存在，请先创建:
-- CREATE USER 'ngp_user'@'localhost' IDENTIFIED BY 'ngp_password_2024';
GRANT ALL PRIVILEGES ON ngp_monitor_bsc.* TO 'ngp_user'@'localhost';
GRANT ALL PRIVILEGES ON ngp_monitor_polygon.* TO 'ngp_user'@'localhost';
GRANT ALL PRIVILEGES ON ngp_monitor_ethereum.* TO 'ngp_user'@'localhost';

-- 刷新权限
FLUSH PRIVILEGES;

-- 显示创建的数据库
SHOW DATABASES LIKE 'ngp_monitor%';


