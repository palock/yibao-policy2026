/**
 * 医保政策通 - 主逻辑
 */
(function() {
  'use strict';

  // ===== 字号切换 =====
  const fontToggle = document.getElementById('fontToggle');
  const fontPanel = document.getElementById('fontPanel');
  const fontBtns = document.querySelectorAll('.font-btn');
  const savedSize = localStorage.getItem('yibao-font-size') || 'medium';

  // 初始化字号
  document.documentElement.classList.add('font-size-' + savedSize);
  fontBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.size === savedSize);
  });

  fontToggle.addEventListener('click', () => {
    const hidden = fontPanel.hidden;
    fontPanel.hidden = !hidden;
  });

  fontBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const size = btn.dataset.size;
      document.documentElement.className = document.documentElement.className
        .replace(/font-size-\w+/g, '')
        .trim();
      document.documentElement.classList.add('font-size-' + size);
      fontBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      localStorage.setItem('yibao-font-size', size);
      fontPanel.hidden = true;
    });
  });

  // 点击外部关闭字号面板
  document.addEventListener('click', (e) => {
    if (!fontPanel.contains(e.target) && !fontToggle.contains(e.target)) {
      fontPanel.hidden = true;
    }
  });

  // ===== 移动端菜单 =====
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  mobileMenuBtn.addEventListener('click', () => {
    const expanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
    mobileMenuBtn.setAttribute('aria-expanded', !expanded);
    mobileMenu.hidden = expanded;
  });

  // 点击菜单链接后关闭
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.hidden = true;
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // ===== 导航高亮 =====
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const sections = document.querySelectorAll('section[id]');
  const header = document.querySelector('.site-header');

  function updateActiveNav() {
    let current = '';
    const headerH = Math.max(header.offsetHeight + 32, 80);
    sections.forEach(section => {
      const top = section.offsetTop - headerH;
      if (window.scrollY >= top) {
        current = section.id;
      }
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // ===== Header 滚动收缩 =====
  let lastScroll = 0;
  function updateHeaderState() {
    const scrollY = window.scrollY;
    if (scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScroll = scrollY;
  }
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  // ===== 回到顶部 =====
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ===== 省市联动选择 =====
  const provinceSelectHero = document.getElementById('provinceSelectHero');
  const citySelectHero = document.getElementById('citySelectHero');
  const provinceSelect = document.getElementById('provinceSelect');
  const citySelect = document.getElementById('citySelect');
  const insuranceType = document.getElementById('insuranceType');
  const personType = document.getElementById('personType');
  const searchBtnHero = document.getElementById('searchBtnHero');
  const policyResult = document.getElementById('policyResult');
  const policyPlaceholder = document.getElementById('policyPlaceholder');

  // 城市选择器配置
  const cityOptions = {
    beijing: [
      { value: 'beijing', label: '北京市' }
    ],
    jilin: [
      { value: 'changchun', label: '长春市' },
      { value: 'jilin', label: '吉林市' },
      { value: 'siping', label: '四平市' },
      { value: 'baicheng', label: '白城市' }
    ],
    henan: [
      { value: 'zhengzhou', label: '郑州市' },
      { value: 'luoyang', label: '洛阳市' },
      { value: 'nanyang', label: '南阳市' },
      { value: 'xinxiang', label: '新乡市' }
    ],
    hubei: [
      { value: 'wuhan', label: '武汉市' }
    ],
    zhejiang: [
      { value: 'hangzhou', label: '杭州市' },
      { value: 'ningbo', label: '宁波市' }
    ],
    guangdong: [
      { value: 'guangzhou', label: '广州市' },
      { value: 'shenzhen', label: '深圳市' }
    ],
    sichuan: [
      { value: 'chengdu', label: '成都市' }
    ],
    jiangsu: [
      { value: 'nanjing', label: '南京市' },
      { value: 'suzhou', label: '苏州市' }
    ]
  };

  // 更新城市下拉选项
  function updateCitySelect(province, citySelectEl, heroSelect = false) {
    citySelectEl.innerHTML = '<option value="">请选择地市</option>';
    
    if (!province || !cityOptions[province]) {
      citySelectEl.disabled = true;
      return;
    }

    const cities = cityOptions[province];
    cities.forEach(city => {
      const option = document.createElement('option');
      option.value = city.value;
      option.textContent = city.label;
      citySelectEl.appendChild(option);
    });
    
    citySelectEl.disabled = false;
    
    // 如果只有一个城市（如北京），自动选中
    if (cities.length === 1 && heroSelect) {
      citySelectEl.value = cities[0].value;
    }
  }

  // 省份选择变化 - Hero区域
  provinceSelectHero.addEventListener('change', () => {
    updateCitySelect(provinceSelectHero.value, citySelectHero, true);
  });

  // 省份选择变化 - 政策查询区域
  provinceSelect.addEventListener('change', () => {
    updateCitySelect(provinceSelect.value, citySelect, false);
    renderPolicy();
  });

  // 城市选择变化
  citySelectHero.addEventListener('change', () => {
    // Hero区域选择城市后，同步到政策查询区域
    if (citySelectHero.value) {
      provinceSelect.value = provinceSelectHero.value;
      updateCitySelect(provinceSelect.value, citySelect, false);
      citySelect.value = citySelectHero.value;
    }
  });

  citySelect.addEventListener('change', renderPolicy);
  insuranceType.addEventListener('change', renderPolicy);
  personType.addEventListener('change', renderPolicy);

  // Hero搜索按钮
  searchBtnHero.addEventListener('click', () => {
    const province = provinceSelectHero.value;
    const city = citySelectHero.value;
    
    if (!province) {
      provinceSelectHero.focus();
      return;
    }
    if (!city) {
      citySelectHero.focus();
      return;
    }
    
    // 同步到政策查询区域
    provinceSelect.value = province;
    updateCitySelect(province, citySelect, false);
    citySelect.value = city;
    
    renderPolicy();
    const headerH = Math.max(header.offsetHeight + 32, 80);
    const targetTop = document.getElementById('policy').getBoundingClientRect().top + window.scrollY - headerH;
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  });

  // ===== 渲染政策内容 =====
  function renderPolicy() {
    const province = provinceSelect.value;
    const city = citySelect.value;
    
    if (!province || !city) {
      policyResult.hidden = true;
      policyPlaceholder.hidden = false;
      return;
    }

    const provinceData = POLICY_DATA[province];
    if (!provinceData) return;
    
    const cityData = provinceData.cities[city];
    if (!cityData) return;

    const insType = insuranceType.value;
    const pType = personType.value;
    const insData = cityData[insType];

    policyPlaceholder.hidden = true;
    policyResult.hidden = false;

    const personLabel = pType === 'active' ? '在职人员' : '退休人员';

    let html = `
      <div class="policy-header">
        <h3>${provinceData.name} · ${cityData.name} · ${insData.name}</h3>
        <p>当前查看：${personLabel} · 仅供参考，以当地最新政策为准</p>
      </div>
      <div class="policy-tabs" role="tablist">
        <button class="policy-tab active" role="tab" data-tab="outpatient" aria-selected="true">门诊报销</button>
        <button class="policy-tab" role="tab" data-tab="inpatient" aria-selected="false">住院报销</button>
      </div>
    `;

    html += renderOutpatient(insData.outpatient, pType, insType);
    html += renderInpatient(insData.inpatient, pType, insType);

    policyResult.innerHTML = html;

    // 绑定Tab切换
    policyResult.querySelectorAll('.policy-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        policyResult.querySelectorAll('.policy-tab').forEach(t => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        policyResult.querySelectorAll('.policy-tab-content').forEach(c => c.classList.remove('active'));
        policyResult.querySelector(`[data-content="${tab.dataset.tab}"]`).classList.add('active');
      });
    });
  }

  function renderOutpatient(data, pType, insType) {
    let tableHtml = '';

    if (data.headers) {
      tableHtml = `<table class="policy-table"><thead><tr>`;
      data.headers.forEach(h => { tableHtml += `<th>${h}</th>`; });
      tableHtml += `</tr></thead><tbody>`;
      data.details.forEach(row => {
        tableHtml += `<tr>`;
        if (row.level !== undefined) tableHtml += `<td>${row.level}</td>`;
        if (row.category !== undefined) tableHtml += `<td>${row.category}</td>`;
        if (row.deductible !== undefined) tableHtml += `<td>${row.deductible}</td>`;
        if (row.desc !== undefined) tableHtml += `<td>${row.desc}</td>`;
        if (row.rate !== undefined) tableHtml += `<td><span class="highlight-val">${row.rate}</span></td>`;
        if (row.rate_active !== undefined) {
          const rate = pType === 'retired' && row.rate_retired ? row.rate_retired : row.rate_active;
          tableHtml += `<td><span class="highlight-val">${rate}</span></td>`;
        }
        if (row.rate_student !== undefined) {
          tableHtml += `<td><span class="highlight-val">${row.rate_student}</span></td>`;
        }
        if (row.rate_other !== undefined) {
          tableHtml += `<td><span class="highlight-val">${row.rate_other}</span></td>`;
        }
        tableHtml += `</tr>`;
      });
      tableHtml += `</tbody></table>`;
    }

    return `
      <div class="policy-tab-content active" data-content="outpatient">
        <h4 class="policy-subtitle">${data.title}</h4>
        <p><strong>起付线：</strong>${data.deductible}</p>
        <p><strong>封顶线：</strong>${data.cap}</p>
        ${tableHtml}
        ${data.note ? `<div class="policy-note">💡 ${data.note}</div>` : ''}
      </div>
    `;
  }

  function renderInpatient(data, pType, insType) {
    let tableHtml = '';

    if (data.headers) {
      tableHtml = `<table class="policy-table"><thead><tr>`;
      data.headers.forEach(h => { tableHtml += `<th>${h}</th>`; });
      tableHtml += `</tr></thead><tbody>`;
      data.details.forEach(row => {
        tableHtml += `<tr>`;
        if (row.range !== undefined) {
          tableHtml += `<td>${row.range}</td>`;
          tableHtml += `<td><span class="highlight-val">${row.level1}</span></td>`;
          tableHtml += `<td><span class="highlight-val">${row.level2}</span></td>`;
          tableHtml += `<td><span class="highlight-val">${row.level3}</span></td>`;
        } else if (row.level !== undefined) {
          tableHtml += `<td>${row.level}</td>`;
          if (row.deductible !== undefined) tableHtml += `<td>${row.deductible}</td>`;
          if (row.rate !== undefined) tableHtml += `<td><span class="highlight-val">${row.rate}</span></td>`;
          if (row.rate_active !== undefined) {
            const rate = pType === 'retired' && row.rate_retired ? row.rate_retired : row.rate_active;
            tableHtml += `<td><span class="highlight-val">${rate}</span></td>`;
          }
          if (row.rate_student !== undefined) {
            tableHtml += `<td><span class="highlight-val">${row.rate_student}</span></td>`;
          }
          if (row.rate_other !== undefined) {
            tableHtml += `<td><span class="highlight-val">${row.rate_other}</span></td>`;
          }
        }
        tableHtml += `</tr>`;
      });
      tableHtml += `</tbody></table>`;
    }

    return `
      <div class="policy-tab-content" data-content="inpatient">
        <h4 class="policy-subtitle">${data.title}</h4>
        <p><strong>起付线：</strong>${data.deductible}</p>
        <p><strong>封顶线：</strong>${data.cap}</p>
        ${tableHtml}
        ${data.note ? `<div class="policy-note">💡 ${data.note}</div>` : ''}
      </div>
    `;
  }

  // ===== 防复制增强 =====
  document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
  });

  document.addEventListener('dragstart', (e) => {
    e.preventDefault();
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'c') {
      e.preventDefault();
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
      e.preventDefault();
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
      e.preventDefault();
    }
    if (e.key === 'F12') {
      e.preventDefault();
    }
  });

  document.querySelectorAll('img').forEach(img => {
    img.setAttribute('draggable', 'false');
    img.style.pointerEvents = 'none';
  });

  // ===== 视频占位点击 =====
  document.querySelectorAll('.video-placeholder').forEach(el => {
    el.addEventListener('click', () => {
      const videoId = el.dataset.video;
      const video = VIDEO_DATA.find(v => v.id === parseInt(videoId));
      if (video && video.url) {
        window.open(video.url, '_blank', 'noopener,noreferrer');
      }
    });
  });

  // ===== 自动定位地区 =====
  async function autoDetectRegion() {
    try {
      const resp = await fetch('https://ipapi.co/json/', { signal: AbortSignal.timeout(3000) });
      const data = await resp.json();
      const province = data.region || '';
      
      const provinceMap = {
        '北京': 'beijing',
        '吉林': 'jilin',
        '河南': 'henan',
        '湖北': 'hubei',
        '浙江': 'zhejiang',
        '广东': 'guangdong',
        '四川': 'sichuan',
        '江苏': 'jiangsu'
      };
      
      for (const [key, value] of Object.entries(provinceMap)) {
        if (province.includes(key)) {
          provinceSelectHero.value = value;
          updateCitySelect(value, citySelectHero, true);
          provinceSelect.value = value;
          updateCitySelect(value, citySelect, false);
          if (value === 'beijing') {
            citySelect.value = 'beijing';
            renderPolicy();
          }
          break;
        }
      }
    } catch (e) {
      // 定位失败，忽略
    }
  }

  autoDetectRegion();

  // ===== 平滑滚动到锚点 =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const headerH = Math.max(header.offsetHeight + 32, 80);
        const top = target.getBoundingClientRect().top + window.scrollY - headerH;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

})();
