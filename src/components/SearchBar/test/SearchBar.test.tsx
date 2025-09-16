/// <reference types="jest" />

import React, { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SearchBar from '../SearchBar'; // <- OJO: ruta relativa desde /test

// Pequeño wrapper controlado para simular el padre real
const ControlledSearchBar = ({ initial = '', onChangeMock }: { initial?: string; onChangeMock: jest.Mock }) => {
  const [term, setTerm] = useState(initial);
  return (
    <SearchBar
      searchTerm={term}
      onSearchChange={(next) => {
        setTerm(next);       // actualiza el value controlado
        onChangeMock(next);  // y además lo exponemos al mock
      }}
    />
  );
};

describe('SearchBar', () => {
  test('dispara onSearchChange al tipear y con el texto correcto', async () => {
    const user = userEvent.setup();
    const onSearchChange = jest.fn();

    render(<ControlledSearchBar initial="" onChangeMock={onSearchChange} />);

    const input = screen.getByPlaceholderText(/find your character/i);

    await user.type(input, 'Morty');

    // se llama una vez por tecla
    expect(onSearchChange).toHaveBeenCalledTimes('Morty'.length);

    // el último valor fue el texto completo
    expect(onSearchChange).toHaveBeenLastCalledWith('Morty');

    // y el input, al ser controlado, muestra el valor completo
    expect(input).toHaveValue('Morty');
  });

  test('renderiza el input con el placeholder', () => {
    render(<ControlledSearchBar initial="" onChangeMock={jest.fn()} />);
    expect(screen.getByPlaceholderText(/find your character/i)).toBeInTheDocument();
  });

  test('muestra el valor recibido por props', () => {
    render(<ControlledSearchBar initial="Rick" onChangeMock={jest.fn()} />);
    const input = screen.getByPlaceholderText(/find your character/i) as HTMLInputElement;
    expect(input).toHaveValue('Rick');
  });

  test('incluye el ícono de búsqueda (svg) en el markup', () => {
    const { container } = render(<ControlledSearchBar initial="" onChangeMock={jest.fn()} />);
    expect(container.querySelector('svg')).toBeTruthy();
  });
});
