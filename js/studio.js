var GUI;
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/components/menu-bar/lazy-menu-bar.jsx"
/*!***************************************************!*\
  !*** ./src/components/menu-bar/lazy-menu-bar.jsx ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! classnames */ "./node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");
/* harmony import */ var redux__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! redux */ "./node_modules/redux/es/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lodash.bindall */ "./node_modules/lodash.bindall/index.js");
/* harmony import */ var lodash_bindall__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(lodash_bindall__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _box_box_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../box/box.jsx */ "./src/components/box/box.jsx");
/* harmony import */ var _button_button_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../button/button.jsx */ "./src/components/button/button.jsx");
/* harmony import */ var _coming_soon_coming_soon_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../coming-soon/coming-soon.jsx */ "./src/components/coming-soon/coming-soon.jsx");
/* harmony import */ var _divider_divider_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../divider/divider.jsx */ "./src/components/divider/divider.jsx");
/* harmony import */ var _menu_menu_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../menu/menu.jsx */ "./src/components/menu/menu.jsx");
/* harmony import */ var _containers_menu_bar_hoc_jsx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../containers/menu-bar-hoc.jsx */ "./src/containers/menu-bar-hoc.jsx");
/* harmony import */ var _containers_tw_theme_manager_hoc_jsx__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../containers/tw-theme-manager-hoc.jsx */ "./src/containers/tw-theme-manager-hoc.jsx");
/* harmony import */ var _lazy_settings_menu_jsx__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./lazy-settings-menu.jsx */ "./src/components/menu-bar/lazy-settings-menu.jsx");
/* harmony import */ var _containers_account_nav_jsx__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../containers/account-nav.jsx */ "./src/containers/account-nav.jsx");
/* harmony import */ var _tw_news_jsx__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./tw-news.jsx */ "./src/components/menu-bar/tw-news.jsx");
/* harmony import */ var _components_dash_new_year_mode_new_year_mode_jsx__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../components/dash-new-year-mode/new-year-mode.jsx */ "./src/components/dash-new-year-mode/new-year-mode.jsx");
/* harmony import */ var _reducers_dash__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../reducers/dash */ "./src/reducers/dash.js");
/* harmony import */ var _lib_dash_api_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../lib/dash-api.js */ "./src/lib/dash-api.js");
/* harmony import */ var _reducers_menus__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../reducers/menus */ "./src/reducers/menus.js");
/* harmony import */ var _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ./menu-bar.css */ "./src/components/menu-bar/menu-bar.css");
/* harmony import */ var _icon_messages_png__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ./icon--messages.png */ "./src/components/menu-bar/icon--messages.png");
/* harmony import */ var _icon_messages_png__WEBPACK_IMPORTED_MODULE_22___default = /*#__PURE__*/__webpack_require__.n(_icon_messages_png__WEBPACK_IMPORTED_MODULE_22__);
/* harmony import */ var _icon_mystuff_png__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ./icon--mystuff.png */ "./src/components/menu-bar/icon--mystuff.png");
/* harmony import */ var _icon_mystuff_png__WEBPACK_IMPORTED_MODULE_23___default = /*#__PURE__*/__webpack_require__.n(_icon_mystuff_png__WEBPACK_IMPORTED_MODULE_23__);
/* harmony import */ var _dash_png__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ./dash.png */ "./src/components/menu-bar/dash.png");
/* harmony import */ var _dash_png__WEBPACK_IMPORTED_MODULE_24___default = /*#__PURE__*/__webpack_require__.n(_dash_png__WEBPACK_IMPORTED_MODULE_24__);
/* harmony import */ var _dash_new_year_svg__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ./dash-new-year.svg */ "./src/components/menu-bar/dash-new-year.svg");
/* harmony import */ var _dash_new_year_svg__WEBPACK_IMPORTED_MODULE_25___default = /*#__PURE__*/__webpack_require__.n(_dash_new_year_svg__WEBPACK_IMPORTED_MODULE_25__);
/* harmony import */ var _dash_zippr_collab_logo_svg__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ./dash-zippr-collab-logo.svg */ "./src/components/menu-bar/dash-zippr-collab-logo.svg");
/* harmony import */ var _icon_search_png__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ./icon--search.png */ "./src/components/menu-bar/icon--search.png");
/* harmony import */ var _icon_search_png__WEBPACK_IMPORTED_MODULE_27___default = /*#__PURE__*/__webpack_require__.n(_icon_search_png__WEBPACK_IMPORTED_MODULE_27__);
/* harmony import */ var _lib_isScratchDesktop_js__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../../lib/isScratchDesktop.js */ "./src/lib/isScratchDesktop.js");
/* harmony import */ var _lib_brand_js__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../lib/brand.js */ "./src/lib/brand.js");


























// eslint-disable-next-line no-unused-vars




const MenuBarItemTooltip = _ref => {
  let children = _ref.children,
    className = _ref.className,
    enable = _ref.enable,
    id = _ref.id,
    _ref$place = _ref.place,
    place = _ref$place === void 0 ? 'bottom' : _ref$place;
  if (enable) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(react__WEBPACK_IMPORTED_MODULE_6__.Fragment, null, children);
  }
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_coming_soon_coming_soon_jsx__WEBPACK_IMPORTED_MODULE_9__.ComingSoonTooltip, {
    className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.comingSoon, className),
    place: place,
    tooltipClassName: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.comingSoonTooltip,
    tooltipId: id
  }, children);
};
MenuBarItemTooltip.propTypes = {
  children: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().node),
  className: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
  enable: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
  id: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
  place: prop_types__WEBPACK_IMPORTED_MODULE_4___default().oneOf(['top', 'bottom', 'left', 'right'])
};
const MenuItemTooltip = _ref2 => {
  let id = _ref2.id,
    isRtl = _ref2.isRtl,
    children = _ref2.children,
    className = _ref2.className;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_coming_soon_coming_soon_jsx__WEBPACK_IMPORTED_MODULE_9__.ComingSoonTooltip, {
    className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.comingSoon, className),
    isRtl: isRtl,
    place: isRtl ? 'left' : 'right',
    tooltipClassName: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.comingSoonTooltip,
    tooltipId: id
  }, children);
};
MenuItemTooltip.propTypes = {
  children: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().node),
  className: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
  id: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
  isRtl: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool)
};
const searchMessages = (0,react_intl__WEBPACK_IMPORTED_MODULE_3__.defineMessages)({
  searchPlaceholder: {
    "id": "dash.menuBar.searchPlaceholder",
    "defaultMessage": "Search"
  }
});

// Unlike <MenuItem href="">, this uses an actual <a>
const MenuItemLink = props => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("a", {
  href: props.href,
  rel: "noreferrer",
  target: "_blank",
  className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuItemLink
}, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_menu_menu_jsx__WEBPACK_IMPORTED_MODULE_11__.MenuItem, null, props.children));
MenuItemLink.propTypes = {
  children: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().node).isRequired,
  href: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string).isRequired
};
class LazyMenuBar extends react__WEBPACK_IMPORTED_MODULE_6__.Component {
  constructor(props) {
    super(props);
    lodash_bindall__WEBPACK_IMPORTED_MODULE_5___default()(this, ['handleClickLogOut']);
  }
  async handleClickLogOut() {
    try {
      const response = await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_19__.requestDashApi)('/auth/logout', {
        credentials: 'include'
      });
      const data = await response.json();
      // eslint-disable-next-line no-alert
      if (!data.ok) return alert('Sign out failed');
      this.props.setSession({});
      window.location.reload();
    } catch (error) {
      console.warn((error === null || error === void 0 ? void 0 : error.message) || error);
      // eslint-disable-next-line no-alert
      alert('Sign out failed');
    }
  }
  handleSearchSubmit(e) {
    var _e$currentTarget$quer, _e$currentTarget$quer2;
    e.preventDefault();
    const query = (_e$currentTarget$quer = e.currentTarget.querySelector('input')) === null || _e$currentTarget$quer === void 0 ? void 0 : (_e$currentTarget$quer2 = _e$currentTarget$quer.value) === null || _e$currentTarget$quer2 === void 0 ? void 0 : _e$currentTarget$quer2.trim();
    if (!query) return;
    const encodedQuery = encodeURIComponent(query);
    window.open("search?q=".concat(encodedQuery), '_blank');
  }
  render() {
    var _this$props$session, _this$props$session2, _this$props$session3;
    const searchPlaceholder = this.props.intl.formatMessage(searchMessages.searchPlaceholder);
    const searchValue = new URLSearchParams(window.location.search).get('q');
    const menuBar = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_box_box_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(this.props.className, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBar, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.centered)
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.settingsMenu
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.settingsGroup
    }, (this.props.canChangeTheme || this.props.canChangeLanguage) && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_lazy_settings_menu_jsx__WEBPACK_IMPORTED_MODULE_14__["default"], {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.settingsGroup,
      canChangeLanguage: this.props.canChangeLanguage,
      canChangeTheme: this.props.canChangeTheme,
      isRtl: this.props.isRtl,
      onClickDesktopSettings: this.props.onClickDesktopSettings && this.handleClickDesktopSettings
      // eslint-disable-next-line react/jsx-no-bind
      ,
      onOpenCustomSettings: this.props.onClickAddonSettings && this.props.onClickAddonSettings.bind(null, 'editor-theme3'),
      onRequestClose: this.props.onRequestCloseSettings,
      onRequestOpen: this.props.onClickSettings,
      settingsMenuOpen: this.props.settingsMenuOpen
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.mainMenu
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("a", {
      href: "/",
      rel: "noreferrer",
      target: "_blank"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("img", {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.dashLogo,
      src: (0,_components_dash_new_year_mode_new_year_mode_jsx__WEBPACK_IMPORTED_MODULE_17__.isNewYearMode)() ? (_dash_new_year_svg__WEBPACK_IMPORTED_MODULE_25___default()) : (_dash_png__WEBPACK_IMPORTED_MODULE_24___default()),
      draggable: false
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_divider_divider_jsx__WEBPACK_IMPORTED_MODULE_10__["default"], {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.divider
    }), !(0,_lib_isScratchDesktop_js__WEBPACK_IMPORTED_MODULE_28__["default"])() && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarItem, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.hoverable, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.editorButton)
      // eslint-disable-next-line react/jsx-no-bind
      ,
      onClick: () => window.open('./editor', '_blank')
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      defaultMessage: "Editor",
      id: "dash.editor"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("form", {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarSearch,
      onSubmit: this.handleSearchSubmit
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("input", {
      type: "search",
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarSearchInput,
      placeholder: searchPlaceholder,
      "aria-label": searchPlaceholder,
      defaultValue: searchValue
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("button", {
      type: "submit",
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarSearchButton,
      "aria-label": searchPlaceholder
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("img", {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarSearchIcon,
      src: (_icon_search_png__WEBPACK_IMPORTED_MODULE_27___default()),
      alt: ""
    })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.accountInfoGroup
    }, this.props.sessionExists && (_this$props$session = this.props.session) !== null && _this$props$session !== void 0 && _this$props$session.username ?
    /*#__PURE__*/
    // User is logged in
    react__WEBPACK_IMPORTED_MODULE_6__.createElement(react__WEBPACK_IMPORTED_MODULE_6__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("a", {
      href: "messages"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarItem, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.hoverable, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.messagesButton)
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("span", {
      className: ((_this$props$session2 = this.props.session) === null || _this$props$session2 === void 0 ? void 0 : _this$props$session2.profile.unreadMessages) > 0 ? _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.messagesCountVisible : _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.messagesCount
    }, (_this$props$session3 = this.props.session) === null || _this$props$session3 === void 0 ? void 0 : _this$props$session3.profile.unreadMessages), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("img", {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.messagesIcon,
      src: (_icon_messages_png__WEBPACK_IMPORTED_MODULE_22___default())
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("a", {
      href: "mystuff"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarItem, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.hoverable, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.mystuffButton)
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("img", {
      className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.mystuffIcon,
      src: (_icon_mystuff_png__WEBPACK_IMPORTED_MODULE_23___default())
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_containers_account_nav_jsx__WEBPACK_IMPORTED_MODULE_15__["default"], {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarItem, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.hoverable, {
        [_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.active]: this.props.accountMenuOpen
      }),
      isOpen: this.props.accountMenuOpen,
      isRtl: this.props.isRtl,
      menuBarMenuClassName: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarMenu),
      onClick: this.props.onClickAccount,
      onClose: this.props.onRequestCloseAccount,
      onLogOut: this.handleClickLogOut
    })) :
    /*#__PURE__*/
    // User not logged in
    react__WEBPACK_IMPORTED_MODULE_6__.createElement(react__WEBPACK_IMPORTED_MODULE_6__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarItem, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.hoverable),
      key: "join"
      // eslint-disable-next-line react/jsx-no-bind
      ,
      onMouseUp: () => window.open('./register', '_blank')
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      defaultMessage: "Join Dash",
      id: "dash.menuBar.joinDash"
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_0___default()(_menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.menuBarItem, _menu_bar_css__WEBPACK_IMPORTED_MODULE_21__.hoverable),
      key: "login"
      // eslint-disable-next-line react/jsx-no-bind
      ,
      onMouseUp: () => window.open('./login', '_blank')
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_3__.FormattedMessage, {
      defaultMessage: "Sign in",
      id: "dash.menuBar.signIn"
    })))));
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement("div", {
      dir: this.props.isRtl ? 'rtl' : 'ltr'
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(react__WEBPACK_IMPORTED_MODULE_6__.Fragment, null, menuBar, window.location.href.startsWith('https://dashblocks.org/scratch-gui') && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_tw_news_jsx__WEBPACK_IMPORTED_MODULE_16__["default"], {
      item: "dash:news2",
      id: "dev-version"
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_tw_news_jsx__WEBPACK_IMPORTED_MODULE_16__["default"], {
      item: "dash:news3",
      id: "new-year"
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_6__.createElement(_tw_news_jsx__WEBPACK_IMPORTED_MODULE_16__["default"], {
      item: "dash:news4",
      id: "support"
    })));
  }
}
LazyMenuBar.propTypes = {
  accountMenuOpen: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
  canChangeLanguage: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
  canChangeTheme: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
  className: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().string),
  intl: react_intl__WEBPACK_IMPORTED_MODULE_3__.intlShape,
  isRtl: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
  onClickAccount: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
  onClickAddonSettings: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
  onClickSettings: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
  onClickDesktopSettings: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
  onRequestCloseAccount: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
  onRequestCloseSettings: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func),
  session: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().object),
  sessionExists: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
  settingsMenuOpen: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().bool),
  setSession: (prop_types__WEBPACK_IMPORTED_MODULE_4___default().func)
};
LazyMenuBar.defaultProps = {
  canChangeLanguage: true,
  canChangeTheme: true
};
const mapStateToProps = state => {
  const session = state.scratchGui.dash.session;
  return {
    accountMenuOpen: (0,_reducers_menus__WEBPACK_IMPORTED_MODULE_20__.accountMenuOpen)(state),
    currentLocale: state.locales.locale,
    isRtl: state.locales.isRtl,
    locale: state.locales.locale,
    sessionExists: typeof session === 'object' && session !== null,
    settingsMenuOpen: (0,_reducers_menus__WEBPACK_IMPORTED_MODULE_20__.settingsMenuOpen)(state),
    session: session || null,
    vm: state.scratchGui.vm
  };
};
const mapDispatchToProps = dispatch => ({
  onClickAccount: () => dispatch((0,_reducers_menus__WEBPACK_IMPORTED_MODULE_20__.openAccountMenu)()),
  onRequestCloseAccount: () => dispatch((0,_reducers_menus__WEBPACK_IMPORTED_MODULE_20__.closeAccountMenu)()),
  onClickSettings: () => dispatch((0,_reducers_menus__WEBPACK_IMPORTED_MODULE_20__.openSettingsMenu)()),
  onRequestCloseSettings: () => dispatch((0,_reducers_menus__WEBPACK_IMPORTED_MODULE_20__.closeSettingsMenu)()),
  setSession: session => dispatch((0,_reducers_dash__WEBPACK_IMPORTED_MODULE_18__.setSession)(session))
});
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,redux__WEBPACK_IMPORTED_MODULE_2__.compose)(react_intl__WEBPACK_IMPORTED_MODULE_3__.injectIntl, _containers_menu_bar_hoc_jsx__WEBPACK_IMPORTED_MODULE_12__["default"], _containers_tw_theme_manager_hoc_jsx__WEBPACK_IMPORTED_MODULE_13__["default"], (0,react_redux__WEBPACK_IMPORTED_MODULE_1__.connect)(mapStateToProps, mapDispatchToProps))(LazyMenuBar));

/***/ },

