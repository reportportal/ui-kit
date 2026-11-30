import { ReactNode } from '../../../node_modules/react';

export type SegmentedControlValue = string | number;
type SegmentedControlOptionBase = {
    value: SegmentedControlValue;
    icon?: ReactNode;
    disabled?: boolean;
    selected?: boolean;
    className?: string;
};
export type SegmentedControlTextOption = SegmentedControlOptionBase & {
    label: string;
    /** Text shown in a tooltip on hover. */
    tooltip?: string;
};
export type SegmentedControlIconOption = SegmentedControlOptionBase & {
    label?: never;
    icon: ReactNode;
    /** Text shown in a tooltip on hover. It is also the accessible name of the option. */
    tooltip: string;
};
export type SegmentedControlOption = SegmentedControlTextOption | SegmentedControlIconOption;
export interface SegmentedControlProps {
    options: SegmentedControlOption[];
    onChange?: (value: SegmentedControlValue) => void;
    className?: string;
    fullWidth?: boolean;
    ariaLabel?: string;
}
export {};
