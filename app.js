'use strict';

// данные о товарах
const products = [
  {
    id: 1,
    name: 'Диван «Уют»',
    category: 'диваны',
    price: 42900,
    rating: 4.5,
    desc: 'Просторный трёхместный диван с мягкими подлокотниками и съёмными чехлами. Каркас из массива бука, наполнитель — высокоэластичная пена.',
    img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80'
  },
  {
    id: 2,
    name: 'Диван-кровать «Комфорт»',
    category: 'диваны',
    price: 38500,
    rating: 4,
    desc: 'Компактный диван-кровать с механизмом еврокнижка. Идеален для небольших квартир. Тканевая обивка, практичная ниша для хранения.',
    img: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&q=80'
  },
  {
    id: 3,
    name: 'Кровать «Классик»',
    category: 'кровати',
    price: 31800,
    rating: 5,
    desc: 'Двуспальная кровать 160×200 см с мягким изголовьем. Основание из берёзовых ламелей, высота ножек 25 см. Цвет — орех натуральный.',
    img: 'https://images.unsplash.com/photo-1588046130717-0eb0c9a3ba15?w=600&q=80'
  },
  {
    id: 4,
    name: 'Кровать «Скандинавия»',
    category: 'кровати',
    price: 27400,
    rating: 4,
    desc: 'Кровать в минималистичном скандинавском стиле из массива сосны. Встроенные ящики для хранения постельных принадлежностей.',
    img: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&q=80'
  },
  {
    id: 5,
    name: 'Стол «Лофт»',
    category: 'столы',
    price: 18700,
    rating: 4.5,
    desc: 'Обеденный стол в стиле лофт. Столешница из натурального шпона дуба, ножки — чёрный металл. Размер 120×80 см, высота 75 см.',
    img: 'https://images.unsplash.com/photo-1604578762246-41134e37f9cc?w=600&q=80'
  },
  {
    id: 6,
    name: 'Стол «Рабочий»',
    category: 'столы',
    price: 12900,
    rating: 3.5,
    desc: 'Эргономичный рабочий стол с кабель-менеджментом и подставкой для монитора. ЛДСП 22 мм, стальные опоры, регулировка высоты.',
    img: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&q=80'
  },
  {
    id: 7,
    name: 'Стул «Велюр»',
    category: 'стулья',
    price: 7800,
    rating: 4,
    desc: 'Мягкий обеденный стул с бархатной обивкой. Широкое сиденье, металлические ножки с антискользящими накладками. Допустимая нагрузка: 120 кг.',
    img: 'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=600&q=80'
  },
  {
    id: 8,
    name: 'Стул офисный «Профи»',
    category: 'стулья',
    price: 14200,
    rating: 5,
    desc: 'Эргономичное кресло с поясничной поддержкой, регулировкой высоты и подлокотниками. Дышащая сетка на спинке. Гарантия 2 года.',
    img: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600&q=80'
  },
  {
    id: 9,
    name: 'Шкаф «Элегант»',
    category: 'шкафы',
    price: 54600,
    rating: 4.5,
    desc: 'Трёхстворчатый шкаф-купе с зеркальными дверями и внутренней подсветкой. Размер: 180×60×220 см. Система плавного закрытия.',
    img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&q=80'
  },
  {
    id: 10,
    name: 'Шкаф «Прованс»',
    category: 'шкафы',
    price: 36200,
    rating: 4,
    desc: 'Двустворчатый шкаф в стиле прованс с декоративными молдингами. Отделение для одежды + полочный блок. Цвет — белый антик.',
    img: 'https://rossta.ru/upload/iblock/503/5031b3517f3489a6803d7cf460b7bc57.jpg'
  },
  {
    id: 11,
    name: 'Диван «Модерн»',
    category: 'диваны',
    price: 67000,
    rating: 5,
    desc: 'Угловой диван в современном стиле с хромированными ножками и модульной конструкцией. Экокожа, коричневый или серый цвет.',
    img: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=600&q=80'
  },
  {
    id: 12,
    name: 'Стол журнальный «Минимал»',
    category: 'столы',
    price: 9500,
    rating: 3,
    desc: 'Лаконичный журнальный столик из стекла и хромированного металла. Диаметр 80 см, высота 42 см. Закалённое стекло 8 мм.',
    img: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=600&q=80'
  }
];

// ключи для localStorage
const CART_KEY = 'furniture-cart';
const THEME_KEY = 'furniture-theme';