/***/ "./src/components/menu-bar/lazy-settings-menu.jsx"
/*!********************************************************!*\
  !*** ./src/components/menu-bar/lazy-settings-menu.jsx ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _language_menu_jsx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./language-menu.jsx */ "./src/components/menu-bar/language-menu.jsx");
/* harmony import */ var _menu_bar_menu_jsx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./menu-bar-menu.jsx */ "./src/components/menu-bar/menu-bar-menu.jsx");
/* harmony import */ var _menu_menu_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../menu/menu.jsx */ "./src/components/menu/menu.jsx");
/* harmony import */ var _tw_menu_label_jsx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./tw-menu-label.jsx */ "./src/components/menu-bar/tw-menu-label.jsx");
/* harmony import */ var _tw_theme_accent_jsx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./tw-theme-accent.jsx */ "./src/components/menu-bar/tw-theme-accent.jsx");
/* harmony import */ var _tw_theme_gui_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./tw-theme-gui.jsx */ "./src/components/menu-bar/tw-theme-gui.jsx");
/* harmony import */ var _dash_theme_font_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./dash-theme-font.jsx */ "./src/components/menu-bar/dash-theme-font.jsx");
/* harmony import */ var _tw_desktop_settings_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./tw-desktop-settings.jsx */ "./src/components/menu-bar/tw-desktop-settings.jsx");
/* harmony import */ var _menu_bar_css__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./menu-bar.css */ "./src/components/menu-bar/menu-bar.css");
/* harmony import */ var _settings_menu_css__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./settings-menu.css */ "./src/components/menu-bar/settings-menu.css");
/* harmony import */ var _dropdown_caret_svg__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./dropdown-caret.svg */ "./src/components/menu-bar/dropdown-caret.svg");
/* harmony import */ var _dropdown_caret_svg__WEBPACK_IMPORTED_MODULE_13___default = /*#__PURE__*/__webpack_require__.n(_dropdown_caret_svg__WEBPACK_IMPORTED_MODULE_13__);
/* harmony import */ var _icon_settings_svg__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./icon--settings.svg */ "./src/components/menu-bar/icon--settings.svg");
/* harmony import */ var _icon_settings_svg__WEBPACK_IMPORTED_MODULE_14___default = /*#__PURE__*/__webpack_require__.n(_icon_settings_svg__WEBPACK_IMPORTED_MODULE_14__);















const LazySettingsMenu = _ref => {
  let canChangeLanguage = _ref.canChangeLanguage,
    canChangeTheme = _ref.canChangeTheme,
    isRtl = _ref.isRtl,
    onClickDesktopSettings = _ref.onClickDesktopSettings,
    onRequestClose = _ref.onRequestClose,
    onRequestOpen = _ref.onRequestOpen,
    settingsMenuOpen = _ref.settingsMenuOpen;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_tw_menu_label_jsx__WEBPACK_IMPORTED_MODULE_6__["default"], {
    open: settingsMenuOpen,
    onOpen: onRequestOpen,
    onClose: onRequestClose
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    src: (_icon_settings_svg__WEBPACK_IMPORTED_MODULE_14___default()),
    draggable: false,
    width: 20,
    height: 20
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", {
    className: _settings_menu_css__WEBPACK_IMPORTED_MODULE_12__.dropdownLabel
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_2__.FormattedMessage, {
    defaultMessage: "Settings",
    id: "gui.menuBar.settings"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    src: (_dropdown_caret_svg__WEBPACK_IMPORTED_MODULE_13___default()),
    draggable: false,
    width: 8,
    height: 5
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_menu_bar_menu_jsx__WEBPACK_IMPORTED_MODULE_4__["default"], {
    className: _menu_bar_css__WEBPACK_IMPORTED_MODULE_11__.menuBarMenu,
    open: settingsMenuOpen,
    place: isRtl ? 'left' : 'right'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_menu_menu_jsx__WEBPACK_IMPORTED_MODULE_5__.MenuSection, null, canChangeLanguage && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_language_menu_jsx__WEBPACK_IMPORTED_MODULE_3__["default"], {
    onRequestCloseSettings: onRequestClose
  }), canChangeTheme && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_tw_theme_gui_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_tw_theme_accent_jsx__WEBPACK_IMPORTED_MODULE_7__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_dash_theme_font_jsx__WEBPACK_IMPORTED_MODULE_9__["default"], null)), onClickDesktopSettings && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_tw_desktop_settings_jsx__WEBPACK_IMPORTED_MODULE_10__["default"], {
    onClick: onClickDesktopSettings
  }))));
};
LazySettingsMenu.propTypes = {
  canChangeLanguage: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().bool),
  canChangeTheme: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().bool),
  isRtl: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().bool),
  onClickDesktopSettings: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().func),
  onRequestClose: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().func),
  onRequestOpen: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().func),
  settingsMenuOpen: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().bool)
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (LazySettingsMenu);

/***/ },

/***/ "./src/playground/studio/studio.jsx"
/*!******************************************!*\
  !*** ./src/playground/studio/studio.jsx ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! prop-types */ "./node_modules/prop-types/index.js");
/* harmony import */ var prop_types__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(prop_types__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _user_use_hash_id_jsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../user/use-hash-id.jsx */ "./src/playground/user/use-hash-id.jsx");
/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-redux */ "./node_modules/react-redux/es/index.js");
/* harmony import */ var react_intl__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react-intl */ "./node_modules/react-intl/lib/index.es.js");
/* harmony import */ var _lib_app_state_hoc_jsx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../lib/app-state-hoc.jsx */ "./src/lib/app-state-hoc.jsx");
/* harmony import */ var _app_target__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../app-target */ "./src/playground/app-target.js");
/* harmony import */ var _studio_css__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./studio.css */ "./src/playground/studio/studio.css");
/* harmony import */ var _components_spinner_spinner_jsx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../components/spinner/spinner.jsx */ "./src/components/spinner/spinner.jsx");
/* harmony import */ var _components_dash_comments_comments_jsx__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../components/dash-comments/comments.jsx */ "./src/components/dash-comments/comments.jsx");
/* harmony import */ var _render_interface_jsx__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../render-interface.jsx */ "./src/playground/render-interface.jsx");
/* harmony import */ var _components_button_button_jsx__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../components/button/button.jsx */ "./src/components/button/button.jsx");
/* harmony import */ var _components_forms_input_jsx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../components/forms/input.jsx */ "./src/components/forms/input.jsx");
/* harmony import */ var _components_forms_buffered_input_hoc_jsx__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../components/forms/buffered-input-hoc.jsx */ "./src/components/forms/buffered-input-hoc.jsx");
/* harmony import */ var _components_divider_divider_jsx__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../components/divider/divider.jsx */ "./src/components/divider/divider.jsx");
/* harmony import */ var _components_menu_bar_lazy_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../components/menu-bar/lazy-menu-bar.jsx */ "./src/components/menu-bar/lazy-menu-bar.jsx");
/* harmony import */ var _components_dash_framed_avatar_framed_avatar_jsx__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../components/dash-framed-avatar/framed-avatar.jsx */ "./src/components/dash-framed-avatar/framed-avatar.jsx");
/* harmony import */ var _lib_brand__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../lib/brand */ "./src/lib/brand.js");
/* harmony import */ var _lib_dash_api_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../lib/dash-api.js */ "./src/lib/dash-api.js");
/* harmony import */ var _lib_decorate_text_jsx__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../lib/decorate-text.jsx */ "./src/lib/decorate-text.jsx");
/* harmony import */ var _lib_themes_guiHelpers__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../lib/themes/guiHelpers */ "./src/lib/themes/guiHelpers.js");
/* harmony import */ var _lib_themes_themePersistance__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../lib/themes/themePersistance */ "./src/lib/themes/themePersistance.js");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != typeof t && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
;






















/* eslint-disable react/jsx-no-literals */

