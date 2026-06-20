// app.js

// Application state
const state = {
  currentStep: 1,
  totalSteps: 10,
  purpose: null,
  age: null,
  gender: null,
  price: null,
  feature: null,
  type: null,
  category: null,
  brand: null,
  product: null
};

// DOM elements
const elements = {
  stepIndicator: document.getElementById('step-indicator'),
  progressFill: document.getElementById('progress-fill'),
  stepContentRoot: document.getElementById('step-content-root'),
  btnBack: document.getElementById('btn-back'),
  btnNext: document.getElementById('btn-next'),
  navContainer: document.getElementById('nav-container')
};

// Initialize Application
function init() {
  renderStep();
  setupEventListeners();
}

// Event Listeners
function setupEventListeners() {
  elements.btnBack.addEventListener('click', () => {
    if (state.currentStep > 1) {
      state.currentStep--;
      renderStep();
    }
  });

  elements.btnNext.addEventListener('click', () => {
    if (state.currentStep < state.totalSteps && isStepValid()) {
      state.currentStep++;
      renderStep();
    }
  });
}

// Check if user has made a selection for the current step
function isStepValid() {
  switch (state.currentStep) {
    case 1: return state.purpose !== null;
    case 2: return state.age !== null;
    case 3: return state.gender !== null;
    case 4: return state.price !== null;
    case 5: return state.feature !== null;
    case 6: return state.type !== null;
    case 7: return state.category !== null;
    case 8: return state.brand !== null;
    case 9: return state.product !== null;
    case 10: return true;
    default: return false;
  }
}

// Update wizard progress bar and text
function updateProgress() {
  elements.stepIndicator.textContent = `Step ${state.currentStep} of ${state.totalSteps}`;
  const percentage = (state.currentStep / state.totalSteps) * 100;
  elements.progressFill.style.width = `${percentage}%`;

  // Disable back button on first step
  elements.btnBack.disabled = state.currentStep === 1;

  // Manage Next button visibility/state
  if (state.currentStep === state.totalSteps) {
    elements.btnNext.style.display = 'none';
  } else {
    elements.btnNext.style.display = 'inline-flex';
    elements.btnNext.disabled = !isStepValid();
  }
}

// Handle card selection
function handleSelect(key, value) {
  state[key] = value;
  
  // If we change an earlier selection, reset subsequent dependent selections
  if (key === 'type') {
    state.category = null;
    state.brand = null;
    state.product = null;
  } else if (key === 'category') {
    state.brand = null;
    state.product = null;
  } else if (key === 'brand') {
    state.product = null;
  }

  // Update UI and enable next button
  renderStep();
}

// Render the active step UI
function renderStep() {
  updateProgress();
  elements.stepContentRoot.innerHTML = '';

  switch (state.currentStep) {
    case 1:
      renderCardSelector({
        title: '선물하는 목적이 무엇인가요?',
        subtitle: '어떤 상황에 전하는 선물인지 선택해 주세요.',
        key: 'purpose',
        data: PURPOSES,
        isWide: true
      });
      break;
    case 2:
      renderCardSelector({
        title: '받는 사람의 연령대는 어떻게 되나요?',
        subtitle: '나이에 알맞은 선물을 골라드릴게요.',
        key: 'age',
        data: AGES,
        isWide: false
      });
      break;
    case 3:
      renderCardSelector({
        title: '받는 사람의 성별은 어떻게 되나요?',
        subtitle: '선호하는 성별 스타일을 정해 주세요.',
        key: 'gender',
        data: GENDERS,
        isWide: false
      });
      break;
    case 4:
      renderCardSelector({
        title: '생각해 둔 가격대가 있으신가요?',
        subtitle: '설정하신 예산 범위 내외의 알맞은 상품을 추천해 드립니다.',
        key: 'price',
        data: PRICES,
        isWide: true
      });
      break;
    case 5:
      renderCardSelector({
        title: '선물에서 가장 중요하게 생각하는 특징은 무엇인가요?',
        subtitle: '받는 분에게 전하고픈 느낌을 골라주세요.',
        key: 'feature',
        data: FEATURES,
        isWide: true
      });
      break;
    case 6:
      renderTypeSelection();
      break;
    case 7:
      renderCategorySelection();
      break;
    case 8:
      renderBrandSelection();
      break;
    case 9:
      renderProductSelection();
      break;
    case 10:
      renderFinalProductLink();
      break;
  }
}

