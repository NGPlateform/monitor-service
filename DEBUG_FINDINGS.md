# 监控服务重启循环问题调试报告

## 🔍 问题分析

### 发现的错误

1. **PrismaClientInitializationError**
   - 错误位置: `DynamicConfigLoader` 和 `ContractSyncService`
   - 原因: management数据库的Prisma客户端初始化失败
   - 状态: ✅ 已修复 - 已生成management-prisma客户端

2. **ENOENT: logs目录不存在**
   - 错误位置: `BlockScanner` 日志文件写入
   - 错误信息: `Error: ENOENT: no such file or directory, open './logs/block-scanner.log'`
   - 状态: ✅ 已修复 - 已创建logs目录

3. **合约地址为占位符**
   - 问题: 配置文件中所有合约地址都是 `0x0000000000000000000000000000000000000000`
   - 影响: 监控服务无法扫描实际合约
   - 状态: ⚠️ 需要填入实际合约地址

## ✅ 已修复的问题

1. **生成management-prisma客户端**
   ```bash
   MANAGEMENT_DATABASE_URL='mysql://ngp_user:ngp_password_2024@localhost:3306/ngp_management' \
     npx prisma generate --schema=prisma/management.prisma
   ```

2. **创建logs目录**
   ```bash
   mkdir -p logs
   ```

## 🧪 测试结果

### 使用 `--config-mode local` 模式
- ✅ 服务可以启动
- ✅ 不再出现Prisma初始化错误
- ✅ 日志文件可以正常写入
- ⚠️ 合约地址仍然是占位符，无法扫描实际数据

### 使用 `--config-mode db` 模式
- ⚠️ 需要management数据库中有合约配置
- ⚠️ 如果数据库中没有合约配置，会回退到静态配置

## 📋 服务器上的问题

服务器上的监控服务重启循环可能由以下原因导致：

1. **缺少logs目录** - 需要在服务器上创建logs目录
2. **Prisma客户端未生成** - 需要确保所有Prisma客户端都已生成
3. **合约地址未配置** - 需要填入实际合约地址或确保数据库中有配置

## 🔧 修复建议

### 服务器修复步骤

1. **创建logs目录**
   ```bash
   ssh mesh-ngp-server "cd /opt/ngp/deploy/monitor-service && mkdir -p logs"
   ```

2. **生成所有Prisma客户端**
   ```bash
   ssh mesh-ngp-server "cd /opt/ngp/deploy/monitor-service && \
     MANAGEMENT_DATABASE_URL='mysql://ngp_user:ngp_password_2024@localhost:3306/ngp_management' \
     npx prisma generate --schema=prisma/management.prisma"
   ```

3. **更新合约地址**
   - 在 `config/multi-network.json` 中填入实际合约地址
   - 或在management数据库的`contract_status`表中添加合约配置

4. **使用local模式启动（如果数据库中没有合约配置）**
   - 修改PM2配置，添加 `--config-mode local` 参数

## 📊 当前状态

- ✅ 本地调试成功 - 服务可以启动
- ✅ 错误已定位 - logs目录和Prisma客户端问题
- ⚠️ 需要配置合约地址 - 才能开始实际扫描

---

**调试时间**: 2025-12-01
**状态**: ✅ 主要问题已定位并修复


