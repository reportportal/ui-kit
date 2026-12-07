import { ComponentProps, FocusEvent, ReactNode, Ref } from '../../../../node_modules/react';
import { default as Downshift, DownshiftState, StateChangeOptions } from 'downshift';
import { Placement } from '@floating-ui/react';
import { default as FieldText } from '../../fieldText';
import { AutocompleteMenu } from '../common/autocompleteMenu';
import { GetItemPropsT } from '../types';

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
    renderOption?: (value: T, index: number, isNew: boolean, getItemProps: GetItemPropsT<T>) => ReactNode;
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
    stateReducer?: (state: DownshiftState<T>, changes: StateChangeOptions<T>) => Partial<StateChangeOptions<T>>;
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
export declare const SingleAutocomplete: <T>(componentProps: SingleAutocompleteProps<T>) => import("react/jsx-runtime").JSX.Element;