// Render utility for simple card options (Steps 1 to 5)
function renderCardSelector({ title, subtitle, key, data, isWide }) {
  const container = document.createElement('div');
  
  const titleEl = document.createElement('h2');
  titleEl.className = 'step-title';
  titleEl.textContent = title;
  
  const subEl = document.createElement('p');
  subEl.className = 'step-subtitle';
  subEl.textContent = subtitle;
  
  const grid = document.createElement('div');
  grid.className = `options-grid ${isWide ? 'wide' : ''}`;
  
  data.forEach(item => {
    const card = document.createElement('div');
    card.className = `option-card ${state[key] === item.id ? 'selected' : ''}`;
    card.addEventListener('click', () => handleSelect(key, item.id));
    
    if (item.icon) {
      const icon = document.createElement('div');
      icon.className = 'card-icon';
      icon.textContent = item.icon;
      card.appendChild(icon);
    }
    
    const info = document.createElement('div');
    info.className = 'card-info';
    
    const label = document.createElement('div');
    label.className = 'card-label';
    label.textContent = item.label;
    info.appendChild(label);
    
    if (item.desc) {
      const desc = document.createElement('div');
      desc.className = 'card-desc';
      desc.textContent = item.desc;
      info.appendChild(desc);
    }
    
    card.appendChild(info);
    grid.appendChild(card);
  });
  
  container.appendChild(titleEl);
  container.appendChild(subEl);
  container.appendChild(grid);
  
  elements.stepContentRoot.appendChild(container);
}

// Step 6: Present Types (종류 제시하기 - 음식/장식/화장품/...)
function renderTypeSelection() {
  // Extract all unique types from database
  const types = [...new Set(PRODUCTS.map(p => p.type))];
  
  // Format them for card selector
  const typeIcons = {
    '음식': '🍔',
    '장식/리빙': '🏡',
    '화장품/뷰티': '💄',
    'IT/가전': '💻',
    '패션/잡화': '👜'
  };
  
  const data = types.map(t => ({
    id: t,
    label: t,
    icon: typeIcons[t] || '🎁',
    desc: `${t}에 관련된 선물 목록보기`
  }));
  
  renderCardSelector({
    title: '선물의 종류를 골라주세요.',
    subtitle: '원하시는 대분류 카테고리를 골라주시면 상세 맞춤 선물을 추천합니다.',
    key: 'type',
    data: data,
    isWide: false
  });
}

// Step 7: Present Categories under chosen Type (구체적 카테고리 제시하기)
function renderCategorySelection() {
  // Extract unique categories belonging to the selected type
  const categories = [...new Set(
    PRODUCTS.filter(p => p.type === state.type).map(p => p.category)
  )];
  
  const categoryIcons = {
    '케이크': '🎂',
    '커피/차': '🍵',
    '초콜릿/디저트': '🍫',
    '무드등/조명': '💡',
    '향초/디퓨저': '🕯️',
    '인테리어소품': '🖼️',
    '립스틱/립밤': '💋',
    '핸드크림': '🧴',
    '향수': '✨',
    '소형가전': '🌬️',
    'PC/모바일 주변기기': '🖱️',
    '카메라/음향': '📷',
    '머플러/모자': '🧣',
    '지갑/카드지갑': '👛',
    '에코백/키링': '🎒'
  };
  
  const data = categories.map(c => ({
    id: c,
    label: c,
    icon: categoryIcons[c] || '🏷️',
    desc: `${state.type} > ${c} 분야의 상품 추천`
  }));
  
  renderCardSelector({
    title: '상세 분야(중분류)를 선택해 주세요.',
    subtitle: `선택하신 '${state.type}' 내에서 더 구체적인 카테고리를 정해 주세요.`,
    key: 'category',
    data: data,
    isWide: false
  });
}

// Step 8: Present Brands under chosen Category (브랜드 추천하기)
function renderBrandSelection() {
  // Extract unique brands belonging to the selected category & type
  const brands = [...new Set(
    PRODUCTS.filter(p => p.type === state.type && p.category === state.category).map(p => p.brand)
  )];
  
  const data = brands.map(b => ({
    id: b,
    label: b,
    icon: '✨',
    desc: `${state.category} 대표 브랜드`
  }));
  
  renderCardSelector({
    title: '추천 브랜드 중 선호하는 브랜드를 골라주세요.',
    subtitle: `대중적으로 인기 있고 리뷰가 검증된 브랜드 추천 리스트입니다.`,
    key: 'brand',
    data: data,
    isWide: false
  });
}

