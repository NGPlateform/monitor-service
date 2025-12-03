import express, { Request, Response } from 'express';
import pino from 'pino';
import pinoHttp from 'pino-http';
import { getPrismaClient, getPrismaClientByChainId, getAvailableNetworks } from './database-manager.js';

const logger = pino({
  transport: {
    target: 'pino-pretty',
  },
});

const app = express();

// 中间件
app.use(express.json());
app.use(pinoHttp.pinoHttp());

// 健康检查
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 获取合约列表
app.get('/api/contracts', async (req: Request, res: Response) => {
  try {
    const { chainId, network } = req.query;
    
    // 根据network或chainId选择数据库
    let prisma;
    if (network) {
      prisma = getPrismaClient(network as string);
    } else if (chainId) {
      prisma = getPrismaClientByChainId(chainId as string);
    } else {
      // 如果没有指定网络，查询所有网络
      const networks = getAvailableNetworks();
      const allContracts = await Promise.all(
        networks.map(async (net) => {
          const client = getPrismaClient(net);
          const contracts = await client.contract.findMany({
            orderBy: { createdAt: 'desc' },
            include: {
              network: {
                select: {
                  name: true,
                  chainId: true,
                  displayName: true,
                },
              },
            },
          });
          return { network: net, contracts };
        })
      );
      
      return res.json({
        success: true,
        data: allContracts.flatMap(item => item.contracts),
        count: allContracts.reduce((sum, item) => sum + item.contracts.length, 0),
        byNetwork: allContracts.reduce((acc, item) => {
          acc[item.network] = item.contracts;
          return acc;
        }, {} as Record<string, any[]>),
      });
    }
    
    const where: any = {};
    
    const contracts = await prisma.contract.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        network: {
          select: {
            name: true,
            chainId: true,
            displayName: true,
          },
        },
      },
    });
    
    res.json({
      success: true,
      data: contracts,
      count: contracts.length,
    });
  } catch (error) {
    logger.error({ error }, 'Failed to fetch contracts');
    res.status(500).json({
      success: false,
      error: 'Failed to fetch contracts',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// 获取指定合约的事件
app.get('/api/contracts/:address/events', async (req: Request, res: Response) => {
  try {
    const { address } = req.params;
    const { page = 1, limit = 50, eventName, chainId, network } = req.query;
    
    // 根据network或chainId选择数据库
    let prisma;
    if (network) {
      prisma = getPrismaClient(network as string);
    } else if (chainId) {
      prisma = getPrismaClientByChainId(chainId as string);
    } else {
      return res.status(400).json({
        success: false,
        error: 'network or chainId parameter is required',
      });
    }
    
    const skip = (Number(page) - 1) * Number(limit);
    
    const where: any = {
      contractAddress: address.toLowerCase(),
    };
    
    if (eventName) {
      where.eventName = eventName;
    }
    
    const [events, total] = await Promise.all([
      prisma.event.findMany({
        where,
        orderBy: { blockNumber: 'desc' },
        skip,
        take: Number(limit),
        include: {
          contract: {
            select: {
              name: true,
            },
          },
        },
      }),
      prisma.event.count({ where }),
    ]);
    
    res.json({
      success: true,
      data: events,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    logger.error({ error }, 'Failed to fetch contract events');
    res.status(500).json({
      success: false,
      error: 'Failed to fetch contract events',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// 获取指定合约的函数调用
app.get('/api/contracts/:address/function-calls', async (req: Request, res: Response) => {
  try {
    const { address } = req.params;
    const { page = 1, limit = 50, methodName, chainId, network } = req.query;
    
    // 根据network或chainId选择数据库
    let prisma;
    if (network) {
      prisma = getPrismaClient(network as string);
    } else if (chainId) {
      prisma = getPrismaClientByChainId(chainId as string);
    } else {
      return res.status(400).json({
        success: false,
        error: 'network or chainId parameter is required',
      });
    }
    
    const skip = (Number(page) - 1) * Number(limit);
    
    const where: any = {
      contractAddress: address.toLowerCase(),
    };
    
    if (methodName) {
      where.methodName = methodName;
    }
    
    const [functionCalls, total] = await Promise.all([
      prisma.functionCall.findMany({
        where,
        orderBy: { blockNumber: 'desc' },
        skip,
        take: Number(limit),
        include: {
          contract: {
            select: {
              name: true,
            },
          },
        },
      }),
      prisma.functionCall.count({ where }),
    ]);
    
    res.json({
      success: true,
      data: functionCalls,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    logger.error({ error }, 'Failed to fetch function calls');
    res.status(500).json({
      success: false,
      error: 'Failed to fetch function calls',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// 获取最新事件
app.get('/api/events/latest', async (req: Request, res: Response) => {
  try {
    const { limit = 100, chainId, network } = req.query;
    
    // 根据network或chainId选择数据库
    let prisma;
    if (network) {
      prisma = getPrismaClient(network as string);
    } else if (chainId) {
      prisma = getPrismaClientByChainId(chainId as string);
    } else {
      return res.status(400).json({
        success: false,
        error: 'network or chainId parameter is required',
      });
    }
    
    const events = await prisma.event.findMany({
      orderBy: { blockNumber: 'desc' },
      take: Number(limit),
      include: {
        contract: {
          select: {
            name: true,
          },
        },
        network: {
          select: {
            name: true,
            chainId: true,
            displayName: true,
          },
        },
      },
    });
    
    res.json({
      success: true,
      data: events,
      count: events.length,
    });
  } catch (error) {
    logger.error({ error }, 'Failed to fetch latest events');
    res.status(500).json({
      success: false,
      error: 'Failed to fetch latest events',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// 获取最新函数调用
app.get('/api/function-calls/latest', async (req: Request, res: Response) => {
  try {
    const { limit = 100, chainId, network } = req.query;
    
    // 根据network或chainId选择数据库
    let prisma;
    if (network) {
      prisma = getPrismaClient(network as string);
    } else if (chainId) {
      prisma = getPrismaClientByChainId(chainId as string);
    } else {
      return res.status(400).json({
        success: false,
        error: 'network or chainId parameter is required',
      });
    }
    
    const functionCalls = await prisma.functionCall.findMany({
      orderBy: { blockNumber: 'desc' },
      take: Number(limit),
      include: {
        contract: {
          select: {
            name: true,
          },
        },
        network: {
          select: {
            name: true,
            chainId: true,
            displayName: true,
          },
        },
      },
    });
    
    res.json({
      success: true,
      data: functionCalls,
      count: functionCalls.length,
    });
  } catch (error) {
    logger.error({ error }, 'Failed to fetch latest function calls');
    res.status(500).json({
      success: false,
      error: 'Failed to fetch latest function calls',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// 获取统计信息
app.get('/api/stats', async (req: Request, res: Response) => {
  try {
    const { chainId, network } = req.query;
    
    // 如果没有指定网络，返回所有网络的统计
    if (!network && !chainId) {
      const networks = getAvailableNetworks();
      const allStats = await Promise.all(
        networks.map(async (net) => {
          try {
            const prisma = getPrismaClient(net);
            const [contractCount, eventCount, functionCallCount, latestBlock] = await Promise.all([
              prisma.contract.count(),
              prisma.event.count(),
              prisma.functionCall.count(),
              prisma.block.findFirst({
                orderBy: { blockNumber: 'desc' },
                select: { blockNumber: true },
              }),
            ]);
            
            const networkInfo = await prisma.network.findFirst({
              select: {
                name: true,
                chainId: true,
                displayName: true,
              },
            });
            
            return {
              network: net,
              chainId: networkInfo?.chainId.toString() || '',
              displayName: networkInfo?.displayName || net,
              contracts: contractCount,
              events: eventCount,
              functionCalls: functionCallCount,
              latestBlock: latestBlock?.blockNumber.toString() || '0',
            };
          } catch (error) {
            logger.error({ error, network: net }, 'Failed to fetch stats for network');
            return {
              network: net,
              error: error instanceof Error ? error.message : 'Unknown error',
            };
          }
        })
      );
      
      return res.json({
        success: true,
        data: {
          byNetwork: allStats,
          total: {
            contracts: allStats.reduce((sum, stat) => sum + (stat.contracts || 0), 0),
            events: allStats.reduce((sum, stat) => sum + (stat.events || 0), 0),
            functionCalls: allStats.reduce((sum, stat) => sum + (stat.functionCalls || 0), 0),
          },
        },
      });
    }
    
    // 根据network或chainId选择数据库
    let prisma;
    if (network) {
      prisma = getPrismaClient(network as string);
    } else {
      prisma = getPrismaClientByChainId(chainId as string);
    }
    
    const [contractCount, eventCount, functionCallCount, latestBlock] = await Promise.all([
      prisma.contract.count(),
      prisma.event.count(),
      prisma.functionCall.count(),
      prisma.block.findFirst({
        orderBy: { blockNumber: 'desc' },
        select: { blockNumber: true },
      }),
    ]);
    
    const networkInfo = await prisma.network.findFirst({
      select: {
        name: true,
        chainId: true,
        displayName: true,
      },
    });
    
    res.json({
      success: true,
      data: {
        network: network || chainId,
        chainId: networkInfo?.chainId.toString() || '',
        displayName: networkInfo?.displayName || '',
        contracts: contractCount,
        events: eventCount,
        functionCalls: functionCallCount,
        latestBlock: latestBlock?.blockNumber.toString() || '0',
      },
    });
  } catch (error) {
    logger.error({ error }, 'Failed to fetch stats');
    res.status(500).json({
      success: false,
      error: 'Failed to fetch stats',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// 获取网络列表
app.get('/api/networks', async (req: Request, res: Response) => {
  try {
    const availableNetworks = getAvailableNetworks();
    const networkList = await Promise.all(
      availableNetworks.map(async (net) => {
        try {
          const prisma = getPrismaClient(net);
          const networkInfo = await prisma.network.findFirst({
            select: {
              name: true,
              chainId: true,
              displayName: true,
              isActive: true,
              lastBlock: true,
              lastUpdated: true,
            },
          });
          
          const contractCount = await prisma.contract.count();
          const latestEvent = await prisma.event.findFirst({
            orderBy: { createdAt: 'desc' },
            select: { createdAt: true },
          });
          
          return {
            network: net,
            chainId: networkInfo?.chainId.toString() || '',
            displayName: networkInfo?.displayName || net,
            isActive: networkInfo?.isActive ?? false,
            contractCount,
            lastActivity: latestEvent?.createdAt || null,
            lastBlock: networkInfo?.lastBlock?.toString() || null,
            lastUpdated: networkInfo?.lastUpdated || null,
          };
        } catch (error) {
          logger.error({ error, network: net }, 'Failed to fetch network info');
          return {
            network: net,
            error: error instanceof Error ? error.message : 'Unknown error',
          };
        }
      })
    );
    
    res.json({
      success: true,
      data: networkList,
      count: networkList.length,
    });
  } catch (error) {
    logger.error({ error }, 'Failed to fetch networks');
    res.status(500).json({
      success: false,
      error: 'Failed to fetch networks',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

// 错误处理中间件
app.use((error: any, req: Request, res: Response, next: any) => {
  logger.error({ error }, 'Unhandled error');
  res.status(500).json({
    success: false,
    error: 'Internal server error',
  });
});

// 404处理
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: 'Not found',
  });
});

export { app };