const theme = (0,_lib_themes_themePersistance__WEBPACK_IMPORTED_MODULE_21__.detectTheme)();
(0,_lib_themes_guiHelpers__WEBPACK_IMPORTED_MODULE_20__.applyGuiColors)(theme);
const BufferedInput = (0,_components_forms_buffered_input_hoc_jsx__WEBPACK_IMPORTED_MODULE_13__["default"])(_components_forms_input_jsx__WEBPACK_IMPORTED_MODULE_12__["default"]);
const messages = (0,react_intl__WEBPACK_IMPORTED_MODULE_4__.defineMessages)({
  title: {
    "id": "dash.studio.title",
    "defaultMessage": "{studio} ({projectsCount})"
  },
  hoverText: {
    "id": "tw.studioview.hoverText",
    "defaultMessage": "{title} by {author}"
  },
  confirmRemoveProject: {
    "id": "dash.studio.confirmRemoveProject",
    "defaultMessage": "Remove \"{name}\" from this studio?"
  },
  descriptionPlaceholder: {
    "id": "dash.studio.description.placeholder",
    "defaultMessage": "This studio has no description..."
  },
  descriptionInputPlaceholder: {
    "id": "dash.studio.description.inputPlaceholder",
    "defaultMessage": "What is this studio about?"
  }
});
const Studio = props => {
  const id = (0,_user_use_hash_id_jsx__WEBPACK_IMPORTED_MODULE_2__["default"])();
  const _useState = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState2 = _slicedToArray(_useState, 2),
    showComments = _useState2[0],
    setShowComments = _useState2[1];
  const _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(0),
    _useState4 = _slicedToArray(_useState3, 2),
    commentsCount = _useState4[0],
    setCommentsCount = _useState4[1];
  const openProjects = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => setShowComments(false), []);
  const openComments = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(() => setShowComments(true), []);
  const _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null),
    _useState6 = _slicedToArray(_useState5, 2),
    studioData = _useState6[0],
    setStudioData = _useState6[1];
  const _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)([]),
    _useState8 = _slicedToArray(_useState7, 2),
    projects = _useState8[0],
    setProjects = _useState8[1];
  const _useState9 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null),
    _useState0 = _slicedToArray(_useState9, 2),
    session = _useState0[0],
    setSession = _useState0[1];
  const _useState1 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState10 = _slicedToArray(_useState1, 2),
    editing = _useState10[0],
    setEditing = _useState10[1];
  const _useState11 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(''),
    _useState12 = _slicedToArray(_useState11, 2),
    editName = _useState12[0],
    setEditName = _useState12[1];
  const _useState13 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(''),
    _useState14 = _slicedToArray(_useState13, 2),
    editDescription = _useState14[0],
    setEditDescription = _useState14[1];
  const _useState15 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState16 = _slicedToArray(_useState15, 2),
    editAllowProjects = _useState16[0],
    setEditAllowProjects = _useState16[1];
  const _useState17 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(''),
    _useState18 = _slicedToArray(_useState17, 2),
    projectUrl = _useState18[0],
    setProjectUrl = _useState18[1];
  const _useState19 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState20 = _slicedToArray(_useState19, 2),
    addingProject = _useState20[0],
    setAddingProject = _useState20[1];
  const _useState21 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState22 = _slicedToArray(_useState21, 2),
    saving = _useState22[0],
    setSaving = _useState22[1];
  const _useState23 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState24 = _slicedToArray(_useState23, 2),
    uploading = _useState24[0],
    setUploading = _useState24[1];
  const _useState25 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null),
    _useState26 = _slicedToArray(_useState25, 2),
    actionError = _useState26[0],
    setActionError = _useState26[1];
  const _useState27 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)([]),
    _useState28 = _slicedToArray(_useState27, 2),
    removingProjectIds = _useState28[0],
    setRemovingProjectIds = _useState28[1];
  const _useState29 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(Date.now()),
    _useState30 = _slicedToArray(_useState29, 2),
    thumbnailCacheBuster = _useState30[0],
    setThumbnailCacheBuster = _useState30[1];
  const _useState31 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(40),
    _useState32 = _slicedToArray(_useState31, 2),
    limit = _useState32[0],
    _ = _useState32[1];
  const _useState33 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(0),
    _useState34 = _slicedToArray(_useState33, 2),
    offset = _useState34[0],
    setOffset = _useState34[1];
  const _useState35 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(true),
    _useState36 = _slicedToArray(_useState35, 2),
    hasMore = _useState36[0],
    setHasMore = _useState36[1];
  const _useState37 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState38 = _slicedToArray(_useState37, 2),
    loadMoreButtonDisabled = _useState38[0],
    setLoadMoreButtonDisabled = _useState38[1];
  const _useState39 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(true),
    _useState40 = _slicedToArray(_useState39, 2),
    loading = _useState40[0],
    setLoading = _useState40[1];
  const _useState41 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null),
    _useState42 = _slicedToArray(_useState41, 2),
    error = _useState42[0],
    setError = _useState42[1];
  const thumbnailInputRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const isOwner = studioData && String(session === null || session === void 0 ? void 0 : session.id) === String(studioData.owner.id);
  const fetchProjects = async function fetchProjects(currentOffset) {
    let replace = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    setLoadMoreButtonDisabled(true);
    try {
      const projectsRes = await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_18__.requestDashApi)("/studios/".concat(id, "/projects?limit=").concat(limit, "&offset=").concat(currentOffset), {
        credentials: 'include'
      });
      if (!projectsRes.ok) throw new Error('Failed to fetch projects');
      const projectsData = await projectsRes.json();
      if (!projectsData.ok) throw new Error(projectsData.error);
      setProjects(prevProjects => replace ? projectsData.projects : [...prevProjects, ...projectsData.projects]);
      setHasMore(projectsData.projects.length === limit);
    } catch (catchedError) {
      setError(catchedError.message);
    } finally {
      setLoading(false);
      setLoadMoreButtonDisabled(false);
    }
  };
  const handleSaveStudio = async event => {
    event.preventDefault();
    setSaving(true);
    setActionError(null);
    try {
      const response = await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_18__.requestDashApi)("/studios/".concat(id), {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: editName,
          description: editDescription,
          allowProjects: editAllowProjects
        }),
        credentials: 'include'
      });
      const data = await response.json();
      if (!data.ok) throw new Error(data.error || 'Failed to update studio');
      setStudioData(data.studio);
      setEditing(false);
      document.title = "".concat(props.intl.formatMessage(messages.title, {
        studio: data.studio.name,
        projectsCount: data.studio.projectsCount
      }), " - ").concat(_lib_brand__WEBPACK_IMPORTED_MODULE_17__.APP_NAME);
    } catch (saveError) {
      setActionError(saveError.message);
    } finally {
      setSaving(false);
    }
  };
  const handleUploadThumbnail = async event => {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    const formData = new FormData();
    formData.append('thumbnail', file);
    setUploading(true);
    setActionError(null);
    try {
      const response = await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_18__.requestDashApi)("/studios/".concat(id, "/upload-thumbnail"), {
        method: 'POST',
        body: formData,
        credentials: 'include'
      });
      const data = await response.json();
      if (!data.ok) throw new Error(data.error || 'Failed to upload studio thumbnail');
      setStudioData(previous => _objectSpread(_objectSpread({}, previous), {}, {
        thumbnailId: data.thumbnailId,
        updatedAt: new Date().toISOString()
      }));
      setThumbnailCacheBuster(Date.now());
    } catch (uploadError) {
      setActionError(uploadError.message);
    } finally {
      setUploading(false);
    }
  };
  const handleRemoveProject = async project => {
    // eslint-disable-next-line no-alert
    if (!window.confirm(props.intl.formatMessage(messages.confirmRemoveProject, {
      name: project.name
    }))) return;
    setRemovingProjectIds(previous => [...previous, project.id]);
    setActionError(null);
    try {
      const response = await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_18__.requestDashApi)("/studios/".concat(id, "/projects/").concat(project.id), {
        method: 'DELETE',
        credentials: 'include'
      });
      const data = await response.json();
      if (!data.ok) throw new Error(data.error || 'Failed to remove project');
      setProjects(previous => previous.filter(entry => entry.id !== project.id));
      setStudioData(previous => _objectSpread(_objectSpread({}, previous), {}, {
        projectsCount: Math.max(0, previous.projectsCount - 1),
        updatedAt: new Date().toISOString()
      }));
    } catch (removeError) {
      setActionError(removeError.message);
    } finally {
      setRemovingProjectIds(previous => previous.filter(idToRemove => idToRemove !== project.id));
    }
  };
  const handleAddProject = async event => {
    event.preventDefault();
    setAddingProject(true);
    setActionError(null);
    try {
      if (!session) {
        window.open('./login', '_self');
        return;
      }
      const projectId = Number(projectUrl.split('#')[1]);
      if (!projectId) throw new Error('Invalid project URL');
      const response = await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_18__.requestDashApi)("/studios/".concat(id, "/projects"), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          projectId
        }),
        credentials: 'include'
      });
      const data = await response.json();
      if (!response.ok || !data.ok) throw new Error(data.error || 'Failed to add project');
      setProjectUrl('');
      setStudioData(previous => _objectSpread(_objectSpread({}, previous), {}, {
        projectsCount: previous.projectsCount + 1,
        updatedAt: new Date().toISOString()
      }));
      setProjects([]);
      setOffset(0);
      await fetchProjects(0, true);
    } catch (addError) {
      setActionError(addError.message);
    } finally {
      setAddingProject(false);
    }
  };
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    setShowComments(new URLSearchParams(window.location.search).get('tab') === 'comments');
    setProjects([]);
    setHasMore(true);
    setOffset(0);
    setError(null);
    document.title = "".concat(props.intl.formatMessage(messages.title, {
      studio: 'Studio',
      projectsCount: '?'
    }), " - ").concat(_lib_brand__WEBPACK_IMPORTED_MODULE_17__.APP_NAME);
    setLoading(true);
    const fetchData = async () => {
      setSession(await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_18__["default"])());
      const studioReq = await (0,_lib_dash_api_js__WEBPACK_IMPORTED_MODULE_18__.requestDashApi)("/studios/".concat(id));
      if (!studioReq.ok) {
        setError('Failed to fetch studio data');
        setLoading(false);
        return;
      }
      const studio = await studioReq.json();
      if (!studio.ok) {
        setError(studio.error);
        setLoading(false);
        return;
      }
      document.title = "".concat(props.intl.formatMessage(messages.title, {
        studio: studio.studio.name,
        projectsCount: studio.studio.projectsCount
      }), " - ").concat(_lib_brand__WEBPACK_IMPORTED_MODULE_17__.APP_NAME);
      setStudioData(studio.studio);
      setCommentsCount(studio.studio.commentsCount || 0);
      setEditName(studio.studio.name);
      setEditDescription(studio.studio.description || '');
      setEditAllowProjects(!!studio.studio.allowProjects);
      await fetchProjects(0);
      setLoading(false);
    };
    fetchData();
  }, [id]);
  if (loading) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_menu_bar_lazy_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_15__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
      className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.spinner
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_spinner_spinner_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], {
      level: 'primary',
      showLazyMessages: true,
      large: true
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_render_interface_jsx__WEBPACK_IMPORTED_MODULE_10__.Footer, null));
  }
  if (error) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_menu_bar_lazy_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_15__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", null, "Error: ", error), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_render_interface_jsx__WEBPACK_IMPORTED_MODULE_10__.Footer, null));
  }
  if (!studioData || !projects) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_menu_bar_lazy_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_15__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", null, "Failed to load studio data"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_render_interface_jsx__WEBPACK_IMPORTED_MODULE_10__.Footer, null));
  }
  const createdAt = studioData.createdAt ? new Date(studioData.createdAt) : null;
  const lastUpdated = studioData.updatedAt ? new Date(studioData.updatedAt) : null;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_menu_bar_lazy_menu_bar_jsx__WEBPACK_IMPORTED_MODULE_15__["default"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.container,
    dir: props.isRtl ? 'rtl' : 'ltr'
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.studioWrapper
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.section
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.studioHeader
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.studioThumbnail,
    src: "https://api.dashblocks.org/studios/thumbnails/".concat(studioData.thumbnailId || studioData.id, "?t=").concat(thumbnailCacheBuster),
    alt: ""
  }), isOwner && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("input", {
    ref: thumbnailInputRef,
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.hiddenInput,
    type: "file",
    accept: "image/png,image/jpeg,image/gif,image/webp"
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onChange: handleUploadThumbnail
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_button_button_jsx__WEBPACK_IMPORTED_MODULE_11__["default"], {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.thumbnailButton,
    disabled: uploading
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onClick: () => thumbnailInputRef.current.click()
  }, uploading ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    defaultMessage: "Uploading thumbnail...",
    id: "dash.studio.uploadingThumbnail"
  }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    defaultMessage: "Change thumbnail",
    id: "dash.studio.changeThumbnail"
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.studioDetails
  }, editing ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("form", {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.editForm
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onSubmit: handleSaveStudio
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("label", {
    htmlFor: "studio-name"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    defaultMessage: "Studio name",
    id: "dash.studio.name"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_forms_input_jsx__WEBPACK_IMPORTED_MODULE_12__["default"], {
    id: "studio-name",
    maxLength: "100",
    required: true,
    value: editName
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onChange: event => setEditName(event.target.value)
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("label", {
    htmlFor: "studio-description"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    defaultMessage: "Description",
    id: "dash.studio.description"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(BufferedInput, {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.descriptionField,
    id: "studio-description",
    multiline: true,
    maxLength: "1000",
    rows: "5",
    placeholder: props.intl.formatMessage(messages.descriptionInputPlaceholder),
    value: editDescription,
    onSubmit: setEditDescription,
    disabled: saving
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("label", {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.checkboxLabel
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("input", {
    type: "checkbox",
    checked: editAllowProjects
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onChange: event => setEditAllowProjects(event.target.checked)
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    defaultMessage: "Anyone can add projects",
    id: "dash.studio.allowProjects"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.editActions
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_button_button_jsx__WEBPACK_IMPORTED_MODULE_11__["default"], {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.button,
    disabled: saving
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onClick: handleSaveStudio
  }, saving ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    defaultMessage: "Saving...",
    id: "dash.studio.saving"
  }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    defaultMessage: "Save changes",
    id: "dash.studio.saveChanges"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_button_button_jsx__WEBPACK_IMPORTED_MODULE_11__["default"], {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.button,
    disabled: saving
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onClick: () => {
      setEditName(studioData.name);
      setEditDescription(studioData.description || '');
      setEditAllowProjects(!!studioData.allowProjects);
      setEditing(false);
    }
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    defaultMessage: "Cancel",
    id: "dash.studio.cancel"
  })))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.titleRow
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("h2", null, studioData.name), isOwner && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_button_button_jsx__WEBPACK_IMPORTED_MODULE_11__["default"], {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.button
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onClick: () => setEditing(true)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    defaultMessage: "Edit studio",
    id: "dash.studio.edit"
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.studioMeta
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("a", {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.ownerLink,
    href: "user#".concat(studioData.owner.id)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_dash_framed_avatar_framed_avatar_jsx__WEBPACK_IMPORTED_MODULE_16__["default"], {
    avatarSrc: "https://api.dashblocks.org/users/avatars/".concat(studioData.owner.profile.avatarId),
    avatarClassName: _studio_css__WEBPACK_IMPORTED_MODULE_7__.thumbnail,
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.avatar,
    frameId: studioData.owner.profile.avatarFrame
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", null, studioData.owner.username)), createdAt && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    defaultMessage: "Created {date}",
    id: "dash.studio.createdAt",
    values: {
      date: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedDate, {
        value: createdAt,
        year: "numeric",
        month: "long",
        day: "numeric"
      })
    }
  })), lastUpdated && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("span", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    defaultMessage: "Last updated {date}",
    id: "dash.studio.lastUpdated",
    values: {
      date: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedDate, {
        value: lastUpdated,
        year: "numeric",
        month: "long",
        day: "numeric"
      })
    }
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.description
  }, studioData.description ? (0,_lib_decorate_text_jsx__WEBPACK_IMPORTED_MODULE_19__["default"])(studioData.description, true) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("i", null, props.intl.formatMessage(messages.descriptionPlaceholder)))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("main", {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.studioMain
  }, actionError && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.actionError
  }, actionError), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.tabs
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    "aria-pressed": !showComments,
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.projectsTab,
    type: "button",
    onClick: openProjects
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    defaultMessage: "Projects ({count})",
    id: "dash.studio.tabs.projects",
    values: {
      count: studioData.projectsCount
    }
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("button", {
    "aria-pressed": showComments,
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.projectsTab,
    type: "button",
    onClick: openComments
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    id: "dash.comments.title",
    defaultMessage: "Comments ({count})",
    values: {
      count: commentsCount
    }
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_divider_divider_jsx__WEBPACK_IMPORTED_MODULE_14__["default"], {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.divider
  }), showComments ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_dash_comments_comments_jsx__WEBPACK_IMPORTED_MODULE_9__["default"], {
    key: studioData.id,
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.studioMain,
    headerClassName: _studio_css__WEBPACK_IMPORTED_MODULE_7__.commentsHeader,
    scope: "studios",
    session: session,
    targetId: String(studioData.id),
    onTotalChange: setCommentsCount
  }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, (isOwner || studioData.allowProjects) && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("form", {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.addProjectForm
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onSubmit: handleAddProject
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_forms_input_jsx__WEBPACK_IMPORTED_MODULE_12__["default"], {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.addProjectInput,
    type: "text",
    required: true,
    value: projectUrl
    // Do not translate
    ,
    placeholder: "https://dashblocks.org/#xxxx",
    disabled: addingProject
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onChange: event => setProjectUrl(event.target.value)
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_button_button_jsx__WEBPACK_IMPORTED_MODULE_11__["default"], {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.button
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onClick: handleAddProject,
    disabled: addingProject
  }, addingProject ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    defaultMessage: "Adding project...",
    id: "dash.studio.addingProject"
  }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    defaultMessage: "Add project",
    id: "dash.studio.addProject"
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.projectGrid
  }, projects.length > 0 ? projects.map(project => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    key: project.id,
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.projectCard,
    title: props.intl.formatMessage(messages.hoverText, {
      author: project.author.username,
      title: project.name
    })
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.thumbWrapper
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("img", {
    draggable: false,
    src: "https://api.dashblocks.org/projects/thumbnails/".concat(project.thumbnailId || 1),
    alt: project.id
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onClick: () => window.open("./#".concat(project.id), '_blank')
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("div", {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.projectInfo
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("h4", {
    // eslint-disable-next-line react/jsx-no-bind
    onClick: () => window.open("./#".concat(project.id), '_blank')
  }, project.name), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    defaultMessage: "by {author}",
    id: "tw.studioview.authorAttribution",
    values: {
      author: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement("a", {
        href: "user#".concat(project.author.id),
        target: "_blank",
        rel: "noreferrer"
      }, project.author.username)
    }
  })), (isOwner || String(session === null || session === void 0 ? void 0 : session.id) === String(project.author.id)) && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_button_button_jsx__WEBPACK_IMPORTED_MODULE_11__["default"], {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.removeProjectButton,
    disabled: removingProjectIds.includes(project.id)
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onClick: () => handleRemoveProject(project)
  }, removingProjectIds.includes(project.id) ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    defaultMessage: "Removing...",
    id: "dash.studio.removingProject"
  }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    defaultMessage: "Remove",
    id: "dash.studio.removeProject"
  }))))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    defaultMessage: "This studio has no projects",
    id: "dash.studio.projects.placeholder"
  }), hasMore && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_button_button_jsx__WEBPACK_IMPORTED_MODULE_11__["default"], {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.loadMoreButton,
    disabled: loadMoreButtonDisabled
    // eslint-disable-next-line react/jsx-no-bind
    ,
    onClick: () => {
      const newOffset = offset + limit;
      setOffset(newOffset);
      fetchProjects(newOffset);
    }
  }, loadMoreButtonDisabled ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_components_spinner_spinner_jsx__WEBPACK_IMPORTED_MODULE_8__["default"], {
    className: _studio_css__WEBPACK_IMPORTED_MODULE_7__.spinner,
    small: true
  }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(react_intl__WEBPACK_IMPORTED_MODULE_4__.FormattedMessage, {
    defaultMessage: "Load more",
    id: "dash.messages.loadMore"
  }))))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(_render_interface_jsx__WEBPACK_IMPORTED_MODULE_10__.Footer, null)));
};
Studio.propTypes = {
  intl: react_intl__WEBPACK_IMPORTED_MODULE_4__.intlShape,
  isRtl: (prop_types__WEBPACK_IMPORTED_MODULE_0___default().bool)
};
const mapStateToProps = state => ({
  isRtl: state.locales.isRtl
});
const mapDispatchToProps = () => ({});
const ConnectedStudio = (0,react_intl__WEBPACK_IMPORTED_MODULE_4__.injectIntl)((0,react_redux__WEBPACK_IMPORTED_MODULE_3__.connect)(mapStateToProps, mapDispatchToProps)(Studio));
const WrappedStudio = (0,_lib_app_state_hoc_jsx__WEBPACK_IMPORTED_MODULE_5__["default"])(ConnectedStudio);
(0,_app_target__WEBPACK_IMPORTED_MODULE_6__["default"])(/*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1__.createElement(WrappedStudio, null));

/***/ },

