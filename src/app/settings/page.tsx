"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User,
  Shield,
  CreditCard,
  Bell,
  Globe,
  Key,
  Mail,
  Phone,
  Building,
  Save,
  Camera,
  Trash2
} from 'lucide-react';

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  company: string;
  role: string;
  avatar?: string;
}

interface SecuritySettings {
  twoFactorEnabled: boolean;
  emailNotifications: boolean;
  smsNotifications: boolean;
  sessionTimeout: number;
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const [profile, setProfile] = useState<UserProfile>({
    name: '张三',
    email: 'zhangsan@company.com',
    phone: '13800138000',
    company: '智链科技有限公司',
    role: '技术总监'
  });

  const [security, setSecurity] = useState<SecuritySettings>({
    twoFactorEnabled: false,
    emailNotifications: true,
    smsNotifications: false,
    sessionTimeout: 30
  });

  const [isSaving, setIsSaving] = useState(false);

  const handleProfileChange = (field: keyof UserProfile, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleSecurityChange = (field: keyof SecuritySettings, value: boolean | number) => {
    setSecurity(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    // 模拟保存
    setTimeout(() => {
      setIsSaving(false);
      // 这里可以添加成功提示
    }, 1000);
  };

  const tabs = [
    { id: 'profile', label: '个人资料', icon: User },
    { id: 'security', label: '安全设置', icon: Shield },
    { id: 'billing', label: '账单管理', icon: CreditCard },
    { id: 'notifications', label: '通知设置', icon: Bell },
    { id: 'preferences', label: '偏好设置', icon: Globe }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-black key-data">账户设置</h1>
          <p className="mt-2 text-muted-foreground">管理您的个人信息、安全设置和账户偏好</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* 左侧导航 */}
          <div className="lg:col-span-1">
            <div className="card p-4">
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                      activeTab === tab.id
                        ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                        : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* 右侧内容 */}
          <div className="lg:col-span-3">
            {activeTab === 'profile' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="card p-6">
                  <h2 className="text-2xl font-bold mb-6">个人资料</h2>
                  
                  <div className="space-y-6">
                    {/* 头像 */}
                    <div className="flex items-center gap-6">
                      <div className="relative">
                        <div className="w-20 h-20 rounded-full bg-blue-500/20 flex items-center justify-center">
                          {profile.avatar ? (
                            <img src={profile.avatar} alt="Avatar" className="w-20 h-20 rounded-full object-cover" />
                          ) : (
                            <User className="w-8 h-8 text-blue-400" />
                          )}
                        </div>
                        <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                          <Camera className="w-4 h-4 text-white" />
                        </button>
                      </div>
                      <div>
                        <h3 className="font-semibold">头像</h3>
                        <p className="text-sm text-muted-foreground">支持 JPG、PNG 格式，最大 2MB</p>
                      </div>
                    </div>

                    {/* 基本信息 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">姓名 *</label>
                        <input
                          type="text"
                          value={profile.name}
                          onChange={(e) => handleProfileChange('name', e.target.value)}
                          className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-blue-500"
                          placeholder="请输入姓名"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium mb-2">邮箱 *</label>
                        <input
                          type="email"
                          value={profile.email}
                          onChange={(e) => handleProfileChange('email', e.target.value)}
                          className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-blue-500"
                          placeholder="请输入邮箱"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium mb-2">手机号</label>
                        <input
                          type="tel"
                          value={profile.phone}
                          onChange={(e) => handleProfileChange('phone', e.target.value)}
                          className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-blue-500"
                          placeholder="请输入手机号"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium mb-2">公司</label>
                        <input
                          type="text"
                          value={profile.company}
                          onChange={(e) => handleProfileChange('company', e.target.value)}
                          className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-blue-500"
                          placeholder="请输入公司名称"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium mb-2">职位</label>
                        <input
                          type="text"
                          value={profile.role}
                          onChange={(e) => handleProfileChange('role', e.target.value)}
                          className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-blue-500"
                          placeholder="请输入职位"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'security' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="card p-6">
                  <h2 className="text-2xl font-bold mb-6">安全设置</h2>
                  
                  <div className="space-y-6">
                    {/* 密码 */}
                    <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10">
                      <div>
                        <h3 className="font-semibold">登录密码</h3>
                        <p className="text-sm text-muted-foreground">上次更新：2024-12-01</p>
                      </div>
                      <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors">
                        修改密码
                      </button>
                    </div>

                    {/* 两步验证 */}
                    <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10">
                      <div>
                        <h3 className="font-semibold">两步验证</h3>
                        <p className="text-sm text-muted-foreground">增强账户安全性</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={security.twoFactorEnabled}
                          onChange={(e) => handleSecurityChange('twoFactorEnabled', e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                      </label>
                    </div>

                    {/* 会话超时 */}
                    <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                      <h3 className="font-semibold mb-2">会话超时</h3>
                      <p className="text-sm text-muted-foreground mb-4">设置自动登出的时间</p>
                      <select
                        value={security.sessionTimeout}
                        onChange={(e) => handleSecurityChange('sessionTimeout', parseInt(e.target.value))}
                        className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-foreground focus:outline-none focus:border-blue-500"
                      >
                        <option value={15}>15分钟</option>
                        <option value={30}>30分钟</option>
                        <option value={60}>1小时</option>
                        <option value={120}>2小时</option>
                        <option value={0}>永不</option>
                      </select>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'billing' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="card p-6">
                  <h2 className="text-2xl font-bold mb-6">账单管理</h2>
                  
                  <div className="space-y-6">
                    {/* 当前计划 */}
                    <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                      <h3 className="font-semibold mb-2">当前计划</h3>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-lg font-bold">企业版</p>
                          <p className="text-sm text-muted-foreground">¥50,000/年</p>
                        </div>
                        <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors">
                          升级计划
                        </button>
                      </div>
                    </div>

                    {/* 支付方式 */}
                    <div>
                      <h3 className="font-semibold mb-4">支付方式</h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10">
                          <div className="flex items-center gap-3">
                            <CreditCard className="w-5 h-5 text-blue-400" />
                            <div>
                              <p className="font-medium">工商银行 ****1234</p>
                              <p className="text-sm text-muted-foreground">默认支付方式</p>
                            </div>
                          </div>
                          <button className="text-blue-400 hover:text-blue-300">编辑</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'notifications' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="card p-6">
                  <h2 className="text-2xl font-bold mb-6">通知设置</h2>
                  
                  <div className="space-y-6">
                    {/* 邮件通知 */}
                    <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10">
                      <div>
                        <h3 className="font-semibold">邮件通知</h3>
                        <p className="text-sm text-muted-foreground">接收重要更新和通知</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={security.emailNotifications}
                          onChange={(e) => handleSecurityChange('emailNotifications', e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                      </label>
                    </div>

                    {/* 短信通知 */}
                    <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10">
                      <div>
                        <h3 className="font-semibold">短信通知</h3>
                        <p className="text-sm text-muted-foreground">接收紧急通知和验证码</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={security.smsNotifications}
                          onChange={(e) => handleSecurityChange('smsNotifications', e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                      </label>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'preferences' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="card p-6">
                  <h2 className="text-2xl font-bold mb-6">偏好设置</h2>
                  
                  <div className="space-y-6">
                    {/* 语言设置 */}
                    <div>
                      <label className="block text-sm font-medium mb-2">语言</label>
                      <select className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-foreground focus:outline-none focus:border-blue-500">
                        <option value="zh">中文</option>
                        <option value="en">English</option>
                        <option value="ja">日本語</option>
                      </select>
                    </div>

                    {/* 时区设置 */}
                    <div>
                      <label className="block text-sm font-medium mb-2">时区</label>
                      <select className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-foreground focus:outline-none focus:border-blue-500">
                        <option value="Asia/Shanghai">中国标准时间 (UTC+8)</option>
                        <option value="America/New_York">美国东部时间 (UTC-5)</option>
                        <option value="Europe/London">格林威治时间 (UTC+0)</option>
                      </select>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 保存按钮 */}
            <div className="flex justify-end">
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-600 disabled:to-gray-700 text-white rounded-lg font-semibold transition-all duration-200 flex items-center gap-2"
              >
                {isSaving ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    保存中...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    保存设置
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
} 