// корзина: загружаем из localStorage или пустой массив
let cartItems = [];
try {
  const saved = localStorage.getItem(CART_KEY);
  if (saved) cartItems = JSON.parse(saved);
} catch (e) {
  console.warn('localStorage недоступен');
}

// сохранение корзины
function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
  } catch (e) {}
}

// считаем общее количество товаров в корзине
function getCartCount() {
  return cartItems.reduce(function(sum, item) {
    return sum + item.quantity;
  }, 0);
}

// считаем итоговую сумму
function getCartTotal() {
  return cartItems.reduce(function(sum, item) {
    return sum + item.price * item.quantity;
  }, 0);
}

// добавить товар в корзину
function addToCart(product) {
  var existing = null;
  for (var i = 0; i < cartItems.length; i++) {
    if (cartItems[i].id === product.id) {
      existing = cartItems[i];
      break;
    }
  }
  if (existing) {
    existing.quantity++;
  } else {
    cartItems.push({
      id: product.id,
      name: product.name,
      price: product.price,
      img: product.img,
      quantity: 1
    });
  }
  saveCart();
}

// удалить товар из корзины
function removeFromCart(id) {
  cartItems = cartItems.filter(function(item) {
    return item.id !== id;
  });
  saveCart();
}

// изменить количество
function setQuantity(id, qty) {
  if (qty < 1) {
    removeFromCart(id);
    return;
  }
  for (var i = 0; i < cartItems.length; i++) {
    if (cartItems[i].id === id) {
      cartItems[i].quantity = qty;
      break;
    }
  }
  saveCart();
}

// очистить корзину
function clearCart() {
  cartItems = [];
  saveCart();
}

// форматирование цены
function formatPrice(price) {
  return price.toLocaleString('ru-RU') + ' ₽';
}

// рисуем звёзды рейтинга
function renderStars(rating) {
  var html = '';
  for (var i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      html += '<span class="star filled">★</span>';
    } else if (rating > i - 1 && rating < i) {
      html += '<span class="star filled" style="opacity:0.5">★</span>';
    } else {
      html += '<span class="star">★</span>';
    }
  }
  return html;
}

// тема: применить и запомнить
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (e) {}
}

// загрузить тему при старте
function loadTheme() {
  var saved = 'light';
  try {
    saved = localStorage.getItem(THEME_KEY) || 'light';
  } catch (e) {}
  applyTheme(saved);
}