/***/ "./src/playground/user/use-hash-id.jsx"
/*!*********************************************!*\
  !*** ./src/playground/user/use-hash-id.jsx ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
;
const getHashId = () => window.location.hash.replace(/^#/, '');
const useHashId = () => {
  const _useState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(getHashId()),
    _useState2 = _slicedToArray(_useState, 2),
    id = _useState2[0],
    setId = _useState2[1];
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const handleHashChange = () => {
      setId(getHashId());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);
  return id;
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (useHashId);

/***/ },

/***/ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/playground/studio/studio.css"
/*!*****************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/playground/studio/studio.css ***!
  \*****************************************************************************************************************************************************************************************************/
(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "action-error": () => (/* binding */ _13),
/* harmony export */   actionError: () => (/* binding */ actionError),
/* harmony export */   "add-project-form": () => (/* binding */ _f),
/* harmony export */   "add-project-input": () => (/* binding */ _10),
/* harmony export */   addProjectForm: () => (/* binding */ addProjectForm),
/* harmony export */   addProjectInput: () => (/* binding */ addProjectInput),
/* harmony export */   avatar: () => (/* binding */ avatar),
/* harmony export */   button: () => (/* binding */ button),
/* harmony export */   "checkbox-label": () => (/* binding */ _11),
/* harmony export */   checkboxLabel: () => (/* binding */ checkboxLabel),
/* harmony export */   "comments-header": () => (/* binding */ _19),
/* harmony export */   commentsHeader: () => (/* binding */ commentsHeader),
/* harmony export */   container: () => (/* binding */ container),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   description: () => (/* binding */ description),
/* harmony export */   "description-field": () => (/* binding */ _b),
/* harmony export */   descriptionField: () => (/* binding */ descriptionField),
/* harmony export */   divider: () => (/* binding */ divider),
/* harmony export */   "edit-actions": () => (/* binding */ _9),
/* harmony export */   "edit-form": () => (/* binding */ _e),
/* harmony export */   editActions: () => (/* binding */ editActions),
/* harmony export */   editForm: () => (/* binding */ editForm),
/* harmony export */   "hidden-input": () => (/* binding */ _4),
/* harmony export */   hiddenInput: () => (/* binding */ hiddenInput),
/* harmony export */   "load-more-button": () => (/* binding */ _18),
/* harmony export */   loadMoreButton: () => (/* binding */ loadMoreButton),
/* harmony export */   "owner-link": () => (/* binding */ _a),
/* harmony export */   ownerLink: () => (/* binding */ ownerLink),
/* harmony export */   "project-card": () => (/* binding */ _15),
/* harmony export */   "project-grid": () => (/* binding */ _14),
/* harmony export */   "project-info": () => (/* binding */ _17),
/* harmony export */   projectCard: () => (/* binding */ projectCard),
/* harmony export */   projectGrid: () => (/* binding */ projectGrid),
/* harmony export */   projectInfo: () => (/* binding */ projectInfo),
/* harmony export */   "projects-tab": () => (/* binding */ _d),
/* harmony export */   projectsTab: () => (/* binding */ projectsTab),
/* harmony export */   "remove-project-button": () => (/* binding */ _12),
/* harmony export */   removeProjectButton: () => (/* binding */ removeProjectButton),
/* harmony export */   section: () => (/* binding */ section),
/* harmony export */   spinner: () => (/* binding */ spinner),
/* harmony export */   "studio-details": () => (/* binding */ _6),
/* harmony export */   "studio-header": () => (/* binding */ _2),
/* harmony export */   "studio-main": () => (/* binding */ _c),
/* harmony export */   "studio-meta": () => (/* binding */ _8),
/* harmony export */   "studio-thumbnail": () => (/* binding */ _3),
/* harmony export */   "studio-wrapper": () => (/* binding */ _1),
/* harmony export */   studioDetails: () => (/* binding */ studioDetails),
/* harmony export */   studioHeader: () => (/* binding */ studioHeader),
/* harmony export */   studioMain: () => (/* binding */ studioMain),
/* harmony export */   studioMeta: () => (/* binding */ studioMeta),
/* harmony export */   studioThumbnail: () => (/* binding */ studioThumbnail),
/* harmony export */   studioWrapper: () => (/* binding */ studioWrapper),
/* harmony export */   tabs: () => (/* binding */ tabs),
/* harmony export */   "thumb-wrapper": () => (/* binding */ _16),
/* harmony export */   thumbWrapper: () => (/* binding */ thumbWrapper),
/* harmony export */   thumbnail: () => (/* binding */ thumbnail),
/* harmony export */   "thumbnail-button": () => (/* binding */ _5),
/* harmony export */   thumbnailButton: () => (/* binding */ thumbnailButton),
/* harmony export */   "title-row": () => (/* binding */ _7),
/* harmony export */   titleRow: () => (/* binding */ titleRow)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/sourceMaps.js */ "./node_modules/css-loader/dist/runtime/sourceMaps.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ "./node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `/* overridden by src/lib/themes/guiHelpers.js */

/* make sure to keep these in sync with other constants,
e.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */

/* layout contants from \`layout-constants.js\` */

/*
    Contains constants for the z-index values of elements that are part of the global stack context.
    In other words, z-index values that are "inside" a component are not added here.
    This prevents conflicts between identical z-index values in different components.
*/

/* Toolbox z-index: 40; set in scratch-blocks */

/* tooltips should go over add buttons if they overlap */

/* monitors go over add buttons */

/* "ask" block text input goes above monitors */

/* menu-bar should go over monitors, alerts and tutorials */

/* behind menu-bar */

/* Block drag z-index: 1000; default 50 is overriden in blocks.css */

/* so it is draggable into other panes */

/* behind modals */

/* behind modals */

/* in most interfaces, the context menu is always on top */

/* Base styles used by Scratch https://github.com/LLK/scratch-www/blob/develop/src/main.scss */

h1,
h2,
h3,
h4,
h5,
p {
    margin: 0;
    padding: 0;
    border: 0;
}

h1,
h2,
h3,
h4,
h5 {
    font-weight: bold;
    line-height: 1.7em;
}

h1 {
    font-weight: 2.5rem;
}

h2 {
    font-weight: 2rem;
}

h3 {
    font-size: 1.4rem;
}

h4 {
    font-size: 1rem;
}

a {
    color: var(--link-color);
    cursor: pointer;
    text-decoration: underline;
}

* {
    box-sizing: border-box;
}

body {
    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
    margin: 0px;
}

.studio_container_kyv9b {
    position: absolute;
    left: 0;
    width: 100%;
    max-width: 100%;
    background: var(--page-background);
    color: var(--page-foreground);
}

.studio_studio-wrapper_EQxjI {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    background: var(--ui-primary);
    margin: 0px;
    padding: 0.5rem;
    width: 100%;
}

.studio_section_Zzf2L {
    display: grid;
    grid-template-columns: 19rem minmax(0, 1fr);
    align-items: start;
    gap: 2rem;
    width: 100%;
    max-width: 1240px;
    background: var(--ui-white);
    margin: 0px;
    padding: 2rem;
    border-radius: 0.5rem;
    border: 0.0625rem solid var(--ui-black-transparent);
}

.studio_divider_BpsmA {
    border-bottom: 1px dashed var(--ui-black-transparent);
    transform: scaleX(1.05);
    margin-top: 0.75rem;
    margin-bottom: 0.75rem;
}

.studio_studio-header_XTkNP {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
    min-width: 0;
}

.studio_studio-thumbnail_Z1uMs {
    display: block;
    width: 300px;
    height: 195px;
    object-fit: cover;
    background: #f3f4f6;
    border: 1px solid var(--ui-black-transparent);
    border-radius: 4px;
}

.studio_hidden-input_QODyZ {
    display: none;
}

.studio_thumbnail-button_z34Wy {
    padding: 0 !important;
    min-height: 2rem;
    color: var(--link-color);
    background: transparent;
}

.studio_studio-details_cgKUy {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
    width: 100%;
}

.studio_title-row_koX64,
.studio_studio-meta_HsftA,
.studio_edit-actions_JbZ4O {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.75rem;
}

.studio_title-row_koX64 {
    align-items: flex-start;
    flex-direction: column;
    gap: 0.25rem;
}

.studio_title-row_koX64 h2 {
    overflow-wrap: anywhere;
    line-height: 1.2;
}

.studio_studio-meta_HsftA {
    align-items: flex-start;
    flex-direction: column;
    gap: 0.5rem;
    margin-top: 0;
    color: #4b5563;
    font-size: 0.875rem;
}

.studio_owner-link_yRRiA {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: 600;
}

.studio_owner-link_yRRiA .studio_avatar_owCpi {
    width: 2rem;
    height: 2rem;
}

.studio_owner-link_yRRiA .studio_thumbnail_NBeza {
    border-radius: calc(0.5rem / 2);
    box-shadow: 0 0 0 1px var(--ui-black-transparent);
}

.studio_description_JyhGu {
    width: 100%;
    max-height: 22rem;
    overflow-y: auto;
    padding: 0.75rem;
    border: 1px solid var(--ui-black-transparent);
    border-radius: 4px;
    background: var(--input-background);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    font-size: 0.875rem;
}

.studio_description-field_ZDcc9 {
    width: 100% !important;
    min-height: 5rem !important;
    resize: vertical !important;
    white-space: pre-wrap !important;
    word-wrap: break-word !important;
    border: 0.0625rem dashed var(--ui-black-transparent) !important;
    border-radius: 0.5rem !important;
    background-color: var(--project-title-inactive) !important;
    background-clip: padding-box;
    padding: 0.5rem !important;
}

.studio_description-field_ZDcc9 {
    color: var(--text-primary) !important;
    font-weight: bold !important;
    font-size: .8rem !important;
}

.studio_description-field_ZDcc9::-ms-input-placeholder {
    color: var(--text-primary) !important;
    opacity: 0.8 !important;
    font-weight: normal !important;
    font-size: .8rem !important;
    font-style: italic !important;
}

.studio_description-field_ZDcc9::placeholder {
    color: var(--text-primary) !important;
    opacity: 0.8 !important;
    font-weight: normal !important;
    font-size: .8rem !important;
    font-style: italic !important;
}

.studio_description-field_ZDcc9:hover {
    background-color: var(--project-title-hover) !important;
    border-color: var(--ui-black-transparent) !important; /* dont use hover border from custom input */
}

.studio_studio-main_jDkVp {
    min-width: 0;
}

.studio_projects-tab_ZQ2P5 {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.75rem;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid var(--ui-black-transparent);
    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
    padding: 0.75rem 0.75rem;
    background: var(--looks-secondary);
    color: var(--ui-white);
    border: 1px solid var(--looks-secondary);
    border-radius: 2rem;
    font-weight: 600;
    font-size: 0.85rem;
    width: -webkit-fit-content;
    width: -moz-fit-content;
    width: fit-content;
}

.studio_projects-tab_ZQ2P5 h2 {
    font-size: 1rem;

}

.studio_edit-form_B17Yz {
    display: grid;
    gap: 0.5rem;
    width: 100%;
}

.studio_edit-form_B17Yz > input,
.studio_edit-form_B17Yz > textarea {
    width: 100%;
}

.studio_add-project-form_UQwSd {
    display: flex;
    align-items: stretch;
    gap: 0.5rem;
    width: 100%;
}

.studio_add-project-input_cHbRR {
    flex: 1;
    min-width: 0;
}

.studio_add-project-form_UQwSd .studio_button_IQTyk {
    flex-shrink: 0;
}

.studio_checkbox-label_TJILu {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.studio_remove-project-button_pwdtq {
    min-height: 2.5rem;
    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
    padding: 0.75rem 1rem;
    background: var(--looks-secondary);
    color: var(--ui-white);
    border: 1px solid var(--looks-secondary);
    font-weight: 600;
    font-size: 0.85rem;
    width: -webkit-fit-content;
    width: -moz-fit-content;
    width: fit-content;
}

.studio_button_IQTyk {
    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
    padding: 0.75rem 1rem;
    background: var(--looks-secondary);
    color: var(--ui-white);
    border: 1px solid var(--looks-secondary);
    font-weight: 600;
    font-size: 0.85rem;
    width: -webkit-fit-content;
    width: -moz-fit-content;
    width: fit-content;
}

.studio_action-error_Vtrb6 {
    margin-bottom: 0.5rem;
    color: #b3311c;
}

.studio_spinner_XgVsZ {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 10vh;
}

.studio_project-grid_kSoxr {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.5rem;
    width: 100%; 
    padding-top: 0.5rem;
}

.studio_project-card_U0WcE {
    border: 0.0625rem solid var(--ui-black-transparent);
    border-radius: 0.5rem;
    overflow: hidden;
    cursor: pointer;
    background-color: var(--ui-secondary);
    width: 100%; 
    min-height: 12rem;
}

.studio_thumb-wrapper_dg71g img {
    aspect-ratio: 4 / 3;
    width: 100%;
    background: #f3f4f6;
}

.studio_project-info_hOqFA {
    padding: 0.75rem;
}

.studio_project-info_hOqFA h4 {
    margin: 0 0 0.5rem 0;
}

.studio_project-info_hOqFA p {
    font-size: 0.85rem;
    color: #4b5563;
    margin: 0;
}

.studio_load-more-button_HHkFc {
    font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
    padding: 0.75rem 1rem;
    background: var(--looks-secondary);
    color: var(--ui-white);
    border: 1px solid var(--looks-secondary);
    font-weight: 600;
    font-size: 0.85rem;
    cursor: pointer;
    border-radius: 0.25rem;
    grid-column: 1 / -1; 
    width: 100%;
    display: block;
    justify-content: center;
}

@media (max-width: 900px) {
    .studio_section_Zzf2L {
        grid-template-columns: 200px minmax(0, 1fr);
        gap: 0.5rem;
        padding: 0.5rem;
    }

    .studio_project-grid_kSoxr {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media (max-width: 640px) {
    .studio_section_Zzf2L {
        grid-template-columns: minmax(0, 1fr);
    }

    .studio_studio-header_XTkNP {
        display: grid;
        grid-template-columns: 200px minmax(0, 1fr);
        align-items: start;
        width: 100%;
    }

    .studio_studio-details_cgKUy {
        grid-column: 1 / -1;
    }

    .studio_project-grid_kSoxr {
        grid-template-columns: minmax(0, 1fr);
    }
}

.studio_tabs_YZ8JO,
.studio_comments-header_OHLAz {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem;
}

.studio_comments-header_OHLAz {
    justify-content: space-between;
}

.studio_tabs_YZ8JO .studio_projects-tab_ZQ2P5 {
    cursor: pointer;
    font-size: 1rem;
}

.studio_projects-tab_ZQ2P5[aria-pressed="false"] {
    background: var(--ui-tertiary);
    color: var(--text-primary);
    border-color: var(--ui-black-transparent);
}

.studio_projects-tab_ZQ2P5:focus-visible {
    outline: 2px solid var(--looks-secondary);
    outline-offset: 2px;
}
`, "",{"version":3,"sources":["webpack://./src/playground/studio/studio.css"],"names":[],"mappings":"AAAA,+CAA+C;;AAE/C;sDACsD;;AAEtD,+CAA+C;;AAE/C;;;;CAIC;;AAED,+CAA+C;;AAE/C,wDAAwD;;AAExD,iCAAiC;;AAEjC,+CAA+C;;AAE/C,2DAA2D;;AAE3D,oBAAoB;;AAEpB,oEAAoE;;AAEpE,wCAAwC;;AAExC,kBAAkB;;AAElB,kBAAkB;;AAElB,0DAA0D;;AAE1D,8FAA8F;;AAE9F;;;;;;IAMI,SAAS;IACT,UAAU;IACV,SAAS;AACb;;AAEA;;;;;IAKI,iBAAiB;IACjB,kBAAkB;AACtB;;AAEA;IACI,mBAAmB;AACvB;;AAEA;IACI,iBAAiB;AACrB;;AAEA;IACI,iBAAiB;AACrB;;AAEA;IACI,eAAe;AACnB;;AAEA;IACI,wBAAwB;IACxB,eAAe;IACf,0BAA0B;AAC9B;;AAEA;IACI,sBAAsB;AAC1B;;AAEA;IACI,2DAA2D;IAC3D,WAAW;AACf;;AAEA;IACI,kBAAkB;IAClB,OAAO;IACP,WAAW;IACX,eAAe;IACf,kCAAkC;IAClC,6BAA6B;AACjC;;AAEA;IACI,aAAa;IACb,sBAAsB;IACtB,mBAAmB;IACnB,WAAW;IACX,6BAA6B;IAC7B,WAAW;IACX,eAAe;IACf,WAAW;AACf;;AAEA;IACI,aAAa;IACb,2CAA2C;IAC3C,kBAAkB;IAClB,SAAS;IACT,WAAW;IACX,iBAAiB;IACjB,2BAA2B;IAC3B,WAAW;IACX,aAAa;IACb,qBAAqB;IACrB,mDAAmD;AACvD;;AAEA;IACI,qDAAqD;IACrD,uBAAuB;IACvB,mBAAmB;IACnB,sBAAsB;AAC1B;;AAEA;IACI,aAAa;IACb,sBAAsB;IACtB,uBAAuB;IACvB,YAAY;IACZ,YAAY;AAChB;;AAEA;IACI,cAAc;IACd,YAAY;IACZ,aAAa;IACb,iBAAiB;IACjB,mBAAmB;IACnB,6CAA6C;IAC7C,kBAAkB;AACtB;;AAEA;IACI,aAAa;AACjB;;AAEA;IACI,qBAAqB;IACrB,gBAAgB;IAChB,wBAAwB;IACxB,uBAAuB;AAC3B;;AAEA;IACI,aAAa;IACb,sBAAsB;IACtB,uBAAuB;IACvB,YAAY;IACZ,WAAW;AACf;;AAEA;;;IAGI,aAAa;IACb,mBAAmB;IACnB,eAAe;IACf,YAAY;AAChB;;AAEA;IACI,uBAAuB;IACvB,sBAAsB;IACtB,YAAY;AAChB;;AAEA;IACI,uBAAuB;IACvB,gBAAgB;AACpB;;AAEA;IACI,uBAAuB;IACvB,sBAAsB;IACtB,WAAW;IACX,aAAa;IACb,cAAc;IACd,mBAAmB;AACvB;;AAEA;IACI,oBAAoB;IACpB,mBAAmB;IACnB,WAAW;IACX,gBAAgB;AACpB;;AAEA;IACI,WAAW;IACX,YAAY;AAChB;;AAEA;IACI,+BAA+B;IAC/B,iDAAiD;AACrD;;AAEA;IACI,WAAW;IACX,iBAAiB;IACjB,gBAAgB;IAChB,gBAAgB;IAChB,6CAA6C;IAC7C,kBAAkB;IAClB,mCAAmC;IACnC,qBAAqB;IACrB,uBAAuB;IACvB,mBAAmB;AACvB;;AAEA;IACI,sBAAsB;IACtB,2BAA2B;IAC3B,2BAA2B;IAC3B,gCAAgC;IAChC,gCAAgC;IAChC,+DAA+D;IAC/D,gCAAgC;IAChC,0DAA0D;IAC1D,4BAA4B;IAC5B,0BAA0B;AAC9B;;AAEA;IACI,qCAAqC;IACrC,4BAA4B;IAC5B,2BAA2B;AAC/B;;AAEA;IACI,qCAAqC;IACrC,uBAAuB;IACvB,8BAA8B;IAC9B,2BAA2B;IAC3B,6BAA6B;AACjC;;AAEA;IACI,qCAAqC;IACrC,uBAAuB;IACvB,8BAA8B;IAC9B,2BAA2B;IAC3B,6BAA6B;AACjC;;AAEA;IACI,uDAAuD;IACvD,oDAAoD,EAAE,4CAA4C;AACtG;;AAEA;IACI,YAAY;AAChB;;AAEA;IACI,aAAa;IACb,qBAAqB;IACrB,8BAA8B;IAC9B,YAAY;IACZ,uBAAuB;IACvB,oDAAoD;IACpD,2DAA2D;IAC3D,wBAAwB;IACxB,kCAAkC;IAClC,sBAAsB;IACtB,wCAAwC;IACxC,mBAAmB;IACnB,gBAAgB;IAChB,kBAAkB;IAClB,0BAA0B;IAC1B,uBAAuB;IACvB,kBAAkB;AACtB;;AAEA;IACI,eAAe;;AAEnB;;AAEA;IACI,aAAa;IACb,WAAW;IACX,WAAW;AACf;;AAEA;;IAEI,WAAW;AACf;;AAEA;IACI,aAAa;IACb,oBAAoB;IACpB,WAAW;IACX,WAAW;AACf;;AAEA;IACI,OAAO;IACP,YAAY;AAChB;;AAEA;IACI,cAAc;AAClB;;AAEA;IACI,aAAa;IACb,mBAAmB;IACnB,WAAW;AACf;;AAEA;IACI,kBAAkB;IAClB,2DAA2D;IAC3D,qBAAqB;IACrB,kCAAkC;IAClC,sBAAsB;IACtB,wCAAwC;IACxC,gBAAgB;IAChB,kBAAkB;IAClB,0BAA0B;IAC1B,uBAAuB;IACvB,kBAAkB;AACtB;;AAEA;IACI,2DAA2D;IAC3D,qBAAqB;IACrB,kCAAkC;IAClC,sBAAsB;IACtB,wCAAwC;IACxC,gBAAgB;IAChB,kBAAkB;IAClB,0BAA0B;IAC1B,uBAAuB;IACvB,kBAAkB;AACtB;;AAEA;IACI,qBAAqB;IACrB,cAAc;AAClB;;AAEA;IACI,aAAa;IACb,uBAAuB;IACvB,mBAAmB;IACnB,YAAY;AAChB;;AAEA;IACI,aAAa;IACb,gDAAgD;IAChD,WAAW;IACX,WAAW;IACX,mBAAmB;AACvB;;AAEA;IACI,mDAAmD;IACnD,qBAAqB;IACrB,gBAAgB;IAChB,eAAe;IACf,qCAAqC;IACrC,WAAW;IACX,iBAAiB;AACrB;;AAEA;IACI,mBAAmB;IACnB,WAAW;IACX,mBAAmB;AACvB;;AAEA;IACI,gBAAgB;AACpB;;AAEA;IACI,oBAAoB;AACxB;;AAEA;IACI,kBAAkB;IAClB,cAAc;IACd,SAAS;AACb;;AAEA;IACI,2DAA2D;IAC3D,qBAAqB;IACrB,kCAAkC;IAClC,sBAAsB;IACtB,wCAAwC;IACxC,gBAAgB;IAChB,kBAAkB;IAClB,eAAe;IACf,sBAAsB;IACtB,mBAAmB;IACnB,WAAW;IACX,cAAc;IACd,uBAAuB;AAC3B;;AAEA;IACI;QACI,2CAA2C;QAC3C,WAAW;QACX,eAAe;IACnB;;IAEA;QACI,gDAAgD;IACpD;AACJ;;AAEA;IACI;QACI,qCAAqC;IACzC;;IAEA;QACI,aAAa;QACb,2CAA2C;QAC3C,kBAAkB;QAClB,WAAW;IACf;;IAEA;QACI,mBAAmB;IACvB;;IAEA;QACI,qCAAqC;IACzC;AACJ;;AAEA;;IAEI,aAAa;IACb,eAAe;IACf,mBAAmB;IACnB,YAAY;AAChB;;AAEA;IACI,8BAA8B;AAClC;;AAEA;IACI,eAAe;IACf,eAAe;AACnB;;AAEA;IACI,8BAA8B;IAC9B,0BAA0B;IAC1B,yCAAyC;AAC7C;;AAEA;IACI,yCAAyC;IACzC,mBAAmB;AACvB","sourcesContent":["/* overridden by src/lib/themes/guiHelpers.js */\n\n/* make sure to keep these in sync with other constants,\ne.g. STAGE_DIMENSION_DEFAULTS in lib/screen-utils.js */\n\n/* layout contants from `layout-constants.js` */\n\n/*\n    Contains constants for the z-index values of elements that are part of the global stack context.\n    In other words, z-index values that are \"inside\" a component are not added here.\n    This prevents conflicts between identical z-index values in different components.\n*/\n\n/* Toolbox z-index: 40; set in scratch-blocks */\n\n/* tooltips should go over add buttons if they overlap */\n\n/* monitors go over add buttons */\n\n/* \"ask\" block text input goes above monitors */\n\n/* menu-bar should go over monitors, alerts and tutorials */\n\n/* behind menu-bar */\n\n/* Block drag z-index: 1000; default 50 is overriden in blocks.css */\n\n/* so it is draggable into other panes */\n\n/* behind modals */\n\n/* behind modals */\n\n/* in most interfaces, the context menu is always on top */\n\n/* Base styles used by Scratch https://github.com/LLK/scratch-www/blob/develop/src/main.scss */\n\nh1,\nh2,\nh3,\nh4,\nh5,\np {\n    margin: 0;\n    padding: 0;\n    border: 0;\n}\n\nh1,\nh2,\nh3,\nh4,\nh5 {\n    font-weight: bold;\n    line-height: 1.7em;\n}\n\nh1 {\n    font-weight: 2.5rem;\n}\n\nh2 {\n    font-weight: 2rem;\n}\n\nh3 {\n    font-size: 1.4rem;\n}\n\nh4 {\n    font-size: 1rem;\n}\n\na {\n    color: var(--link-color);\n    cursor: pointer;\n    text-decoration: underline;\n}\n\n* {\n    box-sizing: border-box;\n}\n\nbody {\n    font-family: \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n    margin: 0px;\n}\n\n.container {\n    position: absolute;\n    left: 0;\n    width: 100%;\n    max-width: 100%;\n    background: var(--page-background);\n    color: var(--page-foreground);\n}\n\n.studio-wrapper {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 0.5rem;\n    background: var(--ui-primary);\n    margin: 0px;\n    padding: 0.5rem;\n    width: 100%;\n}\n\n.section {\n    display: grid;\n    grid-template-columns: 19rem minmax(0, 1fr);\n    align-items: start;\n    gap: 2rem;\n    width: 100%;\n    max-width: 1240px;\n    background: var(--ui-white);\n    margin: 0px;\n    padding: 2rem;\n    border-radius: 0.5rem;\n    border: 0.0625rem solid var(--ui-black-transparent);\n}\n\n.divider {\n    border-bottom: 1px dashed var(--ui-black-transparent);\n    transform: scaleX(1.05);\n    margin-top: 0.75rem;\n    margin-bottom: 0.75rem;\n}\n\n.studio-header {\n    display: flex;\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 0.75rem;\n    min-width: 0;\n}\n\n.studio-thumbnail {\n    display: block;\n    width: 300px;\n    height: 195px;\n    object-fit: cover;\n    background: #f3f4f6;\n    border: 1px solid var(--ui-black-transparent);\n    border-radius: 4px;\n}\n\n.hidden-input {\n    display: none;\n}\n\n.thumbnail-button {\n    padding: 0 !important;\n    min-height: 2rem;\n    color: var(--link-color);\n    background: transparent;\n}\n\n.studio-details {\n    display: flex;\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 0.75rem;\n    width: 100%;\n}\n\n.title-row,\n.studio-meta,\n.edit-actions {\n    display: flex;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: 0.75rem;\n}\n\n.title-row {\n    align-items: flex-start;\n    flex-direction: column;\n    gap: 0.25rem;\n}\n\n.title-row h2 {\n    overflow-wrap: anywhere;\n    line-height: 1.2;\n}\n\n.studio-meta {\n    align-items: flex-start;\n    flex-direction: column;\n    gap: 0.5rem;\n    margin-top: 0;\n    color: #4b5563;\n    font-size: 0.875rem;\n}\n\n.owner-link {\n    display: inline-flex;\n    align-items: center;\n    gap: 0.5rem;\n    font-weight: 600;\n}\n\n.owner-link .avatar {\n    width: 2rem;\n    height: 2rem;\n}\n\n.owner-link .thumbnail {\n    border-radius: calc(0.5rem / 2);\n    box-shadow: 0 0 0 1px var(--ui-black-transparent);\n}\n\n.description {\n    width: 100%;\n    max-height: 22rem;\n    overflow-y: auto;\n    padding: 0.75rem;\n    border: 1px solid var(--ui-black-transparent);\n    border-radius: 4px;\n    background: var(--input-background);\n    white-space: pre-wrap;\n    overflow-wrap: anywhere;\n    font-size: 0.875rem;\n}\n\n.description-field {\n    width: 100% !important;\n    min-height: 5rem !important;\n    resize: vertical !important;\n    white-space: pre-wrap !important;\n    word-wrap: break-word !important;\n    border: 0.0625rem dashed var(--ui-black-transparent) !important;\n    border-radius: 0.5rem !important;\n    background-color: var(--project-title-inactive) !important;\n    background-clip: padding-box;\n    padding: 0.5rem !important;\n}\n\n.description-field {\n    color: var(--text-primary) !important;\n    font-weight: bold !important;\n    font-size: .8rem !important;\n}\n\n.description-field::-ms-input-placeholder {\n    color: var(--text-primary) !important;\n    opacity: 0.8 !important;\n    font-weight: normal !important;\n    font-size: .8rem !important;\n    font-style: italic !important;\n}\n\n.description-field::placeholder {\n    color: var(--text-primary) !important;\n    opacity: 0.8 !important;\n    font-weight: normal !important;\n    font-size: .8rem !important;\n    font-style: italic !important;\n}\n\n.description-field:hover {\n    background-color: var(--project-title-hover) !important;\n    border-color: var(--ui-black-transparent) !important; /* dont use hover border from custom input */\n}\n\n.studio-main {\n    min-width: 0;\n}\n\n.projects-tab {\n    display: flex;\n    align-items: baseline;\n    justify-content: space-between;\n    gap: 0.75rem;\n    padding-bottom: 0.75rem;\n    border-bottom: 1px solid var(--ui-black-transparent);\n    font-family: \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n    padding: 0.75rem 0.75rem;\n    background: var(--looks-secondary);\n    color: var(--ui-white);\n    border: 1px solid var(--looks-secondary);\n    border-radius: 2rem;\n    font-weight: 600;\n    font-size: 0.85rem;\n    width: -webkit-fit-content;\n    width: -moz-fit-content;\n    width: fit-content;\n}\n\n.projects-tab h2 {\n    font-size: 1rem;\n\n}\n\n.edit-form {\n    display: grid;\n    gap: 0.5rem;\n    width: 100%;\n}\n\n.edit-form > input,\n.edit-form > textarea {\n    width: 100%;\n}\n\n.add-project-form {\n    display: flex;\n    align-items: stretch;\n    gap: 0.5rem;\n    width: 100%;\n}\n\n.add-project-input {\n    flex: 1;\n    min-width: 0;\n}\n\n.add-project-form .button {\n    flex-shrink: 0;\n}\n\n.checkbox-label {\n    display: flex;\n    align-items: center;\n    gap: 0.5rem;\n}\n\n.remove-project-button {\n    min-height: 2.5rem;\n    font-family: \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n    padding: 0.75rem 1rem;\n    background: var(--looks-secondary);\n    color: var(--ui-white);\n    border: 1px solid var(--looks-secondary);\n    font-weight: 600;\n    font-size: 0.85rem;\n    width: -webkit-fit-content;\n    width: -moz-fit-content;\n    width: fit-content;\n}\n\n.button {\n    font-family: \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n    padding: 0.75rem 1rem;\n    background: var(--looks-secondary);\n    color: var(--ui-white);\n    border: 1px solid var(--looks-secondary);\n    font-weight: 600;\n    font-size: 0.85rem;\n    width: -webkit-fit-content;\n    width: -moz-fit-content;\n    width: fit-content;\n}\n\n.action-error {\n    margin-bottom: 0.5rem;\n    color: #b3311c;\n}\n\n.spinner {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    height: 10vh;\n}\n\n.project-grid {\n    display: grid;\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n    gap: 0.5rem;\n    width: 100%; \n    padding-top: 0.5rem;\n}\n\n.project-card {\n    border: 0.0625rem solid var(--ui-black-transparent);\n    border-radius: 0.5rem;\n    overflow: hidden;\n    cursor: pointer;\n    background-color: var(--ui-secondary);\n    width: 100%; \n    min-height: 12rem;\n}\n\n.thumb-wrapper img {\n    aspect-ratio: 4 / 3;\n    width: 100%;\n    background: #f3f4f6;\n}\n\n.project-info {\n    padding: 0.75rem;\n}\n\n.project-info h4 {\n    margin: 0 0 0.5rem 0;\n}\n\n.project-info p {\n    font-size: 0.85rem;\n    color: #4b5563;\n    margin: 0;\n}\n\n.load-more-button {\n    font-family: \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n    padding: 0.75rem 1rem;\n    background: var(--looks-secondary);\n    color: var(--ui-white);\n    border: 1px solid var(--looks-secondary);\n    font-weight: 600;\n    font-size: 0.85rem;\n    cursor: pointer;\n    border-radius: 0.25rem;\n    grid-column: 1 / -1; \n    width: 100%;\n    display: block;\n    justify-content: center;\n}\n\n@media (max-width: 900px) {\n    .section {\n        grid-template-columns: 200px minmax(0, 1fr);\n        gap: 0.5rem;\n        padding: 0.5rem;\n    }\n\n    .project-grid {\n        grid-template-columns: repeat(2, minmax(0, 1fr));\n    }\n}\n\n@media (max-width: 640px) {\n    .section {\n        grid-template-columns: minmax(0, 1fr);\n    }\n\n    .studio-header {\n        display: grid;\n        grid-template-columns: 200px minmax(0, 1fr);\n        align-items: start;\n        width: 100%;\n    }\n\n    .studio-details {\n        grid-column: 1 / -1;\n    }\n\n    .project-grid {\n        grid-template-columns: minmax(0, 1fr);\n    }\n}\n\n.tabs,\n.comments-header {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n    gap: 0.75rem;\n}\n\n.comments-header {\n    justify-content: space-between;\n}\n\n.tabs .projects-tab {\n    cursor: pointer;\n    font-size: 1rem;\n}\n\n.projects-tab[aria-pressed=\"false\"] {\n    background: var(--ui-tertiary);\n    color: var(--text-primary);\n    border-color: var(--ui-black-transparent);\n}\n\n.projects-tab:focus-visible {\n    outline: 2px solid var(--looks-secondary);\n    outline-offset: 2px;\n}\n"],"sourceRoot":""}]);
// Exports
var container = `studio_container_kyv9b`;
var _1 = `studio_studio-wrapper_EQxjI`;

