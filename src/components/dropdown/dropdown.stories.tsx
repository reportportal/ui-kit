import type { Meta, StoryObj } from '@storybook/react';
import { FC, useState } from 'react';
import { Dropdown, DropdownProps } from './dropdown';
import { DropdownValue } from '@components/dropdown/types';
import { Button } from '@components/button';
import './stories.scss';

const nestedOptions = [
  { value: 'option-1', label: 'Option 1' },
  { value: 'option-2', label: 'Option 2' },
  {
    value: 'group-a',
    label: 'Group A',
    children: [
      { value: 'group-a-option-1', label: 'Group A Option 1' },
      { value: 'group-a-option-2', label: 'Group A Option 2' },
      { value: 'group-a-option-3', label: 'Group A Option 3' },
    ],
  },
  {
    value: 'group-b',
    label: 'Group B',
    children: [
      { value: 'group-b-option-1', label: 'Group B Option 1' },
      { value: 'group-b-option-2', label: 'Group B Option 2' },
      { value: 'group-b-option-3', label: 'Group B Option 3' },
    ],
  },
  { value: 'option-3', label: 'Option 3' },
  { value: 'option-4', label: 'Option 4' },
];

const meta: Meta<typeof Dropdown> = {
  title: 'Controls/Dropdown',
  component: Dropdown,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: {
    options: [
      { value: 1, label: 'One' },
      { value: 2, label: 'Two' },
      { value: 4, label: '4' },
      { value: 5, label: '5' },
      { value: 6, label: '6' },
      { value: 7, label: '7' },
      { value: 8, label: '8' },
      { value: 9, label: '9' },
    ],
    onChange: () => {},
  },
};

export default meta;

type Story = StoryObj<typeof Dropdown>;

interface FooterApplyProps {
  selected: number;
  total: number;
  onApply: () => void;
}

const FooterApply: FC<FooterApplyProps> = ({ selected, total, onApply }) => {
  return (
    <div className={'apply-container'}>
      <p className={'info-text'}>{`${selected} of ${total} selected`}</p>
      <Button onClick={onApply} variant={'text'}>
        Apply
      </Button>
    </div>
  );
};

export const Default: Story = {
  render: (args: DropdownProps) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [selectedValue, setSelectedValue] = useState<DropdownValue>(
      (args.value as DropdownValue) ?? (args.options?.[0]?.value as DropdownValue) ?? '',
    );

    return (
      <Dropdown
        {...args}
        value={selectedValue}
        onChange={(nextValue) => {
          if (!Array.isArray(nextValue)) {
            setSelectedValue(nextValue);
          }
        }}
      />
    );
  },
  args: {
    placeholder: 'Select value',
  },
};

export const MultiSelect: Story = {
  render: (args: DropdownProps) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [selectedValues, setSelectedValues] = useState<DropdownValue | DropdownValue[]>([]);

    return (
      <div>
        <Dropdown
          {...args}
          onChange={(value) => {
            setSelectedValues(value);
          }}
          value={selectedValues}
          footer={
            <FooterApply
              selected={Array.isArray(selectedValues) ? selectedValues.length : 0}
              total={args.options?.length ?? 0}
              onApply={() => {}}
            />
          }
        />
      </div>
    );
  },
  args: {
    options: [
      { value: 1, label: 'One' },
      { value: 2, label: 'Two' },
      { value: '', label: 'Nullable' },
      { value: 4, label: '4' },
      { value: 5, label: '5' },
      { value: 6, label: '6' },
      { value: 7, label: '7' },
      { value: 8, label: '8' },
      { value: 9, label: '9' },
    ],
    className: 'dropdown-default',
    value: 1,
    multiSelect: true,
    placeholder: 'Select value',
    isOptionAllVisible: true,
    optionAll: { value: 'all', label: 'All' },
    clearable: true,
    onClear: () => {},
  },
};

