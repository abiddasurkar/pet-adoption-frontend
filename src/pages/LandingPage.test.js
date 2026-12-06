import React from 'react';
import '@testing-library/jest-dom';
import { render, act } from '@testing-library/react';
import LandingPage from './LandingPage';
import { PetsContext } from '../context/PetsContext';

jest.mock('axios', () => ({
  create: () => ({
    interceptors: {
      request: { use: jest.fn() },
      response: { use: jest.fn() },
    },
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn(),
  }),
}));

jest.mock('../components/PetCard', () => () => <div data-testid="pet-card" />);
jest.mock('../components/SearchBar', () => () => <div data-testid="search-bar" />);
jest.mock('../components/FilterSidebar', () => () => <div data-testid="filter-sidebar" />);

describe('LandingPage', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    global.fetch = jest.fn();
    HTMLMediaElement.prototype.play = jest.fn(() => Promise.resolve());
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  test('renders video directly without CORS fetch preload or crossOrigin attribute', () => {
    const fetchPets = jest.fn();
    const { container } = render(
      <PetsContext.Provider
        value={{
          filteredPets: [],
          currentPage: 1,
          totalPages: 1,
          isLoading: false,
          error: null,
          fetchPets,
          goToPage: jest.fn(),
        }}
      >
        <LandingPage />
      </PetsContext.Provider>
    );

    expect(fetchPets).toHaveBeenCalledWith(1);
    expect(global.fetch).not.toHaveBeenCalled();

    act(() => {
      jest.advanceTimersByTime(2000);
    });

    const video = container.querySelector('video');
    expect(video).toBeInTheDocument();
    expect(video.getAttribute('src')).toContain('videos.pexels.com');
    expect(video.hasAttribute('crossorigin')).toBe(false);
    expect(global.fetch).not.toHaveBeenCalled();
  });
});