// открыть модалку
function openModal(id) {
  var modal = document.getElementById(id);
  if (!modal) return;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

// закрыть модалку
function closeModal(id) {
  var modal = document.getElementById(id);
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = '';
}

// текущие фильтры
var currentCategory = 'all';
var currentSearch = '';
var currentSort = 'default';
var currentProductId = null;

// получить отфильтрованный список товаров
function getFiltered() {
  var list = products.slice();

  if (currentCategory !== 'all') {
    list = list.filter(function(p) {
      return p.category === currentCategory;
    });
  }

  if (currentSearch.trim() !== '') {
    var q = currentSearch.trim().toLowerCase();
    list = list.filter(function(p) {
      return p.name.toLowerCase().indexOf(q) !== -1;
    });
  }

  if (currentSort === 'price-asc') {
    list.sort(function(a, b) { return a.price - b.price; });
  } else if (currentSort === 'price-desc') {
    list.sort(function(a, b) { return b.price - a.price; });
  }

  return list;
}

// отрисовать каталог
function renderCatalog() {
  var grid = document.getElementById('productGrid');
  var emptyMsg = document.getElementById('emptyMsg');
  var countEl = document.getElementById('catalogCount');

  var list = getFiltered();
  grid.innerHTML = '';

  if (list.length === 0) {
    emptyMsg.hidden = false;
    countEl.textContent = '';
    return;
  }

  emptyMsg.hidden = true;
  countEl.textContent = '(' + list.length + ' товаров)';

  for (var i = 0; i < list.length; i++) {
    var p = list[i];
    var card = document.createElement('article');
    card.className = 'product-card';
    card.style.animationDelay = (i * 0.05) + 's';
    card.innerHTML =
      '<div class="card-img-wrap">' +
        '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy" />' +
        '<span class="card-category">' + p.category + '</span>' +
      '</div>' +
      '<div class="card-body">' +
        '<h3 class="card-name">' + p.name + '</h3>' +
        '<div class="stars">' + renderStars(p.rating) + '</div>' +
        '<p class="card-price">' + formatPrice(p.price) + '</p>' +
        '<div class="card-buttons">' +
          '<button class="btn-main btn-sm" data-action="add" data-id="' + p.id + '">В корзину</button>' +
          '<button class="btn-more" data-action="details" data-id="' + p.id + '">Подробнее</button>' +
        '</div>' +
      '</div>';
    grid.appendChild(card);
  }
}

// обновить счётчик на иконке корзины
function updateCartCount() {
  var el = document.getElementById('cartCount');
  el.textContent = getCartCount();
}

// отрисовать содержимое корзины
function renderCart() {
  var listEl = document.getElementById('cartList');
  var emptyEl = document.getElementById('cartEmpty');
  var footerEl = document.getElementById('cartFooter');
  var totalEl = document.getElementById('cartTotal');

  listEl.innerHTML = '';

  if (cartItems.length === 0) {
    emptyEl.hidden = false;
    footerEl.style.display = 'none';
    return;
  }

  emptyEl.hidden = true;
  footerEl.style.display = 'flex';

  for (var i = 0; i < cartItems.length; i++) {
    var item = cartItems[i];
    var div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML =
      '<img class="cart-item-img" src="' + item.img + '" alt="' + item.name + '" />' +
      '<div class="cart-item-info">' +
        '<span class="cart-item-name">' + item.name + '</span>' +
        '<span class="cart-item-price">' + formatPrice(item.price) + ' × ' + item.quantity + ' = ' + formatPrice(item.price * item.quantity) + '</span>' +
      '</div>' +
      '<div class="cart-item-controls">' +
        '<div class="qty-row">' +
          '<button class="qty-btn" data-action="dec" data-id="' + item.id + '">−</button>' +
          '<span class="qty-val">' + item.quantity + '</span>' +
          '<button class="qty-btn" data-action="inc" data-id="' + item.id + '">+</button>' +
        '</div>' +
        '<button class="btn-remove" data-action="remove" data-id="' + item.id + '">Удалить</button>' +
      '</div>';
    listEl.appendChild(div);
  }

  totalEl.textContent = formatPrice(getCartTotal());
}

// открыть модалку с деталями товара
function openProductModal(id) {
  var product = null;
  for (var i = 0; i < products.length; i++) {
    if (products[i].id === id) {
      product = products[i];
      break;
    }
  }
  if (!product) return;

  currentProductId = id;
  document.getElementById('pmImg').src = product.img;
  document.getElementById('pmImg').alt = product.name;
  document.getElementById('pmCat').textContent = product.category;
  document.getElementById('pmTitle').textContent = product.name;
  document.getElementById('pmStars').innerHTML = renderStars(product.rating);
  document.getElementById('pmDesc').textContent = product.desc;
  document.getElementById('pmPrice').textContent = formatPrice(product.price);

  openModal('productModal');
}

// валидация формы обратной связи
function validateForm() {
  var name = document.getElementById('fbName').value.trim();
  var email = document.getElementById('fbEmail').value.trim();
  var msg = document.getElementById('fbMsg').value.trim();
  var ok = true;

  document.getElementById('fbNameErr').textContent = '';
  document.getElementById('fbEmailErr').textContent = '';
  document.getElementById('fbMsgErr').textContent = '';

  if (name === '') {
    document.getElementById('fbNameErr').textContent = 'Введите ваше имя.';
    ok = false;
  }
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    document.getElementById('fbEmailErr').textContent = 'Введите корректный email.';
    ok = false;
  }
  if (msg.length < 10) {
    document.getElementById('fbMsgErr').textContent = 'Сообщение слишком короткое (минимум 10 символов).';
    ok = false;
  }

  return ok;
}