export const MultiSelectWithTags: Story = {
  render: (args: DropdownProps) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [selectedValues, setSelectedValues] = useState<DropdownValue | DropdownValue[]>([]);

    return (
      <div>
        <Dropdown
          {...args}
          onChange={(value) => {
            setSelectedValues(value);
          }}
          value={selectedValues}
          footer={
            <FooterApply
              selected={Array.isArray(selectedValues) ? selectedValues.length : 0}
              total={args.options?.length ?? 0}
              onApply={() => {}}
            />
          }
        />
      </div>
    );
  },
  args: {
    options: [
      { value: 1, label: 'Product Bug' },
      { value: 2, label: 'Automation Bug' },
      { value: 3, label: 'System Issue' },
      { value: 4, label: 'To Investigate' },
      { value: 5, label: 'No Defect' },
      { value: 6, label: 'Performance' },
      { value: 7, label: 'Security' },
      { value: 8, label: 'UI/UX Issue' },
      { value: 9, label: 'Documentation' },
    ],
    className: 'dropdown-default',
    multiSelect: true,
    isMultiSelectWithTags: true,
    placeholder: 'Select defect types',
    isOptionAllVisible: true,
    optionAll: { value: 'all', label: 'All' },
    clearable: true,
    onClear: () => {},
  },
};

export const MultiSelectWithPinnedOptionsAndSearch: Story = {
  render: (args: DropdownProps) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [selectedValues, setSelectedValues] = useState<DropdownValue | DropdownValue[]>(['all']);

    return (
      <div className="dropdown-default">
        <Dropdown {...args} value={selectedValues} onChange={setSelectedValues} />
      </div>
    );
  },
  args: {
    options: [
      { value: 'checkout-service', label: 'Checkout Service' },
      { value: 'payments-api', label: 'Payments API' },
      { value: 'mobile-banking', label: 'Mobile Banking' },
      { value: 'customer-portal', label: 'Customer Portal' },
      { value: 'inventory-sync', label: 'Inventory Sync' },
      { value: 'analytics-dashboard', label: 'Analytics Dashboard' },
      { value: 'fraud-detection', label: 'Fraud Detection' },
      { value: 'search-indexer', label: 'Search Indexer' },
      { value: 'notification-hub', label: 'Notification Hub' },
      { value: 'legacy-erp-bridge', label: 'Legacy ERP Bridge' },
      { value: 'data-warehouse', label: 'Data Warehouse' },
      { value: 'partner-gateway', label: 'Partner Gateway' },
      { value: 'hr-onboarding', label: 'HR Onboarding' },
      { value: 'loyalty-rewards', label: 'Loyalty Rewards' },
      { value: 'support-chatbot', label: 'Support Chatbot' },
    ],
    pinnedOptions: [{ value: 'all', label: 'All' }],
    multiSelect: true,
    isMenuSearchVisible: true,
    placeholder: 'Select projects',
  },
};

export const Ghost: Story = {
  args: {
    value: 2,
    variant: 'ghost',
  },
};

export const Disabled: Story = {
  args: {
    value: 3,
    disabled: true,
  },
};

export const NestedMultiSelect: Story = {
  render: (args: DropdownProps) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [selectedValues, setSelectedValues] = useState<DropdownValue | DropdownValue[]>([]);

    return (
      <div className="dropdown-default">
        <Dropdown
          {...args}
          onChange={(nextValue) => {
            setSelectedValues(nextValue);
          }}
          value={selectedValues}
        />
      </div>
    );
  },
  args: {
    options: nestedOptions,
    multiSelect: true,
    placeholder: 'Select value',
    isOptionAllVisible: false,
    includeGroupValue: false,
    variant: 'default',
    isListWidthLimited: false,
    optionAll: {
      label: 'all',
      value: 'all',
    },
    clearable: true,
    onClear: () => {},
  },
};