// Step 9: Present Specific Products under chosen Brand, scoring them with initial preferences (구체적 상품 제시하기)
function renderProductSelection() {
  // Find selected price range settings
  const priceObj = PRICES.find(p => p.id === state.price);
  const minPrice = priceObj ? priceObj.min : 0;
  const maxPrice = priceObj ? priceObj.max : 9999999;

  // 1. Filter products by Type, Category, Brand, and Budget (Hard filter)
  let filteredProducts = PRODUCTS.filter(p => 
    p.type === state.type && 
    p.category === state.category && 
    p.brand === state.brand &&
    p.price <= maxPrice
  );
  
  // 2. Fallback: If not enough products (less than 3) in this brand, load other brands in same category (within budget)
  if (filteredProducts.length < 3) {
    const categoryAlts = PRODUCTS.filter(p => 
      p.type === state.type && 
      p.category === state.category && 
      p.brand !== state.brand &&
      p.price <= maxPrice
    );
    filteredProducts = [...filteredProducts, ...categoryAlts];
  }

  // 3. Second Fallback: If still less than 3, load other categories in same type (within budget)
  if (filteredProducts.length < 3) {
    const typeAlts = PRODUCTS.filter(p => 
      p.type === state.type && 
      p.category !== state.category && 
      p.price <= maxPrice
    );
    filteredProducts = [...filteredProducts, ...typeAlts];
  }

  // Deduplicate products just in case
  filteredProducts = filteredProducts.filter((v, i, a) => a.findIndex(t => t.id === v.id) === i);

  // Scoring algorithm based on Step 1 to Step 5
  filteredProducts = filteredProducts.map(p => {
    let score = 0;
    
    // Price match (high priority: 2 points)
    if (p.price >= minPrice && p.price <= maxPrice) {
      score += 2;
    }
    
    // Purpose match (1 point)
    if (p.purposes.includes(state.purpose)) {
      score += 1;
    }
    
    // Age match (1 point)
    if (p.ages.includes(state.age)) {
      score += 1;
    }
    
    // Gender match (1 point)
    if (p.genders.includes(state.gender) || p.genders.includes('unisex') || state.gender === 'unisex') {
      score += 1;
    }
    
    // Feature match (1 point)
    if (p.features.includes(state.feature)) {
      score += 1;
    }
    
    return { ...p, score };
  });
  
  // Sort by score (descending)
  filteredProducts.sort((a, b) => b.score - a.score);

  // Strict limitation: Keep only Top 3 products
  const topThreeProducts = filteredProducts.slice(0, 3);

  const container = document.createElement('div');
  
  const titleEl = document.createElement('h2');
  titleEl.className = 'step-title';
  titleEl.textContent = '🎁 AI 맞춤 추천 상품 Top 3';
  
  const subEl = document.createElement('p');
  subEl.className = 'step-subtitle';
  subEl.textContent = '입력하신 조건과 예산에 최적화된 상위 3가지 추천 선물입니다. 마음에 드는 상품을 선택해 주세요.';
  
  container.appendChild(titleEl);
  container.appendChild(subEl);
  
  if (topThreeProducts.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-recommendations';
    
    const emptyIcon = document.createElement('div');
    emptyIcon.className = 'empty-icon';
    emptyIcon.textContent = '🔍';
    
    const emptyText = document.createElement('div');
    emptyText.innerHTML = `선택하신 조건(예산 ${priceObj ? priceObj.label : ''} 이하)의 매칭되는 상품을 찾을 수 없습니다.<br>이전 단계로 가셔서 가격대나 카테고리를 다시 선택해 주세요.`;
    
    empty.appendChild(emptyIcon);
    empty.appendChild(emptyText);
    container.appendChild(empty);
  } else {
    const grid = document.createElement('div');
    grid.className = 'options-grid wide';
    
    topThreeProducts.forEach((prod, index) => {
      const card = document.createElement('div');
      card.className = `option-card ${state.product && state.product.id === prod.id ? 'selected' : ''}`;
      card.addEventListener('click', () => handleSelect('product', prod));
      
      const icon = document.createElement('div');
      icon.className = 'card-icon';
      
      // Add ranking medal icon
      const medals = ['🥇', '🥈', '🥉'];
      icon.textContent = medals[index] || '🎁';
      card.appendChild(icon);
      
      const info = document.createElement('div');
      info.className = 'card-info';
      
      const headerEl = document.createElement('div');
      headerEl.style.display = 'flex';
      headerEl.style.justifyContent = 'space-between';
      headerEl.style.alignItems = 'center';
      
      const label = document.createElement('div');
      label.className = 'card-label';
      label.textContent = `[${prod.brand}] ${prod.name}`;
      
      // Highlight high match score
      if (prod.score >= 4) {
        const badge = document.createElement('span');
        badge.className = 'product-tag';
        badge.style.marginLeft = '8px';
        badge.style.background = 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))';
        badge.style.color = '#ffffff';
        badge.style.border = 'none';
        badge.textContent = '추천 🌟';
        label.appendChild(badge);
      }
      
      const priceVal = document.createElement('span');
      priceVal.style.fontWeight = '700';
      priceVal.style.color = 'var(--accent-primary)';
      priceVal.textContent = `${prod.price.toLocaleString()}원`;
      
      headerEl.appendChild(label);
      headerEl.appendChild(priceVal);
      info.appendChild(headerEl);
      
      const desc = document.createElement('div');
      desc.className = 'card-desc';
      desc.style.marginTop = '6px';
      desc.textContent = prod.desc;
      info.appendChild(desc);
      
      card.appendChild(info);
      grid.appendChild(card);
    });
    
    container.appendChild(grid);
  }
  
  elements.stepContentRoot.appendChild(container);
}