var studioWrapper = `studio_studio-wrapper_EQxjI`;
var section = `studio_section_Zzf2L`;
var divider = `studio_divider_BpsmA`;
var _2 = `studio_studio-header_XTkNP`;

var studioHeader = `studio_studio-header_XTkNP`;
var _3 = `studio_studio-thumbnail_Z1uMs`;

var studioThumbnail = `studio_studio-thumbnail_Z1uMs`;
var _4 = `studio_hidden-input_QODyZ`;

var hiddenInput = `studio_hidden-input_QODyZ`;
var _5 = `studio_thumbnail-button_z34Wy`;

var thumbnailButton = `studio_thumbnail-button_z34Wy`;
var _6 = `studio_studio-details_cgKUy`;

var studioDetails = `studio_studio-details_cgKUy`;
var _7 = `studio_title-row_koX64`;

var titleRow = `studio_title-row_koX64`;
var _8 = `studio_studio-meta_HsftA`;

var studioMeta = `studio_studio-meta_HsftA`;
var _9 = `studio_edit-actions_JbZ4O`;

var editActions = `studio_edit-actions_JbZ4O`;
var _a = `studio_owner-link_yRRiA`;

var ownerLink = `studio_owner-link_yRRiA`;
var avatar = `studio_avatar_owCpi`;
var thumbnail = `studio_thumbnail_NBeza`;
var description = `studio_description_JyhGu`;
var _b = `studio_description-field_ZDcc9`;