export const NestedMultiSelectWithTags: Story = {
  render: (args: DropdownProps) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [selectedValues, setSelectedValues] = useState<DropdownValue | DropdownValue[]>([]);

    return (
      <div className="dropdown-default">
        <Dropdown
          {...args}
          onChange={(nextValue) => {
            setSelectedValues(nextValue);
          }}
          value={selectedValues}
        />
      </div>
    );
  },
  args: {
    options: nestedOptions,
    multiSelect: true,
    isMultiSelectWithTags: true,
    placeholder: 'Select options',
    isOptionAllVisible: false,
    includeGroupValue: false,
    variant: 'default',
    isListWidthLimited: false,
    optionAll: {
      label: 'all',
      value: 'all',
    },
    clearable: true,
    onClear: () => {},
  },
};

export const WithMenuPortal: Story = {
  render: (args: DropdownProps) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [selectedValue, setSelectedValue] = useState<DropdownValue | DropdownValue[]>('');

    return (
      <div className="dropdown-default" style={{ width: '300px' }}>
        <p style={{ marginBottom: '16px' }}>
          This example demonstrates dropdown menu rendering in a portal to prevent clipping and
          overflow issues when the dropdown is inside a container with overflow hidden (e.g., Modal,
          SidePanel).
        </p>
        <p style={{ marginBottom: '16px', fontSize: '14px', color: '#666' }}>
          <strong>When to use:</strong> Use <code>menuPortalRoot</code> when the dropdown is inside
          a container with <code>overflow: hidden</code> (e.g., Modal, SidePanel) to prevent menu
          clipping. The scroll position is automatically preserved when opening the dropdown in a
          portal.
        </p>
        <Dropdown
          {...args}
          onChange={(nextValue) => {
            setSelectedValue(nextValue);
          }}
          value={selectedValue}
          menuPortalRoot={document.body}
        />
      </div>
    );
  },
  args: {
    options: [
      { value: 'option-1', label: 'Option 1' },
      { value: 'option-2', label: 'Option 2' },
      { value: 'option-3', label: 'Option 3' },
      { value: 'option-4', label: 'Option 4' },
      { value: 'option-5', label: 'Option 5' },
      { value: 'option-6', label: 'Option 6' },
    ],
    placeholder: 'Select value',
  },
  parameters: {
    docs: {
      source: {
        code: `const [selectedValue, setSelectedValue] = useState('');

return (
  <div style={{ width: '300px' }}>
    <Dropdown
      options={[
        { value: 'option-1', label: 'Option 1' },
        { value: 'option-2', label: 'Option 2' },
        { value: 'option-3', label: 'Option 3' },
        { value: 'option-4', label: 'Option 4' },
        { value: 'option-5', label: 'Option 5' },
        { value: 'option-6', label: 'Option 6' },
      ]}
      placeholder="Select value"
      value={selectedValue}
      onChange={(nextValue) => setSelectedValue(nextValue)}
      menuPortalRoot={document.body}
    />
  </div>
);`,
        language: 'tsx',
      },
    },
  },
};

export const RequiredWithError: Story = {
  render: (args) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [selectedValue, setSelectedValue] = useState<DropdownValue | DropdownValue[]>(
      args.value || [],
    );
    const hasError = Array.isArray(selectedValue) ? selectedValue.length === 0 : !selectedValue;

    return (
      <div style={{ width: '300px' }}>
        <Dropdown
          {...args}
          value={selectedValue}
          onChange={setSelectedValue}
          error={hasError ? args.error : undefined}
          touched
        />
      </div>
    );
  },
  args: {
    label: 'Criteria for widget',
    isRequired: true,
    multiSelect: true,
    isOptionAllVisible: true,
    error: 'Field is required',
    placeholder: 'Select criteria',
    options: [
      { value: 'option-1', label: 'Option 1' },
      { value: 'option-2', label: 'Option 2' },
      { value: 'option-3', label: 'Option 3' },
    ],
  },
};