// Step 10: Present Final Product and Buy Link (링크 제시하기)
function renderFinalProductLink() {
  const prod = state.product;
  if (!prod) return;
  
  // Format labels from ID
  const purposeLabel = PURPOSES.find(p => p.id === state.purpose)?.label || '';
  const ageLabel = AGES.find(a => a.id === state.age)?.label || '';
  const genderLabel = GENDERS.find(g => g.id === state.gender)?.label || '';
  const featureLabel = FEATURES.find(f => f.id === state.feature)?.label || '';
  const priceRangeLabel = PRICES.find(p => p.id === state.price)?.label || '';

  const container = document.createElement('div');
  container.className = 'result-card-container';
  
  const titleEl = document.createElement('h2');
  titleEl.className = 'step-title';
  titleEl.style.textAlign = 'center';
  titleEl.innerHTML = '🎉 맞춤 선물이 확정되었습니다!';
  
  const summaryEl = document.createElement('div');
  summaryEl.className = 'selection-summary';
  summaryEl.innerHTML = `
    받는 분: <strong>${ageLabel} ${genderLabel}</strong> | 가격대: <strong>${priceRangeLabel}</strong><br>
    선물 조건: <strong>${purposeLabel}</strong>을 위한 <strong>${featureLabel}</strong> 중심의 선물<br>
    선택 카테고리: <strong>${state.type} > ${state.category} (${state.brand})</strong>
  `;
  
  const productCard = document.createElement('div');
  productCard.className = 'product-card';
  
  const headerDiv = document.createElement('div');
  headerDiv.className = 'product-header';
  
  const brandNameContainer = document.createElement('div');
  
  const brand = document.createElement('div');
  brand.className = 'product-brand';
  brand.textContent = prod.brand;
  
  const name = document.createElement('div');
  name.className = 'product-name';
  name.textContent = prod.name;
  
  brandNameContainer.appendChild(brand);
  brandNameContainer.appendChild(name);
  
  const price = document.createElement('div');
  price.className = 'product-price';
  price.textContent = `${prod.price.toLocaleString()}원`;
  
  headerDiv.appendChild(brandNameContainer);
  headerDiv.appendChild(price);
  productCard.appendChild(headerDiv);
  
  const desc = document.createElement('div');
  desc.className = 'product-desc';
  desc.textContent = prod.desc;
  productCard.appendChild(desc);
  
  // Tag badges
  const tagsContainer = document.createElement('div');
  tagsContainer.className = 'tag-container';
  
  const featureTag = document.createElement('span');
  featureTag.className = 'product-tag';
  featureTag.textContent = `#${featureLabel}`;
  tagsContainer.appendChild(featureTag);
  
  const typeTag = document.createElement('span');
  typeTag.className = 'product-tag';
  typeTag.textContent = `#${state.category}`;
  tagsContainer.appendChild(typeTag);
  
  productCard.appendChild(tagsContainer);
  
  // Links Section
  const linksDiv = document.createElement('div');
  linksDiv.className = 'product-links';
  
  const buyBtn = document.createElement('a');
  buyBtn.className = 'btn-buy';
  buyBtn.href = prod.url;
  buyBtn.target = '_blank';
  buyBtn.rel = 'noopener noreferrer';
  buyBtn.innerHTML = `
    네이버 쇼핑에서 최저가 검색하기
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
  `;
  linksDiv.appendChild(buyBtn);
  productCard.appendChild(linksDiv);
  
  // Restart Button
  const restartBtn = document.createElement('button');
  restartBtn.className = 'btn btn-primary';
  restartBtn.style.marginTop = '20px';
  restartBtn.style.width = '100%';
  restartBtn.style.justifyContent = 'center';
  restartBtn.textContent = '다시 추천받기 🔄';
  restartBtn.addEventListener('click', resetWizard);
  
  container.appendChild(titleEl);
  container.appendChild(summaryEl);
  container.appendChild(productCard);
  container.appendChild(restartBtn);
  
  elements.stepContentRoot.appendChild(container);
}

// Reset state and return to Step 1
function resetWizard() {
  state.currentStep = 1;
  state.purpose = null;
  state.age = null;
  state.gender = null;
  state.price = null;
  state.feature = null;
  state.type = null;
  state.category = null;
  state.brand = null;
  state.product = null;
  renderStep();
}

// Run app init on DOM loaded
document.addEventListener('DOMContentLoaded', init);
