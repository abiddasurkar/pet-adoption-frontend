import React from 'react';
import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import StatusBadge from './StatusBadge';
import ConfirmDialog from './ConfirmDialog';
import EmptyState from './EmptyState';
import PetCardSkeleton from './PetCardSkeleton';

describe('Enhanced UI Components', () => {
  test('StatusBadge renders normalized status label', () => {
    render(<StatusBadge status="not_available" />);
    expect(screen.getByText('not available')).toBeInTheDocument();
  });

  test('ConfirmDialog triggers confirm and cancel callbacks', () => {
    const onConfirm = jest.fn();
    const onCancel = jest.fn();
    render(
      <ConfirmDialog
        isOpen
        title="Delete Pet"
        message="Are you sure?"
        onConfirm={onConfirm}
        onCancel={onCancel}
      />
    );
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Confirm'));
    expect(onConfirm).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByText('Cancel'));
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  test('EmptyState renders action button and fires callback', () => {
    const onAction = jest.fn();
    render(
      <EmptyState
        title="No pets"
        description="Reset filters"
        actionLabel="Clear"
        onAction={onAction}
      />
    );
    fireEvent.click(screen.getByText('Clear'));
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  test('PetCardSkeleton renders requested number of skeleton cards', () => {
    const { container } = render(<PetCardSkeleton count={3} />);
    expect(container.querySelectorAll('.animate-pulse').length).toBe(3);
  });
});
