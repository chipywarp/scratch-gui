import classNames from 'classnames';
import PropTypes from 'prop-types';
import React, {useState, useRef, useCallback, useEffect} from 'react';
import ReactModal from 'react-modal';
import {FormattedMessage} from 'react-intl';

import Box from '../box/box.jsx';
import Button from '../button/button.jsx';

import backIcon from '../../lib/assets/icon--back.svg';
import helpIcon from '../../lib/assets/icon--help.svg';
import closeWindowIcon from './window--close.svg';
import minimizeWindowIcon from './window--min.svg';
import maximizeWindowIcon from './window--max.svg';

import * as styles from './modal.css';

const ModalComponent = props => {
    const [pos, setPos] = useState(null);
    const [isMaximized, setIsMaximized] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const dragRef = useRef(null);
    const contentRef = useRef(null);

    const isFloating = !props.fullScreen;

    const handleHeaderMouseDown = useCallback(e => {
        if (!isFloating || isMaximized || e.button !== 0) return;
        if (e.target.closest('button, a, input, select')) return;

        const el = contentRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();

        dragRef.current = {
            startX: e.clientX,
            startY: e.clientY,
            origX: rect.left,
            origY: rect.top
        };

        if (!pos) {
            setPos({x: rect.left, y: rect.top});
        }
        e.preventDefault();
    }, [isFloating, isMaximized, pos]);

    useEffect(() => {
        const handleMouseMove = e => {
            if (!dragRef.current) return;
            const {startX, startY, origX, origY} = dragRef.current;
            const maxX = Math.max(0, window.innerWidth - 120);
            const maxY = Math.max(0, window.innerHeight - 40);
            const nextX = Math.min(maxX, Math.max(-80, origX + (e.clientX - startX)));
            const nextY = Math.min(maxY, Math.max(0, origY + (e.clientY - startY)));
            setPos({x: nextX, y: nextY});
        };

        const handleMouseUp = () => {
            dragRef.current = null;
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, []);

    const handleToggleMaximize = useCallback(() => {
        if (!isFloating) return;
        setIsMinimized(false);
        setIsMaximized(prev => !prev);
    }, [isFloating]);

    const handleToggleMinimize = useCallback(() => {
        if (!isFloating) return;
        setIsMinimized(prev => {
            const next = !prev;
            if (next) setIsMaximized(false);
            return next;
        });
    }, [isFloating]);

    const modalInlineStyle = {};
    if (isFloating) {
        if (isMaximized) {
            modalInlineStyle.content = {
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                maxWidth: '100vw',
                maxHeight: '100vh',
                margin: 0,
                borderRadius: 0,
                border: 'none',
                resize: 'none'
            };
        } else if (pos) {
            modalInlineStyle.content = {
                position: 'fixed',
                top: pos.y,
                left: pos.x,
                margin: 0,
                transform: 'none'
            };
        }
        if (isMinimized) {
            modalInlineStyle.content = {
                ...modalInlineStyle.content,
                height: 'auto',
                minHeight: 0,
                resize: 'none'
            };
        }
    }

    return (
        <ReactModal
            isOpen
            className={classNames(styles.modalContent, props.className, {
                [styles.fullScreen]: props.fullScreen,
                [styles.isWindow]: isFloating,
                [styles.isMaximized]: isFloating && isMaximized,
                [styles.isMinimized]: isFloating && isMinimized
            })}
            contentLabel={props.contentLabel}
            contentRef={node => {
                contentRef.current = node;
            }}
            overlayClassName={styles.modalOverlay}
            style={modalInlineStyle}
            onRequestClose={props.onRequestClose}
        >
            <Box
                className={styles.windowInner}
                dir={props.isRtl ? 'rtl' : 'ltr'}
                direction="column"
                grow={1}
            >
                <div
                    className={classNames(styles.header, props.headerClassName, {
                        [styles.windowHeader]: isFloating
                    })}
                    onDoubleClick={handleToggleMaximize}
                    onMouseDown={handleHeaderMouseDown}
                >
                    {props.onHelp ? (
                        <div
                            className={classNames(
                                styles.headerItem,
                                styles.headerItemHelp
                            )}
                        >
                            <Button
                                className={styles.helpButton}
                                iconSrc={helpIcon}
                                onClick={props.onHelp}
                            >
                                <FormattedMessage
                                    defaultMessage="Help"
                                    description="Help button in modal"
                                    id="gui.modal.help"
                                />
                            </Button>
                        </div>
                    ) : null}
                    <div
                        className={classNames(
                            styles.headerItem,
                            styles.headerItemTitle
                        )}
                    >
                        {props.headerImage ? (
                            <img
                                className={styles.headerImage}
                                src={props.headerImage}
                                draggable={false}
                            />
                        ) : null}
                        <span className={styles.headerTitleText}>
                            {props.contentLabel}
                        </span>
                    </div>
                    <div
                        className={classNames(
                            styles.headerItem,
                            styles.headerItemClose
                        )}
                    >
                        {props.fullScreen ? (
                            <Button
                                className={styles.backButton}
                                iconSrc={backIcon}
                                onClick={props.onRequestClose}
                            >
                                <FormattedMessage
                                    defaultMessage="Back"
                                    description="Back button in modal"
                                    id="gui.modal.back"
                                />
                            </Button>
                        ) : (
                            <div className={styles.winControls}>
                                <button
                                    aria-label="Minimize"
                                    className={styles.winButton}
                                    title="Minimize"
                                    type="button"
                                    onClick={handleToggleMinimize}
                                >
                                    <img
                                        className={styles.winIconImg}
                                        draggable={false}
                                        src={minimizeWindowIcon}
                                    />
                                </button>
                                <button
                                    aria-label={isMaximized ? 'Restore' : 'Maximize'}
                                    className={styles.winButton}
                                    title={isMaximized ? 'Restore' : 'Maximize'}
                                    type="button"
                                    onClick={handleToggleMaximize}
                                >
                                    <img
                                        className={styles.winIconImg}
                                        draggable={false}
                                        src={maximizeWindowIcon}
                                    />
                                </button>
                                <button
                                    aria-label="Close"
                                    className={classNames(styles.winButton, styles.winButtonClose)}
                                    title="Close"
                                    type="button"
                                    onClick={props.onRequestClose}
                                >
                                    <img
                                        className={styles.winIconImg}
                                        draggable={false}
                                        src={closeWindowIcon}
                                    />
                                </button>
                            </div>
                        )}
                    </div>
                </div>
                <div
                    className={classNames(styles.windowBody, {
                        [styles.windowBodyHidden]: isFloating && isMinimized
                    })}
                >
                    {props.children}
                </div>
            </Box>
        </ReactModal>
    );
};

ModalComponent.propTypes = {
    children: PropTypes.node,
    className: PropTypes.string,
    contentLabel: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.object
    ]).isRequired,
    fullScreen: PropTypes.bool,
    headerClassName: PropTypes.string,
    headerImage: PropTypes.string,
    isRtl: PropTypes.bool,
    onHelp: PropTypes.func,
    onRequestClose: PropTypes.func
};

export default ModalComponent;
