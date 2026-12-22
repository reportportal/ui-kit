/*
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

import { describe, expect, it, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { Modal } from '@components/modal';
import { DatePicker } from './datePicker';
import { DATE_PICKER_PORTAL_ATTR } from './constants';

vi.mock('@components/icons', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@components/icons')>();
  return Object.fromEntries(Object.keys(actual).map((name) => [name, () => <span />]));
});

const DISPLAYED_MONTH = new Date(2026, 3, 15);
const MODAL_EXIT_ANIMATION_WAIT_MS = 600;

const getCalendar = () => document.querySelector('.react-datepicker');

const getDay = (day: number) =>
  document.querySelector(
    `.react-datepicker__day--0${day}:not(.react-datepicker__day--outside-month)`,
  ) as HTMLElement;

const openCalendar = async () => {
  await userEvent.click(screen.getByRole('textbox'));
};

describe('DatePicker', () => {
  afterEach(() => {
    cleanup();
    document.body.innerHTML = '';
  });

  describe('popperPortalRoot', () => {
    it('renders the calendar next to the input when popperPortalRoot is not provided', async () => {
      const { container } = render(<DatePicker value={DISPLAYED_MONTH} />);

      await openCalendar();

      const calendar = getCalendar();
      expect(calendar).toBeInTheDocument();
      expect(container).toContainElement(calendar as HTMLElement);
      expect(document.querySelector(`[${DATE_PICKER_PORTAL_ATTR}]`)).toBeNull();
    });

    it('renders the calendar into popperPortalRoot when provided', async () => {
      const portalRoot = document.createElement('div');
      document.body.appendChild(portalRoot);
      const { container } = render(
        <DatePicker value={DISPLAYED_MONTH} popperPortalRoot={portalRoot} />,
      );

      expect(portalRoot).toBeEmptyDOMElement();

      await openCalendar();

      const calendar = getCalendar() as HTMLElement;
      expect(portalRoot).toContainElement(calendar);
      expect(container).not.toContainElement(calendar);
      expect(calendar.closest(`[${DATE_PICKER_PORTAL_ATTR}]`)).not.toBeNull();
    });

    it('selects a date by clicking a day in the portaled calendar', async () => {
      const onChange = vi.fn();
      const portalRoot = document.createElement('div');
      document.body.appendChild(portalRoot);
      render(
        <DatePicker value={DISPLAYED_MONTH} onChange={onChange} popperPortalRoot={portalRoot} />,
      );

      await openCalendar();
      await userEvent.click(getDay(20));

      expect(onChange).toHaveBeenCalledTimes(1);
      expect(onChange.mock.calls[0][0]).toEqual(new Date(2026, 3, 20));
    });

    it('keeps the portaled calendar open while switching months in range mode', async () => {
      const onChange = vi.fn();
      render(
        <DatePicker
          selectsRange
          value={[DISPLAYED_MONTH, null]}
          onChange={onChange}
          popperPortalRoot={document.body}
        />,
      );

      await openCalendar();
      await userEvent.click(screen.getByRole('button', { name: 'Next Months' }));

      expect(getCalendar()).toBeInTheDocument();
      expect(onChange).not.toHaveBeenCalled();
    });

    it('does not close the parent Modal when clicking inside the portaled calendar', async () => {
      const onChange = vi.fn();
      const onClose = vi.fn();
      render(
        <Modal title="Milestone" onClose={onClose} scrollable>
          <DatePicker
            value={DISPLAYED_MONTH}
            onChange={onChange}
            popperPortalRoot={document.body}
          />
        </Modal>,
      );

      await openCalendar();
      const modalWindow = screen.getByText('Milestone').closest('[tabindex="0"]') as HTMLElement;
      expect(modalWindow).not.toContainElement(getCalendar() as HTMLElement);

      await userEvent.click(getDay(20));

      expect(onChange).toHaveBeenCalledTimes(1);
      // Modal calls onClose only after its 0.3s exit animation, so give it time to run
      await new Promise((resolve) => setTimeout(resolve, MODAL_EXIT_ANIMATION_WAIT_MS));
      expect(onClose).not.toHaveBeenCalled();
      expect(screen.getByText('Milestone')).toBeInTheDocument();
    });
  });
});
