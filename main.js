const { createApp, ref } = Vue;

const App = {
  setup() {
    // 原理图悬浮元素数据
    const schematicFloatItems = ref([
      { name: 'JTAG', description: '串链板', url: 'https://www.elecfans.com/baike/yuanqijian/diangan/', author: '王五' },
      { name: 'AT24', description: '音频板，DDR4/MCF2', url: 'https://www.baidu.com', author: '张三' },
      { name: 'SER8', description: '串口板,MCF2/FLASH', url: 'https://www.elecfans.com/baike/dianzudianrong/dianrong/', author: '李四' }
    ]);
    
    // 是否显示悬浮元素
    const showSchematicFloat = ref(false);
    
    const categories = ref([
      {
        title: '常用推荐',
        sites: [
          {
            name: 'Dribbble',
            description: '全球顶尖的设计师社区平台。',
            logo: 'https://cdn.jsdelivr.net/gh/WebStackPage/assets/images/logos/dribbble.png',
            url: 'https://dribbble.com/'
          }
        ]
      },
      {
        title: '流程工具',
        sites: [
          {
            name: 'Pinterest',
            description: '全球最大的图片分享网站',
            logo: 'https://cdn.jsdelivr.net/gh/WebStackPage/assets/images/logos/pinterest.png',
            url: 'https://www.pinterest.com/'
          }
        ]
      },
      {
        title: '开发辅助',
        sites: [
          {
            name: '器件图谱',
            description: '器件图谱网站',
            logo: '',
            url: ''
          },
          {
            name: '原理图',
            description: '原理图网站',
            logo: 'https://www.10010.com/favicon.ico',
            url: 'https://www.10010.com/'
          },
          {
            name: '库存查询',
            description: '库存查询网站',
            logo: 'https://www.10010.com/favicon.ico',
            url: 'https://www.10010.com/'
          },
          {
            name: '成本查询',
            description: '成本查询网站',
            logo: 'https://www.10010.com/favicon.ico',
            url: 'https://www.10010.com/'
          }
        ]
      },
      {
        title: '学习资源',
        sites: [
          {
            name: '觅元素',
            description: '提供2000万+设计素产品素材',
            logo: 'https://cdn.jsdelivr.net/gh/WebStackPage/assets/images/logos/51yuansu.png',
            url: 'http://www.51yuansu.com/'
          }
        ]
      },
      {
        title: '硬件工具',
        sites: [
          {
            name: 'Qalculate',
            description: '进制转换工具，超强计算器',
            logo: 'https://qalculate.github.io/images/qalculate-icon.png',
            url: 'https://qalculate.github.io/'
          },
          {
            name: 'PCB阻抗计算器',
            description: 'PCB阻抗计算器，计算PCB上不同层的阻抗值',
            logo: 'https://www.eet-china.com/favicon.ico',
            url: 'https://www.eet-china.com/tools/48.html'
          },
          {
            name: '单位转换',
            description: '常见单位转换工具，如mil转mm，oz/ft^2转mil等',
            logo: 'https://cdn.jsdelivr.net/gh/WebStackPage/assets/images/logos/elecfans.png',
            url: 'https://www.elecfans.com/'
          }
        ]
      },
      {
        title: '单板交付件',
        sites: [
          {
            name: 'TDD1JTAG',
            description: 'JTAG串链板',
            logo: 'https://qalculate.github.io/images/qalculate-icon.png',
            url: './boards/tdd1jtag.html'
          },
          {
            name: 'TDD1RLYI',
            description: '继电器板',
            logo: 'https://qalculate.github.io/images/qalculate-icon.png',
            url: 'https://qalculate.github.io/'
          },  
          {
            name: 'TD5xTA',
            description: '506验证板',
            logo: 'https://qalculate.github.io/images/qalculate-icon.png',
            url: 'https://qalculate.github.io/'
          },
          {
            name: 'TD5xTB',
            description: '506验证板',
            logo: 'https://qalculate.github.io/images/qalculate-icon.png',
            url: 'https://qalculate.github.io/'
          },
          {
            name: 'PE模块',
            description: '数字测试激励与感知模块',
            logo: 'https://qalculate.github.io/images/qalculate-icon.png',
            url: 'https://qalculate.github.io/'
          },
        ]
      }
    ]);

    return {
      categories,
      schematicFloatItems,
      showSchematicFloat
    };
  },
  template: `
    <div class="webstack-container">
      <header class="header">
        <div class="container">
          <div class="logo">
            <img src="https://www.huawei.com/-/media/htemplate-home/1.0.1.20250729155709/components/assets/img/favicon-logo.svg" alt="WebStack">
            <span>硬件工具导航</span>
          </div>
          <div class="header-right">
            <a href="https://github.com" target="_blank" class="github-corner">
              <i class="fa fa-github"></i>
            </a>
          </div>
        </div>
      </header>
      
      <div class="main-content">
        <div class="container">
          <div class="sidebar">
            <div class="card">
              <div class="card-header">
                <i class="fa fa-bookmark"></i> 导航大全
              </div>
              <div class="card-body">
                <ul class="sidebar-nav">
                  <li v-for="(category, index) in categories" :key="index">
                    <a href="#" @click.prevent="scrollToCategory(index)">
                      <i class="fa fa-star"></i>
                      <span>{{ category.title }}</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          <div class="content-area">
            <div v-for="(category, categoryIndex) in categories" :key="categoryIndex" class="category-section">
              <h4 class="category-title">
                <i class="fa fa-bookmark-o"></i>
                {{ category.title }}
              </h4>
              
              <div class="row site-list">
                <div v-for="(site, siteIndex) in category.sites" :key="siteIndex" class="col-sm-3">
                  <div class="site-card">
                    <a :href="site.url" target="_blank">
                      <div class="card-body">
                        <div class="site-logo">
                          <img :src="site.logo" :alt="site.name">
                        </div>
                        <div class="site-info">
                          <h5 class="site-name">{{ site.name }}</h5>
                          <p class="site-desc">{{ site.description }}</p>
                        </div>
                      </div>
                    </a>
                    <!-- 为原理图网站添加悬浮按钮 -->
                    <div v-if="category.title === '开发辅助' && site.name === '原理图'" class="float-button" @click.stop="toggleSchematicFloat">
                      <i class="fa fa-ellipsis-h"></i>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 原理图悬浮元素 -->
      <div v-if="showSchematicFloat" class="schematic-float-container">
        <div class="schematic-float-header">
          <h4>原理图们</h4>
          <button class="close-button" @click="toggleSchematicFloat">
            <i class="fa fa-times"></i>
          </button>
        </div>
        <div class="schematic-float-body">
          <div v-for="(item, index) in schematicFloatItems" :key="index" class="float-item" @click="handleFloatItemClick(item)">
            <h5>{{ item.name }}</h5>
            <p>{{ item.description }}</p>
            <div class="float-item-author">
              <i class="fa fa-user"></i> 作者: {{ item.author }}
            </div>
            <div class="float-item-link">
              <i class="fa fa-external-link"></i> 点击查看详情
            </div>
          </div>
        </div>
      </div>
      
      <footer class="footer">
        <div class="container">
          <div class="copyright">
            © 2025 硬件工具导航 - WebStack风格
          </div>
        </div>
      </footer>
    </div>
  `,
  methods: {
    scrollToCategory(index) {
      const sections = document.querySelectorAll('.category-section');
      if (sections[index]) {
        sections[index].scrollIntoView({ behavior: 'smooth' });
      }
    },
    
    // 切换显示/隐藏原理图悬浮元素
    toggleSchematicFloat(event) {
      this.showSchematicFloat = !this.showSchematicFloat;
      
      // 如果是显示悬浮窗，则定位到原理图组件附近
      if (this.showSchematicFloat && event) {
        // 获取原理图卡片元素 - 使用事件目标的父元素
        const floatButton = event.currentTarget;
        const schematicCard = floatButton.closest('.site-card');
        
        if (schematicCard) {
          // 获取悬浮窗元素
          const floatContainer = document.querySelector('.schematic-float-container');
          if (floatContainer) {
            // 获取卡片位置
            const cardRect = schematicCard.getBoundingClientRect();
            // 设置悬浮窗位置，靠近原理图卡片
            floatContainer.style.position = 'absolute';
            floatContainer.style.top = `${cardRect.bottom + window.scrollY + 10}px`;
            floatContainer.style.left = `${cardRect.left + window.scrollX}px`;
            floatContainer.style.right = 'auto';
            floatContainer.style.bottom = 'auto';
          }
        }
      }
    },
    
    // 点击悬浮元素项
    handleFloatItemClick(item) {
      if (item.url) {
        window.open(item.url, '_blank');
      } else {
        alert(`${item.name}: ${item.description} - 暂无链接`);
      }
    }
  }
};

const app = createApp(App);
app.mount('#app');