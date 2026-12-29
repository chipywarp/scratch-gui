const guiColors = {
    'color-scheme': 'light',

    'ui-primary': 'hsla(96, 48%, 95%, 1)', /* #F1F8EC */
    'ui-secondary': 'hsla(96, 42%, 93%, 1)', /* #ECF5E6 */
    'ui-tertiary': 'hsla(96, 38%, 85%, 1)', /* #D6E8C9 */

    'ui-modal-overlay': 'var(--motion-primary-transparent)',
    'ui-modal-background': 'hsla(0, 100%, 100%, 1)', /* #FFFFFF */
    'ui-modal-foreground': 'hsla(110, 18%, 24%, 1)', /* #364832 */
    'ui-modal-header-background': 'var(--looks-secondary)',
    'ui-modal-header-foreground': 'hsla(0, 100%, 100%, 1)', /* #FFFFFF */

    'ui-white': 'hsla(0, 100%, 100%, 1)', /* #FFFFFF */
    'ui-white-dim': 'hsla(0, 100%, 100%, 0.78)',
    'ui-white-transparent': 'hsla(0, 100%, 100%, 0.25)',
    'ui-transparent': 'hsla(0, 100%, 100%, 0)',

    'ui-black-transparent': 'hsla(110, 20%, 12%, 0.14)',

    'text-primary': 'hsla(110, 18%, 24%, 1)', /* #364832 */
    'text-primary-transparent': 'hsla(110, 18%, 24%, 0.75)',

    'motion-primary': 'hsla(99, 76%, 32%, 1)', /* #3C9014 */
    'motion-primary-transparent': 'hsla(99, 76%, 32%, 0.85)',
    'motion-tertiary': 'hsla(99, 78%, 24%, 1)', /* #2C6D0D */

    'looks-secondary': 'hsla(99, 74%, 34%, 1)', /* #439717 */
    'looks-transparent': 'hsla(99, 74%, 34%, 0.35)',
    'looks-light-transparent': 'hsla(99, 74%, 34%, 0.15)',
    'looks-secondary-dark': 'hsla(99, 76%, 26%, 1)', /* #31750F */

    'red-primary': 'hsla(20, 100%, 55%, 1)', /* #FF661A */
    'red-tertiary': 'hsla(20, 100%, 45%, 1)', /* #E64D00 */

    'sound-primary': 'hsla(300, 53%, 60%, 1)', /* #CF63CF */
    'sound-tertiary': 'hsla(300, 48%, 50%, 1)', /* #BD42BD */

    'control-primary': 'hsla(38, 100%, 55%, 1)', /* #FFAB19 */

    'data-primary': 'hsla(30, 100%, 55%, 1)', /* #FF8C1A */

    'pen-primary': 'hsla(163, 85%, 40%, 1)', /* #0FBD8C */
    'pen-transparent': 'hsla(163, 85%, 40%, 0.25)',
    'pen-tertiary': 'hsla(163, 86%, 30%, 1)', /* #0B8E69 */

    'error-primary': 'hsla(30, 100%, 55%, 1)', /* #FF8C1A */
    'error-light': 'hsla(30, 100%, 70%, 1)', /* #FFB366 */
    'error-transparent': 'hsla(30, 100%, 55%, 0.25)',

    'extensions-primary': 'hsla(142, 72%, 38%, 1)', /* #1BA74F */
    'extensions-tertiary': 'hsla(142, 74%, 28%, 1)', /* #127C3A */
    'extensions-transparent': 'hsla(142, 72%, 38%, 0.35)',
    'extensions-light': 'hsla(142, 55%, 86%, 1)',

    'drop-highlight': 'hsla(95, 78%, 60%, 1)',

    'menu-bar-background': 'var(--looks-secondary)',
    'menu-bar-background-image': 'none',
    'menu-bar-foreground': '#ffffff',

    'assets-background': '#fafdf8',

    'input-background': '#ffffff',

    'popover-background': '#ffffff',

    'shadow': 'hsla(110, 20%, 15%, 0.14)',

    'badge-background': '#e3f4d6',
    'badge-border': '#b2de92',

    'fullscreen-background': '#f7fbf4',
    'fullscreen-accent': '#e5f1dc',

    'page-background': '#ffffff',
    'page-foreground': '#1f2b1c',

    'project-title-inactive': 'var(--ui-white-transparent)',
    'project-title-hover': '#ffffff66',

    'link-color': '#2e7d14',

    'filter-icon-black': 'none',
    'filter-icon-gray': 'grayscale(100%)',
    'filter-icon-white': 'none',

    'paint-ui-pane-border': 'var(--ui-black-transparent)',
    'paint-text-primary': 'var(--text-primary)',
    'paint-form-border': 'var(--ui-black-transparent)',
    'paint-looks-secondary': 'var(--looks-secondary)',
    'paint-looks-transparent': 'var(--looks-transparent)',
    'paint-input-background': 'var(--input-background)',
    'paint-popover-background': 'var(--popover-background)',
    'paint-filter-icon-gray': 'none'
};

const blockColors = {
    insertionMarker: '#439717',
    workspace: '#f7fbf4',
    toolbox: '#eef6e9',
    flyout: '#f3f9ee',
    toolboxSelected: '#dcefd0',
    gridColor: '#d7e6cd'
};

export {
    guiColors,
    blockColors
};