var descriptionField = `studio_description-field_ZDcc9`;
var _c = `studio_studio-main_jDkVp`;

var studioMain = `studio_studio-main_jDkVp`;
var _d = `studio_projects-tab_ZQ2P5`;

var projectsTab = `studio_projects-tab_ZQ2P5`;
var _e = `studio_edit-form_B17Yz`;

var editForm = `studio_edit-form_B17Yz`;
var _f = `studio_add-project-form_UQwSd`;

var addProjectForm = `studio_add-project-form_UQwSd`;
var _10 = `studio_add-project-input_cHbRR`;

var addProjectInput = `studio_add-project-input_cHbRR`;
var button = `studio_button_IQTyk`;
var _11 = `studio_checkbox-label_TJILu`;

var checkboxLabel = `studio_checkbox-label_TJILu`;
var _12 = `studio_remove-project-button_pwdtq`;

var removeProjectButton = `studio_remove-project-button_pwdtq`;
var _13 = `studio_action-error_Vtrb6`;

var actionError = `studio_action-error_Vtrb6`;
var spinner = `studio_spinner_XgVsZ`;
var _14 = `studio_project-grid_kSoxr`;

var projectGrid = `studio_project-grid_kSoxr`;
var _15 = `studio_project-card_U0WcE`;

var projectCard = `studio_project-card_U0WcE`;
var _16 = `studio_thumb-wrapper_dg71g`;