// навешиваем все обработчики после загрузки страницы
document.addEventListener('DOMContentLoaded', function() {
  loadTheme();
  renderCatalog();
  updateCartCount();

  // переключение категорий
  document.getElementById('categoryNav').addEventListener('click', function(e) {
    var btn = e.target.closest('.cat-btn');
    if (!btn) return;
    document.querySelectorAll('.cat-btn').forEach(function(b) {
      b.classList.remove('active');
    });
    btn.classList.add('active');
    currentCategory = btn.dataset.cat;
    renderCatalog();
  });

  // поиск
  document.getElementById('searchInput').addEventListener('input', function(e) {
    currentSearch = e.target.value;
    renderCatalog();
  });

  // сортировка
  document.getElementById('sortSelect').addEventListener('change', function(e) {
    currentSort = e.target.value;
    renderCatalog();
  });

  // кнопки в каталоге
  document.getElementById('productGrid').addEventListener('click', function(e) {
    var btn = e.target.closest('[data-action]');
    if (!btn) return;
    var id = parseInt(btn.dataset.id);
    if (btn.dataset.action === 'add') {
      var product = null;
      for (var i = 0; i < products.length; i++) {
        if (products[i].id === id) { product = products[i]; break; }
      }
      if (product) {
        addToCart(product);
        updateCartCount();
        // небольшая анимация кнопки
        var original = btn.textContent;
        btn.textContent = '✓ Добавлено';
        btn.style.background = '#27ae60';
        setTimeout(function() {
          btn.textContent = original;
          btn.style.background = '';
        }, 1500);
      }
    }
    if (btn.dataset.action === 'details') {
      openProductModal(id);
    }
  });

  // кнопка «В корзину» в модалке товара
  document.getElementById('pmAddBtn').addEventListener('click', function() {
    if (!currentProductId) return;
    var product = null;
    for (var i = 0; i < products.length; i++) {
      if (products[i].id === currentProductId) { product = products[i]; break; }
    }
    if (product) {
      addToCart(product);
      updateCartCount();
      var btn = document.getElementById('pmAddBtn');
      btn.textContent = '✓ Добавлено';
      setTimeout(function() { btn.textContent = 'В корзину'; }, 1500);
    }
  });

  // закрыть модалку товара
  document.getElementById('closeProductModal').addEventListener('click', function() {
    closeModal('productModal');
  });

  // открыть корзину
  document.getElementById('cartBtn').addEventListener('click', function() {
    renderCart();
    openModal('cartModal');
  });

  // кнопки внутри корзины
  document.getElementById('cartList').addEventListener('click', function(e) {
    var btn = e.target.closest('[data-action]');
    if (!btn) return;
    var id = parseInt(btn.dataset.id);
    if (btn.dataset.action === 'inc') {
      for (var i = 0; i < cartItems.length; i++) {
        if (cartItems[i].id === id) {
          setQuantity(id, cartItems[i].quantity + 1);
          break;
        }
      }
    }
    if (btn.dataset.action === 'dec') {
      for (var i = 0; i < cartItems.length; i++) {
        if (cartItems[i].id === id) {
          setQuantity(id, cartItems[i].quantity - 1);
          break;
        }
      }
    }
    if (btn.dataset.action === 'remove') {
      removeFromCart(id);
    }
    updateCartCount();
    renderCart();
  });

  // закрыть корзину
  document.getElementById('closeCartModal').addEventListener('click', function() {
    closeModal('cartModal');
  });

  // оформить заказ
  document.getElementById('checkoutBtn').addEventListener('click', function() {
    clearCart();
    updateCartCount();
    closeModal('cartModal');
    openModal('orderModal');
  });

  // закрыть подтверждение заказа
  document.getElementById('closeOrderModal').addEventListener('click', function() {
    closeModal('orderModal');
  });

  // переключение темы
  document.getElementById('themeBtn').addEventListener('click', function() {
    var current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  // форма обратной связи
  document.getElementById('feedbackBtn').addEventListener('click', function() {
    openModal('feedbackModal');
  });

  document.getElementById('closeFeedbackModal').addEventListener('click', function() {
    closeModal('feedbackModal');
  });

  document.getElementById('fbSendBtn').addEventListener('click', function() {
    document.getElementById('fbSuccess').hidden = true;
    if (validateForm()) {
      document.getElementById('fbSuccess').hidden = false;
      document.getElementById('fbName').value = '';
      document.getElementById('fbEmail').value = '';
      document.getElementById('fbMsg').value = '';
      setTimeout(function() {
        document.getElementById('fbSuccess').hidden = true;
      }, 5000);
    }
  });

  // закрытие модалок по клику на фон
  document.querySelectorAll('.modal-overlay').forEach(function(overlay) {
    overlay.addEventListener('click', function(e) {
      if (e.target === overlay) {
        overlay.hidden = true;
        document.body.style.overflow = '';
      }
    });
  });

  // закрытие по Escape
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay:not([hidden])').forEach(function(m) {
        m.hidden = true;
        document.body.style.overflow = '';
      });
    }
  });
});