
import React from 'react';

// Helper to download a string as a file
const downloadFile = (content: string, filename: string) => {
  const blob = new Blob(['\ufeff', content], { type: 'application/msword' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const generateManual = () => {
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>统信UOS安装模拟器 - 项目说明</title>
      <style>
        body { font-family: 'SimSun', 'Songti SC', serif; line-height: 1.6; }
        h1 { text-align: center; color: #333; }
        h2 { border-bottom: 2px solid #0078d4; padding-bottom: 5px; margin-top: 30px; color: #0078d4; }
        h3 { color: #555; margin-top: 20px; }
        .step { margin-bottom: 20px; }
        .img-placeholder { 
          width: 100%; height: 200px; background-color: #f0f0f0; border: 1px dashed #999; 
          display: flex; align-items: center; justify-content: center; color: #666; margin: 10px 0;
        }
        code { background: #f4f4f4; padding: 2px 5px; border-radius: 3px; font-family: monospace; }
      </style>
    </head>
    <body>
      <h1>统信 UOS V20 安装模拟器项目介绍</h1>
      
      <h2>1. 项目简介</h2>
      <p>本项目是一个基于 Web 的交互式教学模拟器，旨在帮助用户熟悉在 VMware Workstation 环境下安装统信 UOS Server V20 操作系统的全过程。通过高度还原的界面和交互逻辑，用户可以在无需下载庞大镜像文件和占用本地资源的情况下，体验完整的安装流程。</p>
      
      <h2>2. 技术栈设计</h2>
      <ul>
        <li><strong>核心框架:</strong> React 18 - 用于构建组件化、响应式的用户界面。</li>
        <li><strong>样式库:</strong> Tailwind CSS - 提供原子类 CSS，快速构建现代化的布局和样式。</li>
        <li><strong>图标库:</strong> Lucide React - 提供美观、统一的 SVG 图标。</li>
        <li><strong>语言:</strong> TypeScript - 确保代码的类型安全和可维护性。</li>
      </ul>

      <h2>3. 模拟安装全流程说明</h2>

      <div class="step">
        <h3>步骤 1: VMware 初始界面</h3>
        <p>启动模拟器后，进入 VMware Workstation 16 Pro 主界面。点击“创建新的虚拟机”按钮开始。</p>
        <div class="img-placeholder">[图片 1-1: VMware Workstation 主界面]</div>
      </div>

      <div class="step">
        <h3>步骤 2: 新建虚拟机向导 - 安装来源</h3>
        <p>在向导中，选择“稍后安装操作系统(S)”，以便先配置硬件环境。</p>
        <div class="img-placeholder">[图片 1-2: 安装来源选择界面]</div>
      </div>

      <div class="step">
        <h3>步骤 3: 选择操作系统</h3>
        <p>选择客户机操作系统为 <code>Linux</code>，版本选择 <code>Debian 10.x 64 位</code>（UOS V20 基于 Debian）。</p>
        <div class="img-placeholder">[图片 1-3: 操作系统选择界面]</div>
      </div>

      <div class="step">
        <h3>步骤 4: 命名虚拟机</h3>
        <p>将虚拟机命名为 <code>server01</code>，并确认安装位置。</p>
        <div class="img-placeholder">[图片 1-4: 虚拟机命名界面]</div>
      </div>

      <div class="step">
        <h3>步骤 5: 磁盘配置</h3>
        <p>设置最大磁盘大小为 <code>100 GB</code>，并选择“将虚拟磁盘拆分成多个文件”。</p>
        <div class="img-placeholder">[图片 1-5: 磁盘容量配置]</div>
      </div>

      <div class="step">
        <h3>步骤 6: 自定义硬件</h3>
        <p>点击“自定义硬件”，设置内存为 2GB，加载 UOS ISO 镜像文件，网络模式选择 NAT。</p>
        <div class="img-placeholder">[图片 1-6: 硬件自定义界面]</div>
      </div>

      <div class="step">
        <h3>步骤 7: 启动虚拟机</h3>
        <p>配置完成后，在主界面点击“开启此虚拟机”。</p>
        <div class="img-placeholder">[图片 1-7: 虚拟机就绪界面]</div>
      </div>

      <div class="step">
        <h3>步骤 8: 语言选择</h3>
        <p>系统启动后，选择安装语言为“简体中文 (中国)”。</p>
        <div class="img-placeholder">[图片 1-8: UOS 语言选择界面]</div>
      </div>

      <div class="step">
        <h3>步骤 9: 手动分区</h3>
        <p>进入“安装目的地”，选择手动分区。创建 <code>/boot</code> (500MB), <code>swap</code> (4GB), <code>/</code> (10GB) 等分区，文件系统使用 xfs。</p>
        <div class="img-placeholder">[图片 1-9: 手动分区界面]</div>
      </div>

      <div class="step">
        <h3>步骤 10: 用户设置</h3>
        <p>创建用户 <code>wm</code>，并设置根密码。</p>
        <div class="img-placeholder">[图片 1-10: 用户创建界面]</div>
      </div>

      <div class="step">
        <h3>步骤 11: 安装完成与重启</h3>
        <p>等待安装进度条完成，点击“重启系统”。</p>
        <div class="img-placeholder">[图片 1-11: 安装完成界面]</div>
      </div>

      <div class="step">
        <h3>步骤 12: 登录与桌面</h3>
        <p>重启后接受许可协议，使用 <code>wm</code> 用户登录，进入 UOS 桌面环境。</p>
        <div class="img-placeholder">[图片 1-12: UOS 桌面]</div>
      </div>

    </body>
    </html>
  `;
  downloadFile(htmlContent, '文档介绍.doc');
};

export const generateCode = () => {
  // Simulating the code content for the document
  const codeContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>统信UOS安装模拟器 - 源代码</title>
      <style>
        body { font-family: 'Courier New', monospace; font-size: 12px; }
        h2 { color: #0078d4; border-bottom: 1px solid #ccc; }
        pre { background: #f4f4f4; padding: 10px; border: 1px solid #ddd; white-space: pre-wrap; word-wrap: break-word; }
      </style>
    </head>
    <body>
      <h1>项目源代码</h1>
      
      <h2>1. metadata.json</h2>
      <pre>
{
  "name": "VMware & UOS Simulator",
  "description": "An interactive educational simulation...",
  "requestFramePermissions": []
}
      </pre>

      <h2>2. types.ts</h2>
      <pre>
export enum AppStep {
  VM_DASHBOARD = 'VM_DASHBOARD',
  WIZARD_WELCOME = 'WIZARD_WELCOME',
  // ... other steps
  UOS_DESKTOP = 'UOS_DESKTOP'
}

export interface VMState {
  name: string;
  location: string;
  diskSize: number;
  memory: number;
  processors: number;
  isoLoaded: boolean;
  networkMode: 'bridged' | 'nat' | 'host-only';
  partitions: Partition[];
  rootPasswordSet: boolean;
  userCreated: boolean;
  userName: string;
}
// ... See full file in project
      </pre>

      <h2>3. App.tsx (Main Logic)</h2>
      <pre>
import React, { useState, useEffect } from 'react';
import { AppStep, VMState, DEFAULT_VM_STATE } from './types';
// ... imports

const App: React.FC = () => {
  const [step, setStep] = useState&lt;AppStep&gt;(AppStep.VM_DASHBOARD);
  const [vmState, setVmState] = useState&lt;VMState&gt;(DEFAULT_VM_STATE);
  
  // Logic for Wizard Navigation, Reset, and Rendering
  // ...
  
  return (
    &lt;div className="flex items-center justify-center min-h-screen bg-gray-900..."&gt;
       {/* UI Structure mimicking VMware */}
    &lt;/div&gt;
  );
};
export default App;
      </pre>

      <h2>4. components/UOSInstaller.tsx (Installation Logic)</h2>
      <pre>
import React, { useState, useEffect } from 'react';
// ...

export const UOSInstaller: React.FC&lt;Props&gt; = ({ step, setStep, vmState, updateVM, onReset }) => {
  // State for manual partitioning
  const [loading, setLoading] = useState(0);
  
  // Detailed render logic for partitions
  // ...
  
  if (step === AppStep.UOS_PARTITION) {
     // Manual Partition Interface implementation
     return (
        &lt;InstallerLayout title="手动分区" ...&gt;
           {/* Partition Table and Controls */}
        &lt;/InstallerLayout&gt;
     );
  }
  
  // ... Other steps (User creation, Loading, License)
  
  return null;
};
      </pre>

      <h2>5. components/Wizard.tsx</h2>
      <pre>
// Implements the step-by-step VMware creation wizard
// ...
      </pre>

       <h2>6. components/UOSDesktop.tsx</h2>
      <pre>
// Implements the post-installation desktop environment with Dock and Menu
// ...
      </pre>

    </body>
    </html>
  `;
  downloadFile(codeContent, '代码.doc');
};
