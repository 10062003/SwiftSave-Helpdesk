import {
  ChakraProvider,
  ColorModeScript,
  useColorMode,
} from "@chakra-ui/react";
import { Toaster } from "sonner";
import Home from "./pages/Home";
import theme from "./theme";

function ToasterWrapper() {
  const { colorMode } = useColorMode();

  return (
    <Toaster
      richColors
      position="top-right"
      theme={colorMode === "dark" ? "dark" : "light"}
    />
  );
}

function App() {
  return (
    <>
      <ColorModeScript initialColorMode={theme.config.initialColorMode} />
      <ChakraProvider theme={theme}>
        <ToasterWrapper />
        <Home />
      </ChakraProvider>
    </>
  );
}

export default App;
