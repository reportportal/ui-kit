/*!
 * Copyright 2026 EPAM Systems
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

import { ReactNode } from 'react';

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