var thumbWrapper = `studio_thumb-wrapper_dg71g`;
var _17 = `studio_project-info_hOqFA`;

var projectInfo = `studio_project-info_hOqFA`;
var _18 = `studio_load-more-button_HHkFc`;

var loadMoreButton = `studio_load-more-button_HHkFc`;
var tabs = `studio_tabs_YZ8JO`;
var _19 = `studio_comments-header_OHLAz`;

var commentsHeader = `studio_comments-header_OHLAz`;
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ "./src/playground/studio/studio.css"
/*!******************************************!*\
  !*** ./src/playground/studio/studio.css ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "action-error": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["action-error"]),
/* harmony export */   actionError: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.actionError),
/* harmony export */   "add-project-form": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["add-project-form"]),
/* harmony export */   "add-project-input": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["add-project-input"]),
/* harmony export */   addProjectForm: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.addProjectForm),
/* harmony export */   addProjectInput: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.addProjectInput),
/* harmony export */   avatar: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.avatar),
/* harmony export */   button: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.button),
/* harmony export */   "checkbox-label": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["checkbox-label"]),
/* harmony export */   checkboxLabel: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.checkboxLabel),
/* harmony export */   "comments-header": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["comments-header"]),
/* harmony export */   commentsHeader: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.commentsHeader),
/* harmony export */   container: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.container),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   description: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.description),
/* harmony export */   "description-field": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["description-field"]),
/* harmony export */   descriptionField: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.descriptionField),
/* harmony export */   divider: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.divider),
/* harmony export */   "edit-actions": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["edit-actions"]),
/* harmony export */   "edit-form": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["edit-form"]),
/* harmony export */   editActions: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.editActions),
/* harmony export */   editForm: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.editForm),
/* harmony export */   "hidden-input": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["hidden-input"]),
/* harmony export */   hiddenInput: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.hiddenInput),
/* harmony export */   "load-more-button": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["load-more-button"]),
/* harmony export */   loadMoreButton: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.loadMoreButton),
/* harmony export */   "owner-link": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["owner-link"]),
/* harmony export */   ownerLink: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.ownerLink),
/* harmony export */   "project-card": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["project-card"]),
/* harmony export */   "project-grid": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["project-grid"]),
/* harmony export */   "project-info": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["project-info"]),
/* harmony export */   projectCard: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.projectCard),
/* harmony export */   projectGrid: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.projectGrid),
/* harmony export */   projectInfo: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.projectInfo),
/* harmony export */   "projects-tab": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["projects-tab"]),
/* harmony export */   projectsTab: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.projectsTab),
/* harmony export */   "remove-project-button": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["remove-project-button"]),
/* harmony export */   removeProjectButton: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.removeProjectButton),
/* harmony export */   section: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.section),
/* harmony export */   spinner: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.spinner),
/* harmony export */   "studio-details": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["studio-details"]),
/* harmony export */   "studio-header": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["studio-header"]),
/* harmony export */   "studio-main": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["studio-main"]),
/* harmony export */   "studio-meta": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["studio-meta"]),
/* harmony export */   "studio-thumbnail": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["studio-thumbnail"]),
/* harmony export */   "studio-wrapper": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["studio-wrapper"]),
/* harmony export */   studioDetails: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.studioDetails),
/* harmony export */   studioHeader: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.studioHeader),
/* harmony export */   studioMain: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.studioMain),
/* harmony export */   studioMeta: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.studioMeta),
/* harmony export */   studioThumbnail: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.studioThumbnail),
/* harmony export */   studioWrapper: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.studioWrapper),
/* harmony export */   tabs: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.tabs),
/* harmony export */   "thumb-wrapper": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["thumb-wrapper"]),
/* harmony export */   thumbWrapper: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.thumbWrapper),
/* harmony export */   thumbnail: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.thumbnail),
/* harmony export */   "thumbnail-button": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["thumbnail-button"]),
/* harmony export */   thumbnailButton: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.thumbnailButton),
/* harmony export */   "title-row": () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["title-row"]),
/* harmony export */   titleRow: () => (/* reexport safe */ _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__.titleRow)
/* harmony export */ });
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/styleDomAPI.js */ "./node_modules/style-loader/dist/runtime/styleDomAPI.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/insertBySelector.js */ "./node_modules/style-loader/dist/runtime/insertBySelector.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/insertStyleElement.js */ "./node_modules/style-loader/dist/runtime/insertStyleElement.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../../../node_modules/style-loader/dist/runtime/styleTagTransform.js */ "./node_modules/style-loader/dist/runtime/styleTagTransform.js");
/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!../../../node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./studio.css */ "./node_modules/css-loader/dist/cjs.js??ruleSet[1].rules[1].oneOf[2].use[1]!./node_modules/postcss-loader/src/index.js??ruleSet[1].rules[1].oneOf[2].use[2]!./src/playground/studio/studio.css");

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());
options.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());
options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, "head");
options.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());
options.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());

