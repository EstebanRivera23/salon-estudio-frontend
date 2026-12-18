import { render, screen, waitFor, within } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';

const mockStudent = {
  uid: 'uid-est-1',
  nombres: 'Juan Pablo',
  apellidos: 'Montealegre',
  username: 'juanpa',
  avatar: '🚀',
  correo: 'juan.montealegre@correounivalle.edu.co',
};

describe('Declaración de accesibilidad (US-15, S6-C06)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    window.localStorage?.clear?.();
  });

  it('se publica en /accesibilidad con su título, encabezados y sin violaciones axe', async () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/accesibilidad']}>
        <App />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { level: 1, name: /^Declaración de accesibilidad$/i })
    ).toBeInTheDocument();
    for (const nombre of [
      /Estado de cumplimiento/i,
      /Lo que puedes esperar/i,
      /Teclas útiles/i,
      /Limitaciones conocidas/i,
      /Cómo lo revisamos/i,
      /Encontraste una barrera/i,
    ]) {
      expect(screen.getByRole('heading', { level: 2, name: nombre })).toBeInTheDocument();
    }
    expect(screen.getByText(/parcialmente conforme/i)).toBeInTheDocument();
    expect(screen.getByRole('table', { name: /Teclas para usar Tuga sin mouse/i })).toBeInTheDocument();
    await waitFor(() =>
      expect(document.title).toBe('Declaración de accesibilidad · Tuga - Salón de Estudio')
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('el enlace para reportar una barrera avisa que abre otra pestaña', () => {
    render(
      <MemoryRouter initialEntries={['/accesibilidad']}>
        <App />
      </MemoryRouter>
    );

    const reporte = screen.getByRole('link', { name: /abrir un reporte en el repositorio/i });
    expect(reporte).toHaveAttribute('target', '_blank');
    expect(reporte).toHaveAccessibleName(/se abre en una pestaña nueva/i);
  });

  it('el pie de las páginas públicas enlaza la declaración', () => {
    render(
      <MemoryRouter initialEntries={['/ayuda']}>
        <App />
      </MemoryRouter>
    );

    const pie = screen.getByRole('navigation', { name: /Enlaces secundarios/i });
    expect(within(pie).getByRole('link', { name: /^Accesibilidad$/i })).toHaveAttribute(
      'href',
      '/accesibilidad'
    );
    expect(
      screen.getByRole('link', { name: /^Declaración de accesibilidad$/i })
    ).toHaveAttribute('href', '/accesibilidad');
  });

  it('dentro de la app el menú lateral también lleva a la declaración', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(
      async () =>
        new Response(JSON.stringify({ salas: [] }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        })
    );

    render(
      <MemoryRouter initialEntries={['/accesibilidad']}>
        <App authOverrides={{ initialStatus: 'authenticated', initialUser: mockStudent }} />
      </MemoryRouter>
    );

    const lateral = screen.getByRole('complementary', { name: /Menú lateral/i });
    const enlace = within(lateral).getByRole('link', { name: /^Accesibilidad$/i });
    expect(enlace).toHaveAttribute('href', '/accesibilidad');
    expect(enlace).toHaveAttribute('aria-current', 'page');
    expect(
      await screen.findByRole('heading', { level: 1, name: /^Declaración de accesibilidad$/i })
    ).toBeInTheDocument();
  });
});
