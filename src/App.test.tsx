// @vitest-environment jsdom

import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import bundles from './bundles';
import App from './App';
import { afterEach, beforeEach, expect, test } from 'vitest';

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  localStorage.clear();
});

test('renders the Stardew Valley bundle logger', () => {
  render(<App />);

  expect(
    screen.getByRole('heading', { name: 'Stardew Valley Item Logger' })
  ).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'All Seasons' })).toBeInTheDocument();
  expect(
    screen.getByRole('heading', { name: bundles[0].name })
  ).toBeInTheDocument();
});

test('shows year-round items when a season filter is selected', () => {
  const constructionBundle = bundles.find(bundle => bundle.name === 'Construction Bundle');
  if (!constructionBundle) throw new Error('Construction Bundle not found');
  const yearRoundItemLabel = constructionBundle.items[0].label;
  render(<App />);
  fireEvent.click(screen.getByRole('radio', { name: /Spring/ }));

  expect(screen.getAllByText(yearRoundItemLabel).length).toBeGreaterThan(0);
});

test('marks gold-quality items in the Quality Crops Bundle', () => {
  const qualityCropsBundle = bundles.find(bundle => bundle.name === 'Quality Crops Bundle');
  if (!qualityCropsBundle) throw new Error('Quality Crops Bundle not found');
  expect(qualityCropsBundle.items.filter(item => item.isStarred)).toHaveLength(4);

  const { container } = render(<App />);
  expect(container.querySelectorAll('.item-img-star')).toHaveLength(4);
});
