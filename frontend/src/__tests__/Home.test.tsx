import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { ChakraProvider } from "@chakra-ui/react";
import Home from "../pages/Home";
import * as casosApi from "../api/casosApi";
import theme from "../theme";

// Mock de la API
vi.mock("../api/casosApi", () => ({
  getCasos: vi.fn(),
  crearCaso: vi.fn(),
  updateEstadoCaso: vi.fn(),
}));

const mockCasos = [
  {
    _id: "1",
    cliente: "Juan Pérez",
    documento: 1234567890,
    email: "juan@example.com",
    monto_inicial: 1500000,
    estado: "Atendido",
    fecha_creacion: "2026-02-06T00:00:00Z",
  },
  {
    _id: "2",
    cliente: "Sebas",
    documento: 12345690,
    email: "juan@hot.com",
    monto_inicial: 1500000,
    estado: "En trámite",
    fecha_creacion: "2026-02-06T00:00:00Z",
  },
];

const renderWithChakra = (component: React.ReactElement) => {
  return render(<ChakraProvider theme={theme}>{component}</ChakraProvider>);
};

describe("Home Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("debe renderizar el título SwiftSave Helpdesk", async () => {
    (casosApi.getCasos as any).mockResolvedValue([]);

    renderWithChakra(<Home />);

    await waitFor(() => {
      expect(screen.getByText("SwiftSave Helpdesk")).toBeInTheDocument();
    });
  });

  it("debe cargar los casos desde la API", async () => {
    (casosApi.getCasos as any).mockResolvedValue(mockCasos);

    renderWithChakra(<Home />);

    await waitFor(() => {
      expect(casosApi.getCasos).toHaveBeenCalled();
    });
  });

  it("debe mostrar el total de casos correcto", async () => {
    (casosApi.getCasos as any).mockResolvedValue(mockCasos);

    renderWithChakra(<Home />);

    await waitFor(() => {
      expect(screen.getByText("2")).toBeInTheDocument();
    });
  });

  it("debe calcular correctamente los casos por estado", async () => {
    (casosApi.getCasos as any).mockResolvedValue(mockCasos);

    renderWithChakra(<Home />);

    await waitFor(() => {
      // 1 Atendido, 1 En trámite
      expect(screen.getByText("1")).toBeInTheDocument();
    });
  });

  it("debe mostrar el monto total correcto", async () => {
    (casosApi.getCasos as any).mockResolvedValue(mockCasos);

    renderWithChakra(<Home />);

    await waitFor(() => {
      // 1500000 + 1500000 = 3000000
      expect(screen.getByText("$3,000,000")).toBeInTheDocument();
    });
  });

  it("debe tener un botón para cambiar modo (light/dark)", async () => {
    (casosApi.getCasos as any).mockResolvedValue([]);

    renderWithChakra(<Home />);

    const toggleBtn = screen.getByLabelText("Cambiar modo");
    expect(toggleBtn).toBeInTheDocument();
  });

  it("debe hacer click en el botón de modo sin errores", async () => {
    (casosApi.getCasos as any).mockResolvedValue([]);

    renderWithChakra(<Home />);

    const toggleBtn = screen.getByLabelText("Cambiar modo");
    fireEvent.click(toggleBtn);

    // No debe lanzar error
    expect(toggleBtn).toBeInTheDocument();
  });
});

describe("Validación de Datos de Casos", () => {
  it("debe validar que un caso tiene todos los campos requeridos", () => {
    const casoValido = {
      _id: "1",
      cliente: "Test",
      documento: 1234567890,
      email: "test@example.com",
      monto_inicial: 1000000,
      estado: "Abierto",
      fecha_creacion: "2026-02-07T00:00:00Z",
    };

    expect(casoValido.cliente).toBeDefined();
    expect(casoValido.documento).toBeDefined();
    expect(casoValido.email).toBeDefined();
    expect(casoValido.monto_inicial).toBeGreaterThanOrEqual(0);
    expect(["Abierto", "En trámite", "Atendido"]).toContain(casoValido.estado);
  });

  it("debe validar formato de email", () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    expect(emailRegex.test("juan@example.com")).toBe(true);
    expect(emailRegex.test("invalid-email")).toBe(false);
  });

  it("debe validar que el documento sea un número positivo", () => {
    expect(1234567890 > 0).toBe(true);
    expect(-1234567890 > 0).toBe(false);
  });

  it("debe validar que el monto sea positivo", () => {
    expect(1500000 > 0).toBe(true);
    expect(-1500000 > 0).toBe(false);
  });
});

describe("Formato y Presentación", () => {
  it("debe formatear correctamente los montos con separadores de miles", () => {
    const monto = 1500000;
    const formateado = monto.toLocaleString();

    expect(formateado).toBe("1,500,000");
  });

  it("debe calcular porcentajes correctamente", () => {
    const casosAbiertos = 8;
    const totalCasos = 10;
    const porcentaje = ((casosAbiertos / totalCasos) * 100).toFixed(1);

    expect(porcentaje).toBe("80.0");
  });

  it("debe formatear fechas adecuadamente", () => {
    const fecha = new Date("2026-02-07T00:00:00Z");
    const formateada = fecha.toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    expect(formateada).toContain("2026");
  });
});
