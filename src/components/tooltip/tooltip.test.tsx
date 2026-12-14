import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { Tooltip } from './tooltip';

describe('Tooltip Component', () => {
  describe('Accessibility', () => {
    it('renders an unnamed wrapper without a role by default', () => {
      render(
        <Tooltip content="Tooltip text">
          <span>Trigger</span>
        </Tooltip>,
      );
      const wrapper = screen.getByText('Trigger').parentElement;

      expect(wrapper).not.toHaveAttribute('role');
      expect(wrapper).not.toHaveAttribute('aria-label');
      expect(wrapper).not.toHaveAttribute('aria-describedby');
    });

    it('applies wrapperRole and wrapperAriaLabel to the focusable wrapper', () => {
      render(
        <Tooltip content="Tooltip text" wrapperRole="button" wrapperAriaLabel="Widget details">
          <svg />
        </Tooltip>,
      );
      const trigger = screen.getByRole('button', { name: 'Widget details' });

      expect(trigger).toHaveAttribute('tabindex', '0');
    });

    it('describes the wrapper by the tooltip while it is open', async () => {
      render(
        <Tooltip content="Tooltip text" wrapperRole="button" wrapperAriaLabel="Widget details">
          <svg />
        </Tooltip>,
      );
      const trigger = screen.getByRole('button', { name: 'Widget details' });

      await userEvent.hover(trigger);
      const tooltip = await screen.findByRole('tooltip');

      expect(tooltip).toHaveTextContent('Tooltip text');
      expect(trigger).toHaveAttribute('aria-describedby', tooltip.id);
      expect(trigger).toHaveAccessibleDescription('Tooltip text');

      await userEvent.unhover(trigger);

      expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
      expect(trigger).not.toHaveAttribute('aria-describedby');
    });

    it('opens the tooltip when the wrapper receives keyboard focus', async () => {
      render(
        <Tooltip content="Tooltip text" wrapperRole="button" wrapperAriaLabel="Widget details">
          <svg />
        </Tooltip>,
      );

      await userEvent.tab();

      expect(screen.getByRole('button', { name: 'Widget details' })).toHaveFocus();
      expect(await screen.findByRole('tooltip')).toHaveTextContent('Tooltip text');
    });
  });
});
