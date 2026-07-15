import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import PropertyDetails from './PropertyDetails';

it('renders the selected property details', () => {
  render(
    <MemoryRouter initialEntries={['/property/1']}>
      <Routes>
        <Route path="/property/:id" element={<PropertyDetails />} />
      </Routes>
    </MemoryRouter>
  );

  expect(screen.getByText('Modern 2 Bedroom Apartment')).toBeInTheDocument();
  expect(screen.getByText('KSh 25,000 / Month')).toBeInTheDocument();
});
