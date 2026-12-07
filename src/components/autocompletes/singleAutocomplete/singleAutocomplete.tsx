/*
 * Copyright 2025 EPAM Systems
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import {
  ComponentProps,
  FocusEvent,
  KeyboardEvent,
  ReactNode,
  Ref,
  useState,
  useCallback,
  useMemo,
  useRef,
} from 'react';
import { createPortal } from 'react-dom';
import classNames from 'classnames/bind';
import { isEmpty } from 'es-toolkit/compat';
import Downshift, { DownshiftState, StateChangeOptions } from 'downshift';
import { autoUpdate, useFloating, size, flip, Placement } from '@floating-ui/react';

import { default as FieldText } from '@/components/fieldText';
import { DropdownIcon } from '@/components/icons';

import { AutocompleteMenu } from '../common/autocompleteMenu';
import { AUTOCOMPLETE_PORTAL_MENU_ATTR, ENTER_KEY_NAME, TAB_KEY_NAME } from '../constants';
import { usePreventInitialScroll } from '../hooks/usePreventInitialScroll';
import { useResizeClose } from '../hooks/useResizeClose';
import { useScrollClose } from '../hooks/useScrollClose';
import { GetItemPropsT } from '../types';

import styles from './singleAutocomplete.module.scss';

const cx = classNames.bind(styles);

const DEFAULT_OPTIONS_INDEX = 0;
const OPTIONS_MAX_HEIGHT = 216;
const OPTIONS_MIN_HEIGHT = 60;

const flipMiddleware = flip({
  fallbackPlacements: ['bottom-start', 'top-start', 'bottom', 'top'],
  boundary: document?.documentElement,
  rootBoundary: 'viewport',
});

const sizeMiddleware = size({
  apply({ rects, elements }) {
    Object.assign(elements.floating.style, {
      width: `${rects.reference.width}px`,
    });
  },
});

export interface SingleAutocompleteProps<T> {
  options: T[];
  loading?: boolean;
  onStateChange: ComponentProps<typeof Downshift<T>>['onStateChange'];
  value: T | null;
  placeholder: string;
  onChange: ComponentProps<typeof Downshift<T>>['onChange'];
  onFocus: () => void;
  onBlur: (e: FocusEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  inputProps?: ComponentProps<typeof FieldText>;
  parseValueToString: (value: T | null) => string;
  renderOption?: (
    value: T,
    index: number,
    isNew: boolean,
    getItemProps: GetItemPropsT<T>,
  ) => ReactNode;
  minLength?: number;
  maxLength?: number | null;
  async?: boolean;
  optionVariant?: ComponentProps<typeof AutocompleteMenu>['optionVariant'];
  isRequired?: boolean;
  error: string;
  touched?: boolean;
  setTouch?: (value: boolean) => void;
  createWithoutConfirmation: boolean;
  menuClassName?: string;
  icon?: ReactNode;
  isDropdownMode?: boolean;
  skipOptionCreation?: boolean;
  isOptionUnique?: (value: boolean | null) => void;
  refFunction?: Ref<HTMLInputElement>;
  stateReducer?: (
    state: DownshiftState<T>,
    changes: StateChangeOptions<T>,
  ) => Partial<StateChangeOptions<T>>;
  useFixedPositioning: boolean;
  dropdownMatchInputWidth?: boolean;
  withMenuFlip?: boolean;
  placement?: Placement;
  getUniqKey?: (item: T) => string;
  customEmptyListMessage?: string;
  customNoMatchesMessage?: string;
  newItemButtonText?: string;
  menuFooter?: string | ReactNode;
  beforeSearchPrompt?: string | ReactNode;
  shouldShowEmptyListMessage?: boolean;
  /**
   * Portal root element for autocomplete menu rendering.
   * When provided, the menu will be rendered in this element using React Portal.
   * Useful for preventing clipping in containers with overflow: hidden (e.g., Modal, SidePanel).
   * @example menuPortalRoot={document.body}
   */
  menuPortalRoot?: Element;
  /** Limits options list height to the space between the field and the viewport bottom */
  adaptiveOptionsHeight?: boolean;
}

