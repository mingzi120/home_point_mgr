const axios = require('axios');

const API_BASE_URL = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API客户端
const userApi = {
  getUsers: async () => {
    const response = await api.get('/users');
    return response.data;
  },
  
  operateScore: async (userId, operation) => {
    const response = await api.post(`/users/${userId}/score`, operation);
    return response.data;
  },
  
  updateUser: async (userId, data) => {
    const response = await api.put(`/users/${userId}`, data);
    return response.data;
  }
};

const transactionApi = {
  getTransactions: async (params) => {
    const response = await api.get('/transactions', { params });
    return response.data;
  }
};

const projectApi = {
  getProjects: async (type) => {
    const params = type ? { type } : {};
    const response = await api.get('/projects', { params });
    return response.data;
  }
};

const adminApi = {
  login: async (password) => {
    const response = await api.post('/admin/login', { password });
    return response.data;
  }
};

async function testSystem() {
  console.log('🧪 开始测试家庭积分管理系统...\n');

  try {
    // 1. 测试获取用户列表
    console.log('1. 测试获取用户列表');
    const users = await userApi.getUsers();
    console.log(`   ✅ 成功获取 ${users.length} 个用户`);
    console.log(`   📋 用户: ${users.map(u => u.name).join(', ')}\n`);

    // 2. 测试获取项目列表
    console.log('2. 测试获取项目列表');
    const earnProjects = await projectApi.getProjects('earn');
    const spendProjects = await projectApi.getProjects('spend');
    console.log(`   ✅ 获得积分项目: ${earnProjects.length} 个`);
    console.log(`   ✅ 花费积分项目: ${spendProjects.length} 个\n`);

    // 3. 测试积分操作
    console.log('3. 测试积分操作');
    const testUser = users[0];
    const initialScore = testUser.current_score;
    
    // 增加积分
    const updatedUser1 = await userApi.operateScore(testUser.id, {
      action: 'earn',
      amount: 10,
      reason: '测试增加积分',
      is_manual: true
    });
    console.log(`   ✅ 增加积分成功: ${initialScore} → ${updatedUser1.current_score}`);

    // 花费积分
    const updatedUser2 = await userApi.operateScore(testUser.id, {
      action: 'spend',
      amount: 5,
      reason: '测试花费积分',
      is_manual: true
    });
    console.log(`   ✅ 花费积分成功: ${updatedUser1.current_score} → ${updatedUser2.current_score}\n`);

    // 4. 测试交易记录
    console.log('4. 测试交易记录');
    const transactions = await transactionApi.getTransactions({
      user_id: testUser.id,
      limit: 10
    });
    console.log(`   ✅ 成功获取 ${transactions.length} 条交易记录`);
    if (transactions.length > 0) {
      console.log(`   📋 最新记录: ${transactions[0].reason} (${transactions[0].score_change > 0 ? '+' : ''}${transactions[0].score_change}分)\n`);
    }

    // 5. 测试管理员登录
    console.log('5. 测试管理员登录');
    const adminResult = await adminApi.login('admin');
    console.log(`   ✅ 管理员登录成功`);
    console.log(`   🔑 Token: ${adminResult.token.substring(0, 20)}...\n`);

    // 6. 测试用户更新
    console.log('6. 测试用户信息更新');
    const updatedUser = await userApi.updateUser(testUser.id, {
      name: '小明同学',
      avatar: '🧑‍🎓'
    });
    console.log(`   ✅ 用户信息更新成功: ${testUser.name} → ${updatedUser.name}`);
    console.log(`   🎨 头像更新: ${testUser.avatar} → ${updatedUser.avatar}\n`);

    console.log('🎉 所有测试通过！系统运行正常。');
    console.log('\n📊 系统状态:');
    console.log(`   👥 用户数量: ${users.length}`);
    console.log(`   📋 项目数量: ${earnProjects.length + spendProjects.length}`);
    console.log(`   💰 交易记录: ${transactions.length}`);
    console.log(`   🔐 管理员: 已配置`);

  } catch (error) {
    console.error('❌ 测试失败:', error);
    process.exit(1);
  }
}

// 运行测试
if (require.main === module) {
  testSystem().then(() => {
    process.exit(0);
  }).catch((error) => {
    console.error('测试过程中发生错误:', error);
    process.exit(1);
  });
}