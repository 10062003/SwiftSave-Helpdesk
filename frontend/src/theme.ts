import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  config: {
    initialColorMode: "dark",
    useSystemColorMode: false,
  },
  fonts: {
    heading: `'Inter', -apple-system, sans-serif`,
    body: `'Inter', -apple-system, sans-serif`,
  },
  colors: {
    brand: {
      50: "#f8fafc",
      100: "#f1f5f9",
      200: "#e2e8f0",
      300: "#cbd5e1",
      400: "#94a3b8",
      500: "#64748b",
      600: "#475569",
      700: "#334155",
      800: "#1e293b",
      900: "#0f172a",
    },
  },
  styles: {
    global: {
      body: {
        bg: "#f1f5f9",
        color: "brand.900",
      },
    },
  },
  components: {
    Heading: {
      baseStyle: {
        color: "brand.800",
        letterSpacing: "-0.02em",
      },
    },
  },
});

export default theme;