var update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["default"], options);




       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["default"] && _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals ? _node_modules_css_loader_dist_cjs_js_ruleSet_1_rules_1_oneOf_2_use_1_node_modules_postcss_loader_src_index_js_ruleSet_1_rules_1_oneOf_2_use_2_studio_css__WEBPACK_IMPORTED_MODULE_6__["default"].locals : undefined);


/***/ },

/***/ "./src/components/menu-bar/dash-new-year.svg"
/*!***************************************************!*\
  !*** ./src/components/menu-bar/dash-new-year.svg ***!
  \***************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/assets/6b7a81832fede6a938c2a1425f786d07.svg";

/***/ },

/***/ "./src/components/menu-bar/dash.png"
/*!******************************************!*\
  !*** ./src/components/menu-bar/dash.png ***!
  \******************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "static/assets/8b6dbeced2aabdb7501ad6df8cba1464.png";

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			loaded: false,
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Flag the module as loaded
/******/ 		module.loaded = true;
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/amd define */
/******/ 	__webpack_require__.amdD = function () {
/******/ 		throw new Error('define cannot be used indirect');
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/amd options */
/******/ 	__webpack_require__.amdO = {};
/******/ 	
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		const deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn) => {
/******/ 			if(chunkIds) {
/******/ 				deferred.push([chunkIds, fn]);
/******/ 				return;
/******/ 			}
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				let [chunkIds, fn] = deferred[i];
/******/ 				let fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if (__webpack_require__.O.j(chunkIds[j])) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					const r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		const getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/create fake namespace object */
/******/ 	(() => {
/******/ 		const getProto = Object.getPrototypeOf;
/******/ 		let leafPrototypes;
/******/ 		// create a fake namespace object
/******/ 		// mode & 1: value is a module id, require it
/******/ 		// mode & 2: merge all properties of value into the ns
/******/ 		// mode & 4: return value when already ns object
/******/ 		// mode & 16: return value when it's Promise-like
/******/ 		// mode & 8|1: behave like require
/******/ 		__webpack_require__.t = function(value, mode) {
/******/ 			if(mode & 1) value = this(value);
/******/ 			if(mode & 8) return value;
/******/ 			if(typeof value === 'object' && value) {
/******/ 				if((mode & 4) && value.__esModule) return value;
/******/ 				if((mode & 16) && typeof value.then === 'function') return value;
/******/ 			}
/******/ 			const ns = Object.create(null);
/******/ 			__webpack_require__.r(ns);
/******/ 			const def = Object.create(null);
/******/ 			leafPrototypes = leafPrototypes || [null, getProto({}), getProto([]), getProto(getProto)];
/******/ 			for(var current = mode & 2 && value; (typeof current == 'object' || typeof current == 'function') && !~leafPrototypes.indexOf(current); current = getProto(current)) {
/******/ 				Object.getOwnPropertyNames(current).forEach((key) => (def[key] = () => (value[key])));
/******/ 			}
/******/ 			def['default'] = () => (value);
/******/ 			__webpack_require__.d(ns, def);
/******/ 			return ns;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/ensure chunk */
/******/ 	__webpack_require__.f = {};
/******/ 	// This file contains only the entry chunk.
/******/ 	// The chunk loading function for additional chunks
/******/ 	__webpack_require__.e = (chunkId) => {
/******/ 		const promises = [];
/******/ 		__webpack_require__.f.j(chunkId, promises);
/******/ 		return Promise.all(promises);
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/get javascript chunk filename */
/******/ 	// This function allow to reference async chunks
/******/ 	__webpack_require__.u = (chunkId) => ("js/" + chunkId + ".js");
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	__webpack_require__.g = (function() {
/******/ 		if (typeof globalThis === 'object') return globalThis;
/******/ 		try {
/******/ 			return this || new Function('return this')();
/******/ 		} catch (e) {
/******/ 			if (typeof window === 'object') return window;
/******/ 		}
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/harmony module decorator */
/******/ 	__webpack_require__.hmd = (module) => {
/******/ 		module = Object.create(module);
/******/ 		if (!module.children) module.children = [];
/******/ 		Object.defineProperty(module, 'exports', {
/******/ 			enumerable: true,
/******/ 			set() {
/******/ 				throw new Error('ES Modules may not assign module.exports or exports.*, Use ESM export syntax, instead: ' + module.id);
/******/ 			}
/******/ 		});
/******/ 		return module;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/load script */
/******/ 	(() => {
/******/ 		const inProgress = {};
/******/ 		const dataWebpackPrefix = "GUI:";
/******/ 		// loadScript function to load a script via script tag
/******/ 		__webpack_require__.l = (url, done, key, chunkId) => {
/******/ 			if(inProgress[url]) { inProgress[url].push(done); return; }
/******/ 			let script, needAttach;
/******/ 			if(key !== undefined) {
/******/ 				const scripts = document.getElementsByTagName("script");
/******/ 				for(var i = 0; i < scripts.length; i++) {
/******/ 					const s = scripts[i];
/******/ 					if(s.getAttribute("src") == url || s.getAttribute("data-webpack") == dataWebpackPrefix + key) { script = s; break; }
/******/ 				}
/******/ 			}
/******/ 			if(!script) {
/******/ 				needAttach = true;
/******/ 				script = document.createElement('script');
/******/ 		
/******/ 				script.charset = 'utf-8';
/******/ 				if (__webpack_require__.nc) {
/******/ 					script.setAttribute("nonce", __webpack_require__.nc);
/******/ 				}
/******/ 				script.setAttribute("data-webpack", dataWebpackPrefix + key);
/******/ 		
/******/ 				script.src = url;
/******/ 			}
/******/ 			inProgress[url] = [done];
/******/ 			const onScriptComplete = (prev, event) => {
/******/ 				// avoid mem leaks in IE.
/******/ 				script.onerror = script.onload = null;
/******/ 				clearTimeout(timeout);
/******/ 				const doneFns = inProgress[url];
/******/ 				delete inProgress[url];
/******/ 				script.parentNode && script.parentNode.removeChild(script);
/******/ 				doneFns && doneFns.forEach((fn) => (fn(event)));
/******/ 				if(prev) return prev(event);
/******/ 			}
/******/ 			const timeout = setTimeout(onScriptComplete.bind(0, 0, { type: 'timeout', target: script }), 120000);
/******/ 			script.onerror = onScriptComplete.bind(0, script.onerror);
/******/ 			script.onload = onScriptComplete.bind(0, script.onload);
/******/ 			needAttach && document.head.appendChild(script);
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/node module decorator */
/******/ 	__webpack_require__.nmd = (module) => {
/******/ 		module.paths = [];
/******/ 		if (!module.children) module.children = [];
/******/ 		return module;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	__webpack_require__.p = "";
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		__webpack_require__.b = (typeof document !== 'undefined' && document.baseURI) || self.location.href;
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		const installedChunks = {
/******/ 			"studio": 0
/******/ 		};
/******/ 		
/******/ 		__webpack_require__.f.j = (chunkId, promises) => {
/******/ 				// JSONP chunk loading for javascript
/******/ 				let installedChunkData = __webpack_require__.o(installedChunks, chunkId) ? installedChunks[chunkId] : undefined;
/******/ 				if(installedChunkData !== 0) { // 0 means "already installed".
/******/ 		
/******/ 					// a Promise means "currently loading".
/******/ 					if(installedChunkData) {
/******/ 						promises.push(installedChunkData[2]);
/******/ 					} else {
/******/ 						if(true) { // all chunks have JS
/******/ 							// setup Promise in chunk cache
/******/ 							const promise = new Promise((resolve, reject) => (installedChunkData = installedChunks[chunkId] = [resolve, reject]));
/******/ 							promises.push(installedChunkData[2] = promise);
/******/ 		
/******/ 							// create error before stack unwound to get useful stacktrace later
/******/ 							const error = new Error();
/******/ 							const loadingEnded = (event) => {
/******/ 								if(__webpack_require__.o(installedChunks, chunkId)) {
/******/ 									installedChunkData = installedChunks[chunkId];
/******/ 									if(installedChunkData !== 0) installedChunks[chunkId] = undefined;
/******/ 									if(installedChunkData) {
/******/ 										const errorType = event && (event.type === 'load' ? 'missing' : event.type);
/******/ 										const realSrc = event && event.target && event.target.src;
/******/ 										error.message = 'Loading chunk ' + chunkId + ' failed.\n(' + errorType + ': ' + realSrc + ')';
/******/ 										error.name = 'ChunkLoadError';
/******/ 										error.type = errorType;
/******/ 										error.request = realSrc;
/******/ 										error.event = event;
/******/ 										installedChunkData[1](error);
/******/ 									}
/******/ 								}
/******/ 							};
/******/ 							__webpack_require__.l(__webpack_require__.p + __webpack_require__.u(chunkId), loadingEnded, "chunk-" + chunkId, chunkId);
/******/ 						}
/******/ 					}
/******/ 				}
/******/ 		};
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		__webpack_require__.O.j = (chunkId) => (installedChunks[chunkId] === 0);
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		const webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			let [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 			return __webpack_require__.O(result);
/******/ 		}
/******/ 		
/******/ 		const chunkLoadingGlobal = Array.isArray(self["webpackChunkGUI"]) ? self["webpackChunkGUI"] : (self["webpackChunkGUI"] = []);
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	__webpack_require__.nc = undefined;
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 	let __webpack_exports__ = __webpack_require__.O(undefined, ["vendors-node_modules_classnames_index_js-node_modules_css-loader_dist_runtime_api_js-node_mod-a64886","vendors-node_modules_microbit_microbit-universal-hex_dist_esm5_universal-hex_js-node_modules_-b8081a","src_addons_settings-store-singleton_js","src_components_tw-fancy-checkbox_checkbox_jsx-src_lib_brand_js-src_lib_detect-locale_js-src_l-7e08ad","src_addons_entry_js-src_lib_app-state-hoc_jsx-src_lib_tw-state-manager-hoc_jsx-src_playground-50f80e","src_playground_render-interface_jsx"], () => (__webpack_require__("./src/playground/studio/studio.jsx")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	GUI = __webpack_exports__;
/******/ 	
/******/ })()
;
//# sourceMappingURL=studio.js.map