export const SingleAutocomplete = <T,>(componentProps: SingleAutocompleteProps<T>) => {
  const {
    options = [],
    value,
    placeholder = '',
    onChange = (() => {}) as ComponentProps<typeof Downshift<T>>['onChange'],
    onFocus = () => {},
    onBlur = () => {},
    disabled = false,
    inputProps = {},
    parseValueToString = ((v) => (v === null ? '' : String(v))) as (item: T | null) => string,
    minLength = 1,
    skipOptionCreation = false,
    maxLength = null,
    optionVariant = '',
    isRequired = false,
    error = '',
    touched = false,
    setTouch = () => {},
    createWithoutConfirmation = false,
    menuClassName = '',
    icon,
    isDropdownMode = false,
    isOptionUnique,
    refFunction,
    stateReducer,
    onStateChange,
    useFixedPositioning,
    dropdownMatchInputWidth = false,
    withMenuFlip = false,
    placement: menuPlacement = 'bottom-start',
    newItemButtonText = '',
    menuPortalRoot,
    adaptiveOptionsHeight = false,
    ...props
  } = componentProps;

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [optionsMaxHeight, setOptionsMaxHeight] = useState(OPTIONS_MAX_HEIGHT);
  const closeMenuRef = useRef<(() => void) | null>(null);
  const handleScrollClose = useCallback(() => closeMenuRef.current?.(), []);

  const shouldSkipPortalActions = !isMenuOpen || !menuPortalRoot;
  const strategy = menuPortalRoot || useFixedPositioning ? 'fixed' : 'absolute';
  const shouldSkipScrollClose = !isMenuOpen || strategy === 'absolute';

  const adaptiveHeightMiddleware = useMemo(
    () =>
      size({
        rootBoundary: 'viewport',
        apply({ availableHeight, elements }) {
          // the list is the only part of the menu that may shrink; the rest (e.g. "New" row) keeps its height
          const list = elements.floating.firstElementChild?.firstElementChild as
            | HTMLElement
            | undefined;
          const overhead = list ? elements.floating.offsetHeight - list.offsetHeight : 0;
          const next = Math.min(
            OPTIONS_MAX_HEIGHT,
            Math.max(OPTIONS_MIN_HEIGHT, availableHeight - overhead),
          );
          setOptionsMaxHeight(next);
        },
      }),
    [],
  );

  const middleware = useMemo(
    () => [
      ...(withMenuFlip ? [flipMiddleware] : []),
      ...(dropdownMatchInputWidth ? [sizeMiddleware] : []),
      ...(adaptiveOptionsHeight ? [adaptiveHeightMiddleware] : []),
    ],
    [withMenuFlip, dropdownMatchInputWidth, adaptiveOptionsHeight, adaptiveHeightMiddleware],
  );

  const { refs, floatingStyles } = useFloating({
    placement: menuPlacement,
    whileElementsMounted: autoUpdate,
    strategy,
    middleware,
  });

  usePreventInitialScroll({ skip: shouldSkipPortalActions });
  useResizeClose({ skip: shouldSkipPortalActions, reference: refs.reference });
  useScrollClose({
    skip: shouldSkipScrollClose,
    onClose: handleScrollClose,
    menuRef: refs.floating,
  });

  const getOptionProps =
    (
      getItemProps: GetItemPropsT<T>,
      highlightedIndex: number | null,
      selectedItem: T | null,
    ): GetItemPropsT<T> =>
    ({ item, index, ...rest }) =>
      getItemProps({
        item,
        index,
        isSelected: selectedItem !== null && selectedItem === item,
        ...rest,
        isActive: highlightedIndex === index,
      });

  const handleKeyDown = (
    event: KeyboardEvent<HTMLInputElement>,
    setHighlightedIndex: (value: number) => void,
  ) => {
    if (event.key === TAB_KEY_NAME) {
      event.preventDefault();
      setHighlightedIndex(options.length);
    }
  };

  const handleStateChange = useCallback<
    NonNullable<ComponentProps<typeof Downshift<T>>['onStateChange']>
  >(
    (changes, ...args) => {
      if (changes?.isOpen !== undefined) {
        setIsMenuOpen(changes.isOpen);
      }
      onStateChange?.(changes, ...args);
    },
    [onStateChange],
  );

  return (
    <Downshift<T>
      onChange={onChange}
      itemToString={parseValueToString}
      selectedItem={value}
      onStateChange={handleStateChange}
      defaultHighlightedIndex={DEFAULT_OPTIONS_INDEX}
      stateReducer={stateReducer}
    >
      {({
        getInputProps,
        getItemProps,
        setHighlightedIndex,
        toggleMenu,
        openMenu,
        closeMenu,
        isOpen,
        inputValue,
        highlightedIndex,
        getRootProps,
        selectItem,
      }) => {
        const rootProps = getRootProps(undefined, { suppressRefError: true });
        const modifiedRootProps = {
          ...rootProps,
          ref: (node: HTMLDivElement | null) => {
            refs.setReference(node);
            return rootProps.ref(node);
          },
        };

        if (!closeMenuRef.current) {
          closeMenuRef.current = closeMenu;
        }

        const downshiftValue = inputValue ?? '';

        const { onClear: inputOnClear, clearable: inputClearable, ...restInputProps } = inputProps;

        const hasSelectedValue = value !== null;
        const shouldShowClear = inputClearable && hasSelectedValue;

        const handleClear: ComponentProps<typeof FieldText>['onClear'] = (...args) => {
          selectItem(null as T);
          inputOnClear?.(...args);
        };

        const menuElement = (
          <AutocompleteMenu
            isOpen={isOpen}
            isDropdownMode={isDropdownMode}
            style={floatingStyles}
            ref={refs.setFloating}
            portalMenuAttribute={Boolean(menuPortalRoot) ? AUTOCOMPLETE_PORTAL_MENU_ATTR : null}
            minLength={minLength}
            inputValue={(inputValue || '').trim()}
            getItemProps={getOptionProps(getItemProps, highlightedIndex, value)}
            parseValueToString={parseValueToString}
            optionVariant={optionVariant}
            createWithoutConfirmation={createWithoutConfirmation}
            className={menuClassName}
            options={options}
            newItemButtonText={newItemButtonText}
            optionsMaxHeight={optionsMaxHeight}
            {...props}
          />
        );

        return (
          <>
            <div className={cx('input-wrapper')} {...modifiedRootProps}>
              <FieldText
                {...getInputProps({
                  placeholder,
                  maxLength: maxLength || undefined,
                  onFocus: () => {
                    if (isDropdownMode && !isOpen) {
                      openMenu();
                      setTouch?.(true);
                    }
                    onFocus();
                  },
                  ref: refFunction,
                  onKeyDown: (event) => {
                    if (event.key === ENTER_KEY_NAME) {
                      event.preventDefault();
                    }

                    if (inputValue && isOpen) {
                      handleKeyDown(event, setHighlightedIndex);
                    }
                  },
                  onBlur: (e: FocusEvent<HTMLInputElement>) => {
                    const trimmed = downshiftValue.trim();
                    const hasValue = !isEmpty(trimmed);
                    const matched = hasValue
                      ? options.find((v) => parseValueToString(v) === trimmed)
                      : undefined;
                    const isCurrentValue =
                      hasValue && value !== null && parseValueToString(value) === trimmed;
                    if (matched) {
                      selectItem(matched);
                    } else if (!skipOptionCreation && createWithoutConfirmation && hasValue) {
                      selectItem(trimmed as unknown as T);
                    } else if (!skipOptionCreation && isCurrentValue) {
                      selectItem(value);
                    } else {
                      selectItem(null as T);
                    }
                    onBlur(e);
                    isOptionUnique?.(
                      hasValue
                        ? !options.some((option) => parseValueToString(option) === trimmed)
                        : null,
                    );
                    if (isDropdownMode && isOpen) {
                      toggleMenu();
                    }
                    setTouch?.(true);
                  },
                  disabled,
                  defaultWidth: false,
                  isRequired,
                  touched,
                  error,
                  ...restInputProps,
                  clearable: shouldShowClear,
                  onClear: shouldShowClear ? handleClear : inputOnClear,
                  endIcon:
                    isDropdownMode && !icon ? (
                      <button
                        type="button"
                        className={cx('dropdown-button', { 'icon-reversed': isOpen })}
                        onClick={() => toggleMenu()}
                        aria-label="Toggle dropdown"
                        aria-expanded={isOpen}
                      >
                        <DropdownIcon />
                      </button>
                    ) : (
                      icon
                    ),
                  minLength: isDropdownMode ? 0 : minLength,
                })}
              />
              {!menuPortalRoot && menuElement}
            </div>
            {menuPortalRoot && createPortal(menuElement, menuPortalRoot)}
          </>
        );
      }}
    </Downshift>
  );
};
