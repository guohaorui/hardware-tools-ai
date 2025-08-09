const { createApp, ref } = Vue;

const TDD1JTAGApp = {
  setup() {
    const categories = ref([
      {
        title: 'PDM编码们',
        sites: [
          {
            name: '0302',
            description: '制成板',
            logo: 'https://cdn.jsdelivr.net/gh/WebStackPage/assets/images/logos/dribbble.png',
            url: 'https://example.com/tdd1jtag/schematic'
          },
          {
            name: '0301',
            description: '印刷板',
            logo: 'https://cdn.jsdelivr.net/gh/WebStackPage/assets/images/logos/dribbble.png',
            url: 'https://example.com/tdd1jtag/schematic'
          },
          {
            name: 'JGSCH',
            description: '结构要素图',
            logo: 'https://cdn.jsdelivr.net/gh/WebStackPage/assets/images/logos/dribbble.png',
            url: 'https://example.com/tdd1jtag/schematic'
          },
        ]
      },
      {
        title: '方案文件',
        sites: [
          {
            name: '总体设计方案',
            description: 'TDD1JTAG原理图文件',
            logo: 'https://cdn.jsdelivr.net/gh/WebStackPage/assets/images/logos/dribbble.png',
            url: 'https://example.com/tdd1jtag/schematic'
          },
          {
            name: '详细设计方案',
            description: 'TDD1JTAG PCB文件',
            logo: 'https://cdn.jsdelivr.net/gh/WebStackPage/assets/images/logos/dribbble.png',
            url: 'https://example.com/tdd1jtag/pcb'
          },
          {
            name: 'UT测试报告',
            description: 'TDD1JTAG物料清单',
            logo: 'https://cdn.jsdelivr.net/gh/WebStackPage/assets/images/logos/dribbble.png',
            url: 'https://example.com/tdd1jtag/bom'
          },
          {
            name: '软硬件接口文档',
            description: 'TDD1JTAG功能测试报告',
            logo: 'https://cdn.jsdelivr.net/gh/WebStackPage/assets/images/logos/dribbble.png',
            url: 'https://example.com/tdd1jtag/bom'
          },
          {
            name: '使用手册',
            description: 'TDD1JTAG用户手册',
            logo: 'https://cdn.jsdelivr.net/gh/WebStackPage/assets/images/logos/dribbble.png',
            url: 'https://example.com/tdd1jtag/bom'
          },
          {
            name: '逻辑需求文档',
            description: 'TDD1JTAG测试报告',
            logo: 'https://cdn.jsdelivr.net/gh/WebStackPage/assets/images/logos/dribbble.png',
            url: 'https://example.com/tdd1jtag/bom'
          }
        ]
      },
      {
        title: '21+N',
        sites: [
          {
            name: 'BOM验证报告',
            description: 'TDD1JTAG测试报告',
            logo: 'https://cdn.jsdelivr.net/gh/WebStackPage/assets/images/logos/pinterest.png',
            url: 'https://example.com/tdd1jtag/test-report'
          },
          {
            name: '归一化分析',
            description: 'TDD1JTAG使用说明书',
            logo: 'https://cdn.jsdelivr.net/gh/WebStackPage/assets/images/logos/pinterest.png',
            url: 'https://example.com/tdd1jtag/manual'
          },
          {
            name: 'Checklist核对报告',
            description: 'TDD1JTAG验收报告',
            logo: 'https://cdn.jsdelivr.net/gh/WebStackPage/assets/images/logos/pinterest.png',
            url: 'https://example.com/tdd1jtag/acceptance-report'
          },
          {
            name: '一致性分析',
            description: 'TDD1JTAG测试报告',
            logo: 'https://cdn.jsdelivr.net/gh/WebStackPage/assets/images/logos/pinterest.png',
            url: 'https://example.com/tdd1jtag/acceptance-report'
          },
          {
            name: '降额分析报告',
            description: 'TDD1JTAG测试报告',
            logo: 'https://cdn.jsdelivr.net/gh/WebStackPage/assets/images/logos/pinterest.png',
            url: 'https://example.com/tdd1jtag/acceptance-report'
          },
        ]
      }
    ]);

    return {
      categories
    };
  },
  template: `
    <div class="webstack-container">
      <header class="header">
        <div class="container">
          <div class="logo">
            <a href="../index.html" class="back-button" title="返回首页">
              <i class="fa fa-arrow-left"></i>
            </a>
            <img src="https://www.huawei.com/-/media/htemplate-home/1.0.1.20250729155709/components/assets/img/favicon-logo.svg" alt="图片加载bug啦">
            <span>TDD1JTAG详情</span>
          </div>
          <div class="header-right">
            <a href="../index.html" title="返回首页"><i class="fa fa-home"></i></a>
          </div>
        </div>
      </header>
      
      <div class="main-content">
        <div class="container">
          <div class="content-area">
            <div class="page-header">
              <h2>TDD1JTAG - JTAG串链板</h2>
              <p class="lead">TDD1JTAG是一种用于JTAG测试的串链板，提供了便捷的测试接口和功能。</p>
            </div>
            
            <div v-for="(category, index) in categories" :key="index" class="category-section">
              <h4 class="category-title">
                <i class="fa fa-bookmark-o"></i>
                {{ category.title }}
              </h4>
              
              <div class="row site-list">
                <div v-for="(site, siteIndex) in category.sites" :key="siteIndex" class="col-sm-3">
                  <div class="site-card">
                    <a :href="site.url">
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
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <footer class="footer">
        <div class="container">
          <div class="copyright">
            © 2023 硬件工具导航 - WebStack风格
          </div>
        </div>
      </footer>
    </div>
  `
};

const app = createApp(TDD1JTAGApp);
app.mount('#tdd1jtag-app');