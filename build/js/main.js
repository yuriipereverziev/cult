(function () {
  'use strict';

  var scrollSmooth = (function () {
    var linkNav = document.querySelectorAll('[href^="#"]'),
      V = 0.1;
    for (var i = 0; i < linkNav.length; i++) {
      linkNav[i].addEventListener('click', function (e) {
        e.preventDefault();
        var w = window.pageYOffset,
          // текущая позиция прокрутки
          hash = this.getAttribute('href'),
          // получаем хеш якоря
          target = document.querySelector(hash); // находим элемент по хешу

        if (!target) return; // если элемент не найден, ничего не делаем

        var t = target.getBoundingClientRect().top - 20,
          // расстояние до элемента
          start = null;
        requestAnimationFrame(step);
        function step(time) {
          if (start === null) start = time;
          var progress = time - start,
            r = t < 0 ? Math.max(w - progress / V, w + t) : Math.min(w + progress / V, w + t);
          window.scrollTo(0, r);
          if (r !== w + t) {
            requestAnimationFrame(step);
          } else {
            history.replaceState(null, null, hash); // меняем хеш в адресной строке без резкого скролла
          }
        }
      }, false);
    }
  });

  var menu = (function () {
    var showMenuBtn = document.querySelector('.js-show-menu');
    var closeMenuBtn = document.querySelector('.js-close-menu');
    var menu = document.querySelector('.js-menu');
    var overlay = document.querySelector('.overlay');
    var menuLinks = menu.querySelectorAll('a');
    var html = document.querySelector('html');
    function closeMenu() {
      menu.classList.remove('menu-open');
      overlay.classList.remove('active');
      html.style.overflow = 'visible';
      window.removeEventListener('resize', checkScreenWidth);
    }
    function openMenu() {
      menu.classList.add('menu-open');
      overlay.classList.add('active');
      html.style.overflow = 'hidden';
      window.addEventListener('resize', checkScreenWidth);
    }
    closeMenuBtn.addEventListener('click', closeMenu);
    showMenuBtn.addEventListener('click', openMenu);
    for (var i = 0; i < menuLinks.length; i++) {
      menuLinks[i].addEventListener("click", function () {
        closeMenu();
      });
    }
    function checkScreenWidth() {
      if (window.innerWidth >= 1024) {
        closeMenu();
      }
    }
    checkScreenWidth();
    var headerLinks = document.querySelectorAll(".header__link");
    var sections = Array.from(headerLinks).map(function (link) {
      var id = link.getAttribute("href").substring(1);
      return document.getElementById(id);
    });
    function onScroll() {
      var scrollPos = window.scrollY + window.innerHeight / 2;
      sections.forEach(function (section, index) {
        var link = headerLinks[index];
        if (!section) return;
        var top = section.offsetTop;
        var bottom = top + section.offsetHeight;
        if (scrollPos >= top && scrollPos < bottom) {
          link.classList.add("active");
        } else {
          link.classList.remove("active");
        }
      });
    }
    window.addEventListener("scroll", onScroll);
    onScroll();
  });

  function _arrayLikeToArray(r, a) {
    (null == a || a > r.length) && (a = r.length);
    for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
    return n;
  }
  function _arrayWithHoles(r) {
    if (Array.isArray(r)) return r;
  }
  function _arrayWithoutHoles(r) {
    if (Array.isArray(r)) return _arrayLikeToArray(r);
  }
  function _defineProperty(e, r, t) {
    return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
      value: t,
      enumerable: !0,
      configurable: !0,
      writable: !0
    }) : e[r] = t, e;
  }
  function _iterableToArray(r) {
    if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r);
  }
  function _iterableToArrayLimit(r, l) {
    var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (null != t) {
      var e,
        n,
        i,
        u,
        a = [],
        f = !0,
        o = !1;
      try {
        if (i = (t = t.call(r)).next, 0 === l) {
          if (Object(t) !== t) return;
          f = !1;
        } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
      } catch (r) {
        o = !0, n = r;
      } finally {
        try {
          if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return;
        } finally {
          if (o) throw n;
        }
      }
      return a;
    }
  }
  function _nonIterableRest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  function _nonIterableSpread() {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  function ownKeys(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var o = Object.getOwnPropertySymbols(e);
      r && (o = o.filter(function (r) {
        return Object.getOwnPropertyDescriptor(e, r).enumerable;
      })), t.push.apply(t, o);
    }
    return t;
  }
  function _objectSpread2(e) {
    for (var r = 1; r < arguments.length; r++) {
      var t = null != arguments[r] ? arguments[r] : {};
      r % 2 ? ownKeys(Object(t), !0).forEach(function (r) {
        _defineProperty(e, r, t[r]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) {
        Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
      });
    }
    return e;
  }
  function _slicedToArray(r, e) {
    return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
  }
  function _toConsumableArray(r) {
    return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread();
  }
  function _toPrimitive(t, r) {
    if ("object" != typeof t || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
      var i = e.call(t, r || "default");
      if ("object" != typeof i) return i;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
  }
  function _toPropertyKey(t) {
    var i = _toPrimitive(t, "string");
    return "symbol" == typeof i ? i : i + "";
  }
  function _typeof(o) {
    "@babel/helpers - typeof";

    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
      return typeof o;
    } : function (o) {
      return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
    }, _typeof(o);
  }
  function _unsupportedIterableToArray(r, a) {
    if (r) {
      if ("string" == typeof r) return _arrayLikeToArray(r, a);
      var t = {}.toString.call(r).slice(8, -1);
      return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
    }
  }

  var tickets = (function () {
    var locale = document.documentElement.lang;
    var isUALang = locale === 'ua';
    var textJSDictionary = new Map([[' Ticket Purchase Policy, ', ' translate1, '], ['Privacy Policy', 'translate2'], [' Privacy Policy ', ' translate3 '], ['Position', 'translate4'], ['Marketing vertical', 'translate5'], ['Select', 'translate6'], ['Order', 'translate7'], ['You must fill in all required fields and agree to the terms of the public offer, user agreement and privacy policy.', 'translate8'], ['Promo code does not exist', 'translate9']]);
    var cardList = [{
      name: "pre-order",
      dates: {
        start: new Date().toISOString().split("T")[0],
        end: "2026-03-15"
      },
      prices: {
        silver: 180,
        gold: 260,
        vip: 360
      }
    }, {
      name: "order",
      dates: {
        start: "2026-03-16",
        end: "2026-04-19"
      },
      prices: {
        silver: 180,
        gold: 260,
        vip: 360
      }
    }, {
      name: "last",
      dates: {
        start: "2026-04-20",
        end: "2026-05-15"
      },
      prices: {
        silver: 180,
        gold: 260,
        vip: 360
      }
    }];
    function checkDate() {
      var currentDate = new Date().toISOString().split("T")[0];
      // const currentDate = "2025-12-03";

      var currentPhase = "close";

      // Определим, какая сейчас фаза
      cardList.forEach(function (el) {
        var startDate = el.dates.start;
        var endDate = el.dates.end;
        if (currentDate >= startDate && currentDate <= endDate) {
          currentPhase = el.name;
          var activeButton = document.querySelector("button[data-name=".concat(currentPhase, "]"));
          activeButton.disabled = false;
        }
      });

      // Настройка классов и кнопок
      var firstWave = document.querySelector(".tickets__first-wave");
      var secondWave = document.querySelector(".tickets__second-wave");
      var lastWave = document.querySelector(".tickets__last-wave");
      var slashFirst = document.querySelector(".tickets__slash--first");
      var slashSecond = document.querySelector(".tickets__slash--second");
      firstWave === null || firstWave === void 0 ? void 0 : firstWave.classList.remove("active");
      secondWave === null || secondWave === void 0 ? void 0 : secondWave.classList.remove("active");
      lastWave === null || lastWave === void 0 ? void 0 : lastWave.classList.remove("active");
      slashFirst === null || slashFirst === void 0 ? void 0 : slashFirst.classList.remove("active");
      slashSecond === null || slashSecond === void 0 ? void 0 : slashSecond.classList.remove("active");
      if (currentPhase === "pre-order") {
        firstWave === null || firstWave === void 0 ? void 0 : firstWave.classList.add("active");
        slashFirst === null || slashFirst === void 0 ? void 0 : slashFirst.classList.add("active");
      } else if (currentPhase === "order") {
        secondWave === null || secondWave === void 0 ? void 0 : secondWave.classList.add("active");
        slashFirst === null || slashFirst === void 0 ? void 0 : slashFirst.classList.add("active");
      } else if (currentPhase === "last") {
        lastWave === null || lastWave === void 0 ? void 0 : lastWave.classList.add("active");
        slashSecond === null || slashSecond === void 0 ? void 0 : slashSecond.classList.add("active");
      }

      // установка состояния кнопок
      document.querySelectorAll(".tickets__btn").forEach(function (btn) {
        btn.setAttribute("data-name", currentPhase);
        // btn.disabled = (btn.dataset.name === "close");
      });

      // Обновление цен
      // document.querySelectorAll(".price__value").forEach((priceEl) => {
      //     const basePrice = parseFloat(priceEl.dataset.base);
      //
      //     if (!isNaN(basePrice)) {
      //         if (currentPhase === "order") {
      //             priceEl.textContent = (basePrice * 2).toFixed(0);
      //         } else {
      //             priceEl.textContent = basePrice.toFixed(0);
      //         }
      //     }
      // });

      setTicketsPrices(currentPhase);
    }
    checkDate();
    function setTicketsPrices() {
      var phase = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'pre-order';
      var silverPrice = document.querySelector(".tickets__inner--silver .price__value");
      var goldPrice = document.querySelector(".tickets__inner--gold .price__value");
      var vipPrice = document.querySelector(".tickets__inner--vip .price__value");
      var _ref = cardList.find(function (phaseObj) {
          return phaseObj.name === phase;
        }) || {},
        prices = _ref.prices;
      if (!prices) return;
      silverPrice.textContent = prices.silver;
      goldPrice.textContent = prices.gold;
      vipPrice.textContent = prices.vip;
    }

    // Кастомная замена ссылок
    // const interval = setInterval(() => {
    //     const agreementBlocks = document.querySelectorAll(".rte-order-agreement-element");

    //     if (agreementBlocks.length > 0) {
    //         const firstBlock = agreementBlocks[0];
    //         const secondBlock = agreementBlocks[1]
    //         const links = firstBlock.querySelectorAll("a");
    //         const secondBlockLink = secondBlock.querySelector("a");

    //         const text = {
    //             text1: " Ticket Purchase Policy, ",
    //             text2: "Privacy Policy",
    //             text3: " Privacy Policy ",
    //         }

    //         if (links.length >= 2) {
    //             links[0].href = "terms-ticket.html";
    //             links[0].target = "_blank";
    //             links[0].textContent = isUALang ? textJSDictionary.get(text.text1) : text.text1;

    //             links[1].href = "https://affhub.club/warsaw-conf/policy.html";
    //             links[1].target = "_blank";
    //             links[1].textContent = isUALang ? textJSDictionary.get(text.text2) : text.text2;

    //             clearInterval(interval);
    //         }

    //         secondBlockLink.textContent = isUALang ? textJSDictionary.get(text.text3) : text.text3;
    //     }
    // }, 100);

    // multi select
    var style = document.createElement('style');
    style.setAttribute("id", "multiselect_dropdown_styles");
    style.innerHTML = "\n  .multiselect-dropdown{\n    display: inline-block;\n    padding: 2px 5px 0px 5px;\n    border-radius: 4px;\n    border: solid 1px #ced4da;\n    background-color: white;\n    position: relative;\n    background-image: url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3e%3cpath fill='none' stroke='%23ffffff' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M2 5l6 6 6-6'/%3e%3c/svg%3e\");\n    background-repeat: no-repeat;\n    background-position: right .75rem center;\n    background-size: 16px 12px;\n  }\n  .multiselect-dropdown span.optext, .multiselect-dropdown span.placeholder{\n    margin-left:0.5em;\n    padding:1px 0;\n    border-radius: 4px;\n    display:inline-block;\n  }\n  .multiselect-dropdown span.optext{\n    background-color:lightgray;\n    padding:1px 0.75em;\n  }\n  .multiselect-dropdown span.optext .optdel {\n    float: right;\n    margin: 0 -6px 1px 5px;\n    font-size: 0.7em;\n    margin-top: 2px;\n    cursor: pointer;\n    color: #666;\n  }\n  .multiselect-dropdown span.optext .optdel:hover { color: #c66;}\n  .multiselect-dropdown span.placeholder{\n    color:#ced4da;\n  }\n  .multiselect-dropdown-list-wrapper{\n    box-shadow: gray 0 3px 8px;\n    z-index: 100;\n    padding:2px;\n    border-radius: 4px;\n    border: solid 1px #ced4da;\n    display: none;\n    margin: -1px;\n    position: absolute;\n    top:0;\n    left: 0;\n    right: 0;\n    background: white;\n  }\n  .multiselect-dropdown-list-wrapper .multiselect-dropdown-search{\n    margin-bottom:5px;\n  }\n  .multiselect-dropdown-list{\n    padding:2px;\n    height: 15rem;\n    overflow-y:auto;\n    overflow-x: hidden;\n  }\n  .multiselect-dropdown-list::-webkit-scrollbar {\n    width: 6px;\n  }\n  .multiselect-dropdown-list::-webkit-scrollbar-thumb {\n    background-color: #bec4ca;\n    border-radius:3px;\n  }\n\n  .multiselect-dropdown-list div{\n    padding: 5px;\n  }\n  .multiselect-dropdown-list input{\n    height: 1.15em !important;\n    width: 1.15em !important;\n    margin-right: 0.35em !important;\n  }\n  .multiselect-dropdown-list div.checked{\n  }\n  .multiselect-dropdown-list div:hover{\n    background-color: #ced4da;\n  }\n  .multiselect-dropdown span.maxselected {width:100%;}\n  .multiselect-dropdown-all-selector {border-bottom:solid 1px #999;}\n  ";
    document.head.appendChild(style);

    // функцию создания селекта из радио/чекбоксов
    function createSelectFromInputs(formGroup) {
      var inputs = Array.from(formGroup.querySelectorAll('input[type="radio"], input[type="checkbox"]'));
      if (inputs.length === 0) return null;
      var isMultiple = inputs[0].type === 'checkbox';
      var select = document.createElement('select');
      select.name = inputs[0].name + '_select';
      if (isMultiple) select.multiple = true;
      inputs.forEach(function (input) {
        return input.checked = false;
      });
      var label = document.createElement('label');
      label.classList.add('rte-form-label', 'required');
      var text1 = "Position";
      var text2 = "Marketing vertical";
      var text3 = "Select";
      if (isUALang) {
        text1 = textJSDictionary.get(text1);
        text2 = textJSDictionary.get(text2);
        text3 = textJSDictionary.get(text3);
      }
      label.textContent = inputs[0].name.includes("position") ? text1 : inputs[0].name.includes("vertical") ? text2 : text3;
      inputs.forEach(function (input) {
        var labelEl = formGroup.querySelector("label[for=\"".concat(input.id, "\"]"));
        var optionEl = document.createElement('option');
        optionEl.value = input.value;
        optionEl.textContent = labelEl ? labelEl.textContent.trim() : input.value;
        select.appendChild(optionEl);
      });
      inputs.forEach(function (i) {
        return i.style.display = 'none';
      });
      formGroup.querySelectorAll('label').forEach(function (l) {
        return l.style.display = 'none';
      });
      formGroup.appendChild(label);
      formGroup.appendChild(select);
      select.addEventListener('change', function () {
        var selectedValues = Array.from(select.selectedOptions).map(function (o) {
          return o.value;
        });
        inputs.forEach(function (input) {
          input.checked = selectedValues.includes(input.value);
          input.dispatchEvent(new Event('change'));
        });
        // console.log(selectedValues);
      });
      return select;
    }
    function MultiselectDropdown() {
      var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      var container = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : document;
      var config = _objectSpread2({
        style: {
          width: "100%"
        },
        search: true,
        height: '15rem',
        placeholder: '',
        txtSelected: 'selected',
        txtAll: 'All',
        txtRemove: 'Remove',
        txtSearch: 'search'
      }, options);
      function newEl(tag, attrs) {
        var e = document.createElement(tag);
        if (!attrs) return e;
        Object.entries(attrs).forEach(function (_ref2) {
          var _ref3 = _slicedToArray(_ref2, 2),
            k = _ref3[0],
            v = _ref3[1];
          if (k === 'class') {
            if (Array.isArray(v)) v.forEach(function (c) {
              return c && e.classList.add(c);
            });else if (v) e.classList.add(v);
          } else if (k === 'style' && _typeof(v) === 'object') {
            Object.entries(v).forEach(function (_ref4) {
              var _ref5 = _slicedToArray(_ref4, 2),
                ks = _ref5[0],
                vs = _ref5[1];
              return e.style[ks] = vs;
            });
          } else if (k === 'text') {
            e.innerText = v === '' ? "\xA0" : v;
          } else {
            e[k] = v;
          }
        });
        return e;
      }
      container.querySelectorAll("select:not(.telephone_code)").forEach(function (el, idx) {
        var _config$style$width, _config$style, _config$style$padding, _config$style2, _config$searchInput$c, _config$searchInput, _el$attributes$multis;
        if (el.dataset.multiselectInitialized) return;
        el.dataset.multiselectInitialized = 'true';
        var isMultiple = el.multiple;
        var div = newEl('div', {
          "class": 'multiselect-dropdown',
          style: {
            width: (_config$style$width = (_config$style = config.style) === null || _config$style === void 0 ? void 0 : _config$style.width) !== null && _config$style$width !== void 0 ? _config$style$width : el.clientWidth + 'px',
            padding: (_config$style$padding = (_config$style2 = config.style) === null || _config$style2 === void 0 ? void 0 : _config$style2.padding) !== null && _config$style$padding !== void 0 ? _config$style$padding : ''
          }
        });
        el.style.display = 'none';
        el.parentNode.insertBefore(div, el.nextSibling);
        var listWrap = newEl('div', {
          "class": 'multiselect-dropdown-list-wrapper'
        });
        var list = newEl('div', {
          "class": 'multiselect-dropdown-list',
          style: {
            height: config.height
          }
        });
        var search = newEl('input', {
          "class": ['multiselect-dropdown-search', (_config$searchInput$c = (_config$searchInput = config.searchInput) === null || _config$searchInput === void 0 ? void 0 : _config$searchInput["class"]) !== null && _config$searchInput$c !== void 0 ? _config$searchInput$c : 'form-control'],
          style: {
            width: '100%',
            display: ((_el$attributes$multis = el.attributes['multiselect-search']) === null || _el$attributes$multis === void 0 ? void 0 : _el$attributes$multis.value) === 'true' ? 'block' : 'none'
          },
          placeholder: config.txtSearch
        });
        listWrap.appendChild(search);
        div.appendChild(listWrap);
        listWrap.appendChild(list);

        // Загрузка опций
        el.loadOptions = function () {
          var _el$attributes$multis2;
          list.innerHTML = '';
          if (((_el$attributes$multis2 = el.attributes['multiselect-select-all']) === null || _el$attributes$multis2 === void 0 ? void 0 : _el$attributes$multis2.value) == 'true' && isMultiple) {
            var allSelector = newEl('div', {
              "class": 'multiselect-dropdown-all-selector'
            });
            var allCheckbox = newEl('input', {
              type: 'checkbox'
            });
            allSelector.appendChild(allCheckbox);
            allSelector.appendChild(newEl('label', {
              text: config.txtAll
            }));
            allSelector.addEventListener('click', function () {
              allSelector.classList.toggle('checked');
              allCheckbox.checked = !allCheckbox.checked;
              var check = allCheckbox.checked;
              list.querySelectorAll(":scope > div:not(.multiselect-dropdown-all-selector)").forEach(function (divOpt) {
                if (divOpt.style.display !== 'none') {
                  divOpt.querySelector("input").checked = check;
                  divOpt.optEl.selected = check;
                }
              });
              el.dispatchEvent(new Event('change'));
            });
            allCheckbox.addEventListener('click', function (e) {
              return e.stopPropagation();
            });
            el.addEventListener('change', function () {
              var optionsVisible = Array.from(list.querySelectorAll(":scope > div:not(.multiselect-dropdown-all-selector)")).filter(function (d) {
                return d.style.display !== 'none';
              });
              var existsNotSelected = optionsVisible.find(function (d) {
                return !d.querySelector('input').checked;
              });
              allCheckbox.checked = !existsNotSelected;
            });
            list.appendChild(allSelector);
          }
          Array.from(el.options).forEach(function (o) {
            var optionWrapper = newEl('div', {
              "class": o.selected ? 'checked' : '',
              optEl: o
            });
            var inputType = isMultiple ? 'checkbox' : 'radio';
            var optionInput = newEl('span', {
              "class": 'fake-checkbox',
              type: inputType,
              name: 'multiselect-' + idx,
              checked: o.selected
            });
            optionWrapper.appendChild(optionInput);
            optionWrapper.appendChild(newEl('label', {
              text: o.text
            }));
            optionWrapper.addEventListener('click', function (e) {
              if (isMultiple) {
                optionWrapper.classList.toggle('checked');
                optionInput.checked = !optionInput.checked;
                o.selected = !o.selected;
              } else {
                Array.from(el.options).forEach(function (opt) {
                  return opt.selected = false;
                });
                Array.from(list.children).forEach(function (child) {
                  return child.classList.remove('checked');
                });
                o.selected = true;
                optionInput.checked = true;
                optionWrapper.classList.add('checked');
                if (optionWrapper.classList.contains('checked')) {
                  e.stopPropagation();
                  listWrap.style.display = 'none';
                }
              }
              el.dispatchEvent(new Event('change'));
              div.refresh();
            });
            optionInput.addEventListener('click', function (e) {
              return e.stopPropagation();
            });
            o.listitemEl = optionWrapper;
            list.appendChild(optionWrapper);
          });
          div.listEl = listWrap;
          if (!isMultiple) {
            div.classList.add('single-select');
            el.selectedIndex = -1;
            Array.from(el.options).forEach(function (opt) {
              return opt.selected = false;
            });
            list.querySelectorAll('div.checked').forEach(function (checkedDiv) {
              checkedDiv.classList.remove('checked');
              var input = checkedDiv.querySelector('input[type="radio"]');
              if (input) input.checked = false;
            });
          }
          div.refresh = function () {
            div.querySelectorAll('span.optext, span.placeholder').forEach(function (el) {
              return div.removeChild(el);
            });
            var selectedOptions = Array.from(el.selectedOptions);
            if (isMultiple) {
              var _el$attributes$multis3, _el$attributes$multis4;
              if (selectedOptions.length > ((_el$attributes$multis3 = (_el$attributes$multis4 = el.attributes['multiselect-max-items']) === null || _el$attributes$multis4 === void 0 ? void 0 : _el$attributes$multis4.value) !== null && _el$attributes$multis3 !== void 0 ? _el$attributes$multis3 : 5)) {
                div.appendChild(newEl('span', {
                  "class": ['optext', 'maxselected'],
                  text: selectedOptions.length + ' ' + config.txtSelected
                }));
              } else {
                selectedOptions.forEach(function (sel) {
                  var _el$attributes$multis5;
                  var span = newEl('span', {
                    "class": 'optext',
                    text: sel.text,
                    srcOption: sel
                  });
                  if (((_el$attributes$multis5 = el.attributes['multiselect-hide-x']) === null || _el$attributes$multis5 === void 0 ? void 0 : _el$attributes$multis5.value) !== 'true') {
                    span.appendChild(newEl('span', {
                      "class": 'optdel',
                      text: '✖',
                      title: config.txtRemove,
                      onclick: function onclick(ev) {
                        span.srcOption.listitemEl.dispatchEvent(new Event('click'));
                        div.refresh();
                        ev.stopPropagation();
                      }
                    }));
                  }
                  div.appendChild(span);
                });
              }
              if (selectedOptions.length === 0) {
                var _el$attributes$placeh, _el$attributes$placeh2;
                div.appendChild(newEl('span', {
                  "class": 'placeholder',
                  text: (_el$attributes$placeh = (_el$attributes$placeh2 = el.attributes['placeholder']) === null || _el$attributes$placeh2 === void 0 ? void 0 : _el$attributes$placeh2.value) !== null && _el$attributes$placeh !== void 0 ? _el$attributes$placeh : config.placeholder
                }));
              }
            } else {
              if (div.classList.contains('single-select')) {
                if (selectedOptions.length > 0 && selectedOptions[0].selected) {
                  var _el$attributes$multis6;
                  var span = newEl('span', {
                    "class": 'optext',
                    text: selectedOptions[0].text,
                    srcOption: selectedOptions[0]
                  });
                  if (((_el$attributes$multis6 = el.attributes['multiselect-hide-x']) === null || _el$attributes$multis6 === void 0 ? void 0 : _el$attributes$multis6.value) !== 'true') {
                    var delBtn = newEl('span', {
                      "class": 'optdel',
                      text: '✖',
                      title: config.txtRemove,
                      onclick: function onclick(ev) {
                        ev.stopPropagation();

                        // Сброс выбора
                        el.selectedIndex = -1;
                        Array.from(el.options).forEach(function (opt) {
                          return opt.selected = false;
                        });
                        Array.from(div.listEl.querySelectorAll('.checked')).forEach(function (el) {
                          return el.classList.remove('checked');
                        });
                        Array.from(div.listEl.querySelectorAll('input[type="radio"]')).forEach(function (input) {
                          return input.checked = false;
                        });
                        el.dispatchEvent(new Event('change'));
                        div.refresh();
                      }
                    });
                    span.appendChild(delBtn);
                  }
                  div.appendChild(span);
                } else {
                  var _el$attributes$placeh3, _el$attributes$placeh4;
                  div.appendChild(newEl('span', {
                    "class": 'placeholder',
                    text: (_el$attributes$placeh3 = (_el$attributes$placeh4 = el.attributes['placeholder']) === null || _el$attributes$placeh4 === void 0 ? void 0 : _el$attributes$placeh4.value) !== null && _el$attributes$placeh3 !== void 0 ? _el$attributes$placeh3 : config.placeholder
                  }));
                }
              } else {
                if (selectedOptions.length > 0) {
                  var _el$attributes$multis7;
                  var _span = newEl('span', {
                    "class": 'optext',
                    text: selectedOptions[0].text,
                    srcOption: selectedOptions[0]
                  });
                  if (((_el$attributes$multis7 = el.attributes['multiselect-hide-x']) === null || _el$attributes$multis7 === void 0 ? void 0 : _el$attributes$multis7.value) !== 'true') {
                    _span.appendChild(newEl('span', {
                      "class": 'optdel',
                      text: '✖',
                      title: config.txtRemove,
                      onclick: function onclick(ev) {
                        _span.srcOption.listitemEl.dispatchEvent(new Event('click'));
                        div.refresh();
                        ev.stopPropagation();
                      }
                    }));
                  }
                  div.appendChild(_span);
                } else {
                  var _el$attributes$placeh5, _el$attributes$placeh6;
                  div.appendChild(newEl('span', {
                    "class": 'placeholder',
                    text: (_el$attributes$placeh5 = (_el$attributes$placeh6 = el.attributes['placeholder']) === null || _el$attributes$placeh6 === void 0 ? void 0 : _el$attributes$placeh6.value) !== null && _el$attributes$placeh5 !== void 0 ? _el$attributes$placeh5 : config.placeholder
                  }));
                }
              }
            }
          };
          div.refresh();
        };
        el.loadOptions();
        search.addEventListener('input', function () {
          list.querySelectorAll(":scope div:not(.multiselect-dropdown-all-selector)").forEach(function (d) {
            var txt = d.querySelector("label").innerText.toUpperCase();
            d.style.display = txt.includes(search.value.toUpperCase()) ? 'block' : 'none';
          });
        });
        div.addEventListener('click', function () {
          listWrap.style.display = 'block';
          search.focus();
          search.select();
        });
        document.addEventListener('click', function (e) {
          if (!div.contains(e.target)) {
            listWrap.style.display = 'none';
            div.refresh();
          }
        });
      });
    }
    var popup = document.querySelector(".tickets-popup");
    var ticketsBg = document.querySelector(".tickets-bg");
    var popupBack = document.querySelector(".tickets-popup__back");
    var popupCloseBtn = document.querySelector(".tickets-popup__close");
    var RTEform = document.querySelector(".rte-input-form");
    var RTEdetails = document.querySelector(".rte-order-details");
    function openPopup() {
      popup.classList.add("active");
      ticketsBg.classList.add("active");
      document.querySelector("html").style.overflow = "hidden";
    }
    function closePopup() {
      popup.classList.remove("active");
      ticketsBg.classList.remove("active");
      document.querySelector("html").style.overflow = "";
    }
    var ticketBtns = document.querySelectorAll(".tickets__btn");
    ticketBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        openPopup();
        var ticketCountSilver = document.querySelector(".rte-tbody .rte-tr:first-child .rte-number-input");
        var ticketCountSilverIncrease = document.querySelector(".rte-tbody .rte-tr:first-child .rte-increase-button");
        // const ticketCountGold = document.querySelector(".rte-tbody .rte-tr:nth-child(2) .rte-number-input");
        // const ticketCountGoldIncrease = document.querySelector(".rte-tbody .rte-tr:nth-child(2) .rte-increase-button");
        // const ticketCountVip = document.querySelector(".rte-tbody .rte-tr:nth-child(3) .rte-number-input");
        // const ticketCountVipIncrease = document.querySelector(".rte-tbody .rte-tr:nth-child(3) .rte-increase-button");

        if (btn.classList.contains("tickets__btn") && ticketCountSilver.value == '0') {
          ticketCountSilverIncrease.click();
        }
        // else if (btn.classList.contains("tickets__btn--gold") && ticketCountGold.value == '0') {
        //     ticketCountGoldIncrease.click()
        // } else if (btn.classList.contains("tickets__btn--vip") && ticketCountVip.value == '0') {
        //     ticketCountVipIncrease.click()
        // }
      });
    });
    popupCloseBtn.addEventListener("click", function () {
      closePopup();
    });
    var nextBtn = document.querySelector(".rte-table-footer button");
    var termsCheckboxes = '';
    if (nextBtn) {
      setTimeout(function () {
        nextBtn.textContent = isUALang ? textJSDictionary.get("Order") : "Order";
        nextBtn.id = "order-btn-step1";
      }, 200);
    }
    nextBtn === null || nextBtn === void 0 ? void 0 : nextBtn.addEventListener("click", function () {
      var inputs = document.querySelectorAll(".rte-number-input");
      var countValidate = Array.from(inputs).some(function (elem) {
        return elem.value !== "0";
      });
      if (countValidate) {
        setTimeout(function () {
          document.querySelector(".tickets-popup__step").textContent = '2';
          popupBack.classList.add("active");
          RTEform.style.display = "none";
          RTEdetails.style.display = "block";
          var nextOrderBtn = document.querySelector(".rte-add-button");
          nextOrderBtn.textContent = isUALang ? textJSDictionary.get("Order") : "Order";
          nextOrderBtn.id = "order-btn-step2";
          var orderDetailsElements = document.querySelectorAll(".rte-order-details__element");
          orderDetailsElements.forEach(function (element) {
            var formGroup = element.querySelector(".rte-form-group");
            if (!formGroup) return;
            var dropdownContainer = document.createElement("div");
            var targetInputGroup = element.querySelector(".rte-form-group:nth-last-child(2)");
            targetInputGroup.append(dropdownContainer);
            dropdownContainer.style.width = "100%";
            var event = new Event('input', {
              bubbles: true,
              cancelable: true
            });
          });
          function setupDynamicSelects() {
            var detailElements = document.querySelectorAll(".rte-order-details__element");
            detailElements.forEach(function (element) {
              var formGroups = element.querySelectorAll(".rte-form-group");
              formGroups.forEach(function (group) {
                if (!group.querySelector('select')) {
                  createSelectFromInputs(group);
                }
              });
              MultiselectDropdown({}, element);
            });
            document.querySelectorAll('select[multiple]').forEach(function (select) {
              MultiselectDropdown({});
            });
          }
          setupDynamicSelects();
          termsCheckboxes = document.querySelectorAll(".rte-order-agreement-element input");
          termsCheckboxes.forEach(function (checkbox) {
            checkbox.required = true;
            checkbox.addEventListener("change", function () {
              if (this.checked) {
                this.parentElement.classList.add("active");
              } else {
                this.parentElement.classList.remove("active");
              }
              var termsValid = _toConsumableArray(termsCheckboxes).every(function (input) {
                return input.checked === true;
              });
              if (termsValid) {
                nextOrderBtn.disabled = false;
                nextOrderBtn.style.opacity = 1;
              } else {
                nextOrderBtn.disabled = true;
                nextOrderBtn.style.opacity = 0.5;
              }
            });
          });
          nextOrderBtn.addEventListener("click", function () {
            var termsValid = _toConsumableArray(termsCheckboxes).every(function (input) {
              return input.checked === true;
            });
            if (!termsValid) {
              errorOverlay.classList.add("active");
              var errorText = isUALang ? textJSDictionary.get("You must fill in all required fields and agree to the terms of the public offer, user agreement and privacy policy.") : "You must fill in all required fields and agree to the terms of the public offer, user agreement and privacy policy.";
              showErrorPopup(errorText);
            }
          });
        }, 200);
      }
    });
    popupBack.addEventListener("click", function () {
      this.classList.remove("active");
      RTEform.style.display = "block";
      RTEdetails.style.display = "none";
      document.querySelector(".tickets-popup__step").textContent = '1';
    });
    var errorOverlay = document.querySelector(".error-overlay");
    var errorPopup = document.querySelector(".error-popup");
    var errorBtn = document.querySelector(".error-popup__btn");
    window.alert = function () {
      // Просто игнорируем вызов alert
    };
    function showErrorPopup(errorMessage) {
      errorPopup.querySelector(".error-popup__text").textContent = errorMessage;
      errorPopup.classList.add("active");
    }
    var originalFetch = window.fetch;
    window.fetch = function () {
      return originalFetch.apply(void 0, arguments).then(function (response) {
        if (response.status === 422) {
          console.log('Ошибка: статус 422 (Unprocessable Entity)');
          errorOverlay.classList.add("active");
          var errorText = isUALang ? textJSDictionary.get("Promo code does not exist") : "Promo code does not exist";
          showErrorPopup(errorText);
        }
        return response;
      });
    };
    errorBtn.addEventListener("click", function () {
      errorOverlay.classList.remove("active");
      errorPopup.classList.remove("active");
    });
    errorOverlay.addEventListener("click", function () {
      errorOverlay.classList.remove("active");
      errorPopup.classList.remove("active");
    });
  });
  function changePopupLang() {
    var locale = document.documentElement.lang;
    if (locale !== "ua") return;
    var firstStepOrderButton = document.querySelector('#order-btn-step1');
    var firstStepElements = {
      labelText: ".rte-table-text",
      type: ".rte-thead .rte-tr .rte-th:nth-child(1)",
      quantity: ".rte-thead .rte-tr .rte-th:nth-child(2)",
      price: ".rte-thead .rte-tr .rte-th:nth-child(3)",
      sum: ".rte-thead .rte-tr .rte-th:nth-child(4)",
      footer: ".rte-table-footer-text",
      orderBrn: "#order-btn-step1"
    };
    var agreementElements = {
      first: ".rte-order-agreement-element:nth-child(1)",
      second: ".rte-order-agreement-element:nth-child(2)"
    };
    var formElements = {
      labels: ".rte-form-label"
    };
    var firstStepTranslation = new Map([["Select the number of tickets you wish to purchase", "translate"], ["Type", "translate"], ["Quantity", "translate"], ["Price", "translate"], ["Sum", "translate"], ["If the event provides additional discounts or promo codes, they can be applied in the next step", "translate"], ["Order", "translate"]]);
    var agreementTranslation = new Map([["Do you accept terms and conditions of", "translate"], ["and agree to the processing of personal data", "translate"]]);
    var formTranslation = new Map([["First name", "translate"], ["Telephone number", "translate"], ["Email", "translate"], ["Company", "translate"], ["Telegram", "translate"], ["Position", "translate"], ["Marketing vertical", "translate"], ["Promocode", "translate"]]);
    injectTranslation(firstStepElements, firstStepTranslation);
    function injectTranslation(nodes, dictionary) {
      var _loop = function _loop() {
        var _Object$entries$_i = _slicedToArray(_Object$entries[_i], 2),
          value = _Object$entries$_i[1];
        var currElement = document.querySelector(value);
        var currElementText = currElement.textContent;
        dictionary.forEach(function (uaTranslation, original) {
          if (original.trim() !== currElementText.trim()) return;
          currElement.textContent = uaTranslation;
        });
      };
      for (var _i = 0, _Object$entries = Object.entries(nodes); _i < _Object$entries.length; _i++) {
        _loop();
      }
    }
    function injectAgreementTranslation() {
      var agreementFirst = document.querySelector(agreementElements.first);
      var agreementSecond = document.querySelector(agreementElements.second);
      agreementTranslation.forEach(function (uaTranslation, original) {
        agreementFirst.innerHTML = agreementFirst.innerHTML.replace(original, uaTranslation);
        agreementSecond.innerHTML = agreementSecond.innerHTML.replace(original, uaTranslation);
      });
    }
    function injectFormTranslation() {
      var labels = document.querySelectorAll(formElements.labels);
      labels.forEach(function (label) {
        var currElementText = label.textContent;
        formTranslation.forEach(function (uaTranslation, original) {
          if (original.trim() !== currElementText.trim()) return;
          label.textContent = uaTranslation;
        });
      });
    }
    firstStepOrderButton.addEventListener('click', function () {
      injectAgreementTranslation();
      injectFormTranslation();
    });
  }
  var ticketsContainer = document.querySelector(".tickets__content");
  ticketsContainer.addEventListener('click', function (event) {
    var isBuyButton = event.target.classList.contains('tickets__btn');
    if (!isBuyButton) return;
    changePopupLang();
  });

  var expozone = (function () {
    function initZoneLabels() {
      var labels = document.querySelectorAll('.label');
      var places = document.querySelectorAll('.zone__place');
      window.addEventListener('scroll', setLabels);
      setLabels();
      places.forEach(function (place) {
        var related = [place];
        var sibling = place.nextElementSibling;

        // Если сосед — path без .zone__place, считаем его частью зоны
        if (sibling && sibling.tagName === 'path' && !sibling.classList.contains('zone__place')) {
          related.push(sibling);
        }
        var isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        related.forEach(function (el) {
          if (isTouchDevice) {
            el.addEventListener('click', function (e) {
              e.stopPropagation(); // Чтобы избежать закрытия при клике на сам элемент
              var currentLabel = _toConsumableArray(labels).find(function (label) {
                return place.dataset.place === label.dataset.location;
              });
              var alreadyActive = place.classList.contains('active');

              // Сначала убираем все активные классы
              labels.forEach(function (label) {
                return label.classList.remove('active');
              });
              places.forEach(function (p) {
                return p.classList.remove('active');
              });

              // Потом активируем, если он еще не был активен
              if (!alreadyActive) {
                currentLabel === null || currentLabel === void 0 ? void 0 : currentLabel.classList.add('active');
                place.classList.add('active');
              }
            });

            // Закрытие при клике вне зоны
            document.addEventListener('click', function (e) {
              if (!place.contains(e.target) && !(sibling !== null && sibling !== void 0 && sibling.contains(e.target))) {
                var currentLabel = _toConsumableArray(labels).find(function (label) {
                  return place.dataset.place === label.dataset.location;
                });
                currentLabel === null || currentLabel === void 0 ? void 0 : currentLabel.classList.remove('active');
                place.classList.remove('active');
              }
            });
          } else {
            // Десктопное поведение
            el.addEventListener('mouseenter', function () {
              var currentLabel = _toConsumableArray(labels).find(function (label) {
                return place.dataset.place === label.dataset.location;
              });
              currentLabel === null || currentLabel === void 0 ? void 0 : currentLabel.classList.add('active');
              place.classList.add('active');
            });
            el.addEventListener('mouseleave', function () {
              var currentLabel = _toConsumableArray(labels).find(function (label) {
                return place.dataset.place === label.dataset.location;
              });
              currentLabel === null || currentLabel === void 0 ? void 0 : currentLabel.classList.remove('active');
              place.classList.remove('active');
            });
          }
        });
      });
      function setLabels() {
        labels.forEach(function (label) {
          var currentPlace = _toConsumableArray(places).filter(function (place) {
            return window.getComputedStyle(place.parentElement, null).display !== 'none' && place.dataset.place === label.dataset.location;
          });
          if (!currentPlace[0]) return;
          var placeRect = currentPlace[0].getBoundingClientRect();
          var tooltipWidth = label.clientWidth;
          var left = placeRect.left + placeRect.width / 2 - tooltipWidth / 2;
          label.classList.remove('tooltip--shift-left', 'tooltip--shift-right');
          var padding = 8;
          var shift = 40;
          if (left < padding) {
            left = left + shift;
            label.classList.add('tooltip--shift-right');
          } else if (left + tooltipWidth > window.innerWidth - padding) {
            left = left - shift;
            label.classList.add('tooltip--shift-left');
          }
          label.style.top = "".concat(placeRect.top - 5 + placeRect.height, "px");
          label.style.left = "".concat(left, "px");
          label.addEventListener('mouseenter', function () {
            label.classList.add('active');
            currentPlace[0].classList.add('active');
          });
          label.addEventListener('mouseleave', function () {
            label.classList.remove('active');
            currentPlace[0].classList.remove('active');
          });
        });
      }
    }
    initZoneLabels();
  });

  var galary = (function () {
    var _document$querySelect;
    var galarySlider = null;
    var modalSwiper = null;
    var allImages = _toConsumableArray(document.querySelectorAll('.zoom-img'));

    // показать только первые 32 изображения в слайдер
    var galarySliderWrapper = document.querySelector('.galary__slider .swiper-wrapper');
    galarySliderWrapper.innerHTML = '';
    allImages.slice(0, 32).forEach(function (img) {
      var slide = img.closest('.galary__slide');
      if (slide) galarySliderWrapper.appendChild(slide);
    });
    var initSlider = function initSlider() {
      galarySlider = new Swiper(".galary__slider", {
        slidesPerView: "auto",
        centeredSlides: true,
        spaceBetween: 24,
        loop: true,
        pagination: {
          el: ".swiper-pagination",
          type: "progressbar"
        },
        navigation: {
          nextEl: ".galary__arrow.speakers__arrow--next",
          prevEl: ".galary__arrow.speakers__arrow--prev"
        },
        breakpoints: {
          1024: {
            slidesPerGroup: 2
          },
          1230: {
            slidesPerGroup: 3
          }
        }
      });
    };
    var destroySlider = function destroySlider() {
      if (galarySlider) {
        galarySlider.destroy(true, true);
        galarySlider = null;
      }
    };
    var handleResize = function handleResize() {
      if (window.innerWidth < 1024) {
        if (!galarySlider) initSlider();
      } else {
        destroySlider();
      }
    };
    window.addEventListener("resize", handleResize);
    handleResize();

    // Модалка

    function openModal() {
      var index = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
      var modal = document.getElementById('galleryModal');
      var wrapper = modal.querySelector('.modal-slider .swiper-wrapper');
      document.documentElement.style.overflow = 'hidden';
      wrapper.innerHTML = '';
      var slides = allImages.map(function (img) {
        var _picture$querySelecto;
        var src = img.getAttribute('src');
        var alt = img.getAttribute('alt') || '';
        var picture = img.closest('picture');
        var webpSrc = (picture === null || picture === void 0 ? void 0 : (_picture$querySelecto = picture.querySelector('source[type="image/webp"]')) === null || _picture$querySelecto === void 0 ? void 0 : _picture$querySelecto.getAttribute('srcset')) || '';
        return "\n                <div class=\"swiper-slide\">\n                    <picture>\n                        ".concat(webpSrc ? "<source srcset=\"".concat(webpSrc, "\" type=\"image/webp\">") : '', "\n                        <img class=\"galary__img zoom-img\" src=\"").concat(src, "\" alt=\"").concat(alt, "\">\n                    </picture>\n                </div>\n            ");
      });
      if (modalSwiper) modalSwiper.destroy(true, true);
      modalSwiper = new Swiper('.modal-slider', {
        virtual: {
          slides: slides
        },
        navigation: {
          nextEl: '.modal .speakers__arrow--next',
          prevEl: '.modal .speakers__arrow--prev'
        },
        pagination: {
          el: ".modal__content .swiper-pagination",
          type: "fraction"
        },
        loop: false,
        spaceBetween: 15,
        simulateTouch: true,
        touchEventsTarget: 'container',
        grabCursor: true,
        cssMode: false
      });
      modal.classList.add('open');
      modalSwiper.slideTo(index, 0, false);
      document.addEventListener('keydown', handleKeyDown);
    }
    function closeModal() {
      var modal = document.getElementById('galleryModal');
      modal.classList.remove('open');
      document.removeEventListener('keydown', handleKeyDown);
      document.documentElement.style.overflow = '';
    }
    function handleKeyDown(e) {
      if (!modalSwiper) return;
      var modal = document.getElementById('galleryModal');
      if (!modal.classList.contains('open')) return;
      if (e.key === 'ArrowRight') modalSwiper.slideNext();else if (e.key === 'ArrowLeft') modalSwiper.slidePrev();else if (e.key === 'Escape') closeModal();
    }
    allImages.forEach(function (img, index) {
      img.addEventListener('click', function () {
        openModal(index);
      });
    });
    (_document$querySelect = document.querySelector('.modal__close')) === null || _document$querySelect === void 0 ? void 0 : _document$querySelect.addEventListener('click', closeModal);
  });

  // import footer from './modules/footer.js';

  function main() {
    tickets();
    galary();
    // footer()
  }

  // charity()
  expozone();
  scrollSmooth();
  menu();
  var loader = document.querySelector(".loader");
  setTimeout(function () {
    loader.classList.add("hidden");
    setTimeout(function () {
      loader.style.display = "none";
    }, 500);
  }, 2000);
  if (document.documentElement.clientWidth < 480) {
    window.addEventListener('scroll', function () {
      return setTimeout(main, 1000);
    }, {
      once: true
    });
  } else {
    main();
  }

}());
//# sourceMappingURL=main.js.map
