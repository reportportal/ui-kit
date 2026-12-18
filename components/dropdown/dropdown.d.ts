import { ReactNode, FC, ComponentPropsWithRef } from '../../../node_modules/react';
import { Placement } from '@floating-ui/react-dom';
import { DropdownVariant, RenderDropdownOption, DropdownOptionType, DropdownValue } from './types';

export interface DropdownProps extends Omit<ComponentPropsWithRef<'div'>, 'onChange' | 'onFocus' | 'onBlur' | 'title'> {
    options?: DropdownOptionType[];
    value?: DropdownValue | DropdownValue[];
    disabled?: boolean;
    error?: string;
    mobileDisabled?: boolean;
    title?: string;
    touched?: boolean;
    icon?: ReactNode;
    variant?: DropdownVariant;
    placeholder?: string;
    transparentBackground?: boolean;
    className?: string;
    toggleButtonClassName?: string;
    selectListClassName?: string;
    label?: ReactNode;
    isRequired?: boolean;
    onChange?: (value: DropdownValue | DropdownValue[]) => void;
    onFocus?: () => void;
    onBlur?: () => void;
    renderOption?: RenderDropdownOption;
    isListWidthLimited?: boolean;
    multiSelect?: boolean;
    optionAll?: DropdownOptionType;
    isOptionAllVisible?: boolean;
    onSelectAll?: () => void;
    formatDisplayedValue?: (value: string | undefined) => string;
    notScrollable?: boolean;
    footer?: ReactNode | ((closeHandler: () => void) => ReactNode);
    placement?: Placement;
    fallbackPlacements?: Placement[];
    /**
     * For nested options: whether to include parent group values in the onChange callback
     * when all children are selected. Default: false (only leaf values are included)
     */
    includeGroupValue?: boolean;
    /** Whether to show a clear button to reset the selection */
    clearable?: boolean;
    /** Callback fired when the clear button is clicked */
    onClear?: () => void;
    /** ARIA label for the clear button */
    clearButtonAriaLabel?: string;
    /**
     * Portal root element for dropdown menu rendering.
     * When provided, the menu will be rendered in this element using React Portal.
     * Useful for preventing clipping in containers with overflow: hidden (e.g., Modal, SidePanel).
     * @example menuPortalRoot={document.body}
     */
    menuPortalRoot?: Element;
    menuMatchTriggerWidth?: boolean;
    /**
     * Portal root for the Tooltip shown on disabled options that have an explicit `title`.
     * When omitted, defaults to `document.body` in the browser (guarded for SSR).
     */
    disabledOptionTooltipPortalRoot?: Element;
    /** Whether to render selected values as tags using AdaptiveTagList (only for multiSelect mode) */
    isMultiSelectWithTags?: boolean;
    /** Message to display when no options match the search term */
    noMatchesMessage?: string;
    /**
     * Options shown above the list, always visible and never filtered by search.
     * Selecting a pinned option clears all other values; selecting a regular option clears pinned ones.
     * @example pinnedOptions={[{ value: 'all', label: 'All' }]}
     */
    pinnedOptions?: DropdownOptionType[];
    /** Whether to show a search field inside the menu (ignored with isMultiSelectWithTags) */
    isMenuSearchVisible?: boolean;
    /** Placeholder of the menu search field */
    menuSearchPlaceholder?: string;
}
export declare const Dropdown: FC<DropdownProps>;
