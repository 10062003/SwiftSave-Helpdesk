import { useEffect, useState } from "react";
import {
  getCasos,
  crearCaso,
  updateEstadoCaso,
  eliminarCaso,
} from "../api/casosApi";
import type { Caso } from "../types/caso";
import CasoForm from "../components/CasoForm";
import CasosCards from "../components/CasosCards";
import {
  Container,
  Heading,
  Spinner,
  Center,
  useDisclosure,
  useColorMode,
  VStack,
  Stack,
  HStack,
  Box,
  Text,
  Icon,
  SimpleGrid,
  Card,
  CardBody,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  StatArrow,
  Divider,
  IconButton,
} from "@chakra-ui/react";
import {
  HiSparkles,
  HiCheckCircle,
  HiExclamation,
  HiClock,
  HiMoon,
  HiSun,
} from "react-icons/hi";
import { RiMoneyDollarCircleLine } from "react-icons/ri";
import { toast } from "sonner";

export default function Home() {
  const [casos, setCasos] = useState<Caso[]>([]);
  const [loading, setLoading] = useState(true);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { colorMode, toggleColorMode } = useColorMode();

  const cargarCasos = async () => {
    try {
      const data = await getCasos();
      setCasos(data);
    } catch (error) {
      toast.error("Error al cargar casos", {
        description: "No se pudieron cargar los casos",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarCasos();
  }, []);

  const crear = async (data: {
    cliente: string;
    documento: number;
    email: string;
    monto_inicial: number;
    estado: string;
    _id: "";
    fecha_creacion: string;
  }) => {
    try {
      const nuevoCaso = await crearCaso(data);

      setCasos((prevCasos) => [nuevoCaso, ...prevCasos]);

      toast.success("Caso creado exitosamente", {
        description: `Usuario: ${data.cliente}`,
      });
    } catch (error) {
      toast.error("Error al crear el caso", {
        description: "Intenta nuevamente más tarde",
      });
      throw error;
    }
  };

  const handleEstadoChange = async (id: string, nuevoEstado: string) => {
    // Actualizar optimísticamente el UI
    setCasos((prevCasos) =>
      prevCasos.map((c) => (c._id === id ? { ...c, estado: nuevoEstado } : c)),
    );

    try {
      await updateEstadoCaso(id, nuevoEstado);
      toast.success("Estado actualizado", {
        description: `Nuevo estado: ${nuevoEstado}`,
      });
    } catch (error) {
      // Revertir el cambio si falla
      toast.error("Error al actualizar estado", {
        description: "Revirtiendo cambio...",
      });
      await cargarCasos();
    }
  };

  const handleEliminar = async (id: string) => {
    try {
      await eliminarCaso(id);

      setCasos((prevCasos) => prevCasos.filter((c) => c._id !== id));

      toast.success("Caso eliminado", {
        description: "El caso ha sido eliminado exitosamente",
      });
    } catch (error) {
      toast.error("Error al eliminar caso", {
        description: "No se pudo eliminar el caso",
      });
    }
  };

  const totalCasos = casos.length;
  const casosAbiertos = casos.filter((c) => c.estado === "Abierto").length;
  const casosEnTramite = casos.filter((c) => c.estado === "En trámite").length;
  const casosAtendidos = casos.filter((c) => c.estado === "Atendido").length;
  const montoTotal = casos.reduce((sum, c) => sum + c.monto_inicial, 0);

  return (
    <Box
      bg={colorMode === "light" ? "amber.50" : "gray.900"}
      minH="100vh"
      py={8}
      position="relative"
    >
      <IconButton
        aria-label="Cambiar modo"
        icon={
          colorMode === "light" ? <Icon as={HiMoon} /> : <Icon as={HiSun} />
        }
        onClick={toggleColorMode}
        colorScheme={colorMode === "light" ? "gray" : "whiteAlpha"}
        color={colorMode === "light" ? "black" : "white"}
        bg={colorMode === "light" ? "white" : "gray.800"}
        _hover={{
          bg: colorMode === "light" ? "gray.100" : "gray.700",
        }}
        size="lg"
        borderRadius="full"
        position="absolute"
        top={8}
        left={8}
        zIndex={10}
      />
      <Container maxW="container.xl">
        <Box
          mb={8}
          bgGradient="linear(135deg, blue.800 0%, blue.700 50%, blue.600 100%)"
          p={12}
          borderRadius="2xl"
          boxShadow="lg"
          position="relative"
          overflow="hidden"
        >
          <Box
            position="absolute"
            top="-40%"
            right="-10%"
            width="300px"
            height="300px"
            bg="whiteAlpha.100"
            borderRadius="full"
            filter="blur(80px)"
          />
          <Box
            position="absolute"
            bottom="-30%"
            left="-5%"
            width="250px"
            height="250px"
            bg="whiteAlpha.100"
            borderRadius="full"
            filter="blur(80px)"
          />
          <VStack spacing={3} align="center" position="relative" zIndex={1}>
            <HStack spacing={3} justify="center">
              <Icon as={HiSparkles} boxSize={10} color="white" />
              <Heading
                as="h1"
                size={{ base: "xl", md: "3xl" }}
                color="white"
                fontWeight="extrabold"
                letterSpacing="tight"
                textAlign="center"
              >
                SwiftSave Helpdesk
              </Heading>
            </HStack>
            <Text
              color="whiteAlpha.900"
              fontSize={{ base: "sm", md: "md" }}
              fontWeight="500"
              textAlign="center"
            >
              Sistema de gestión de casos y atención al cliente
            </Text>
          </VStack>
        </Box>

        {loading ? (
          <Center py={20}>
            <VStack spacing={4}>
              <Spinner
                size="xl"
                color="brand.500"
                thickness="4px"
                speed="0.65s"
              />
              <Text
                color={colorMode === "dark" ? "gray.300" : "gray.600"}
                fontSize="sm"
              >
                Cargando casos...
              </Text>
            </VStack>
          </Center>
        ) : (
          <VStack spacing={6} align="stretch">
            <Stack
              direction={{ base: "column", lg: "row" }}
              align="flex-start"
              spacing={6}
            >
              <SimpleGrid
                columns={{ base: 1, md: 2, lg: 2 }}
                spacing={4}
                flex={{ base: 1, lg: 0.4 }}
                width="100%"
              >
                <Card
                  gridColumn={{ base: "auto", md: "span 2" }}
                  bg="white"
                  borderRadius="xl"
                  boxShadow="sm"
                  transition="all 0.3s"
                  _hover={{
                    boxShadow: "md",
                    transform: "translateY(-4px)",
                  }}
                  bgGradient="linear(135deg, blue.700 0%, blue.600 100%)"
                  position="relative"
                  overflow="hidden"
                  borderLeft="none"
                >
                  <Box
                    position="absolute"
                    top="-20%"
                    right="-10%"
                    width="200px"
                    height="200px"
                    bg="whiteAlpha.100"
                    borderRadius="full"
                    filter="blur(60px)"
                  />
                  <CardBody position="relative" zIndex={1}>
                    <Stat>
                      <HStack mb={2}>
                        <Box bg="whiteAlpha.200" p={2} borderRadius="lg">
                          <Icon
                            as={RiMoneyDollarCircleLine}
                            boxSize={5}
                            color="white"
                          />
                        </Box>
                        <StatLabel
                          color="whiteAlpha.900"
                          fontSize="sm"
                          fontWeight="600"
                        >
                          Monto total
                        </StatLabel>
                      </HStack>
                      <StatNumber
                        fontSize={{ base: "xl", md: "2xl", lg: "3xl" }}
                        color="white"
                        fontWeight="bold"
                      >
                        ${montoTotal.toLocaleString()}
                      </StatNumber>
                      <StatHelpText
                        color="whiteAlpha.800"
                        fontSize={{ base: "xs", md: "sm" }}
                      >
                        Suma de todos los montos
                      </StatHelpText>
                    </Stat>
                  </CardBody>
                </Card>
                <Card
                  bg={colorMode === "dark" ? "gray.800" : "white"}
                  borderRadius="xl"
                  boxShadow="sm"
                  transition="all 0.3s"
                  _hover={{
                    boxShadow: "md",
                    transform: "translateY(-4px)",
                  }}
                  borderLeft="4px solid"
                  borderLeftColor="brand.500"
                >
                  <CardBody>
                    <Stat>
                      <HStack mb={2}>
                        <Box bg="brand.50" p={2} borderRadius="lg">
                          <Icon
                            as={HiCheckCircle}
                            boxSize={5}
                            color="brand.500"
                          />
                        </Box>
                        <StatLabel
                          fontSize="sm"
                          color={colorMode === "dark" ? "gray.300" : "gray.600"}
                          fontWeight="600"
                        >
                          Total de casos
                        </StatLabel>
                      </HStack>
                      <StatNumber
                        fontSize="3xl"
                        color={colorMode === "dark" ? "white" : "gray.800"}
                        fontWeight="bold"
                      >
                        {totalCasos}
                      </StatNumber>
                      <StatHelpText
                        fontSize="xs"
                        color={colorMode === "dark" ? "gray.400" : "gray.500"}
                      >
                        Todos los registros
                      </StatHelpText>
                    </Stat>
                  </CardBody>
                </Card>

                <Card
                  bg={colorMode === "light" ? "white" : "gray.800"}
                  borderRadius="xl"
                  boxShadow="sm"
                  transition="all 0.3s"
                  _hover={{
                    boxShadow: "md",
                    transform: "translateY(-4px)",
                  }}
                  borderLeft="4px solid"
                  borderLeftColor="red.500"
                >
                  <CardBody>
                    <Stat>
                      <HStack mb={2}>
                        <Box bg="red.50" p={2} borderRadius="lg">
                          <Icon
                            as={HiExclamation}
                            boxSize={5}
                            color="red.500"
                          />
                        </Box>
                        <StatLabel
                          fontSize="sm"
                          color={colorMode === "dark" ? "gray.300" : "gray.600"}
                          fontWeight="600"
                        >
                          Casos abiertos
                        </StatLabel>
                      </HStack>
                      <StatNumber
                        fontSize="3xl"
                        color={colorMode === "dark" ? "white" : "gray.800"}
                        fontWeight="bold"
                      >
                        {casosAbiertos}
                      </StatNumber>
                      <StatHelpText
                        fontSize="xs"
                        color={colorMode === "dark" ? "gray.400" : "gray.500"}
                      >
                        {totalCasos > 0
                          ? `${((casosAbiertos / totalCasos) * 100).toFixed(1)}% del total`
                          : "0%"}
                      </StatHelpText>
                    </Stat>
                  </CardBody>
                </Card>

                <Card
                  bg={colorMode === "dark" ? "gray.800" : "white"}
                  borderRadius="xl"
                  boxShadow="sm"
                  transition="all 0.3s"
                  _hover={{
                    boxShadow: "md",
                    transform: "translateY(-4px)",
                  }}
                  borderLeft="4px solid"
                  borderLeftColor="orange.400"
                >
                  <CardBody>
                    <Stat>
                      <HStack mb={2}>
                        <Box bg="orange.50" p={2} borderRadius="lg">
                          <Icon as={HiClock} boxSize={5} color="orange.500" />
                        </Box>
                        <StatLabel
                          fontSize="sm"
                          color={colorMode === "dark" ? "gray.300" : "gray.600"}
                          fontWeight="600"
                        >
                          En trámite
                        </StatLabel>
                      </HStack>
                      <StatNumber
                        fontSize="3xl"
                        color={colorMode === "dark" ? "white" : "gray.800"}
                        fontWeight="bold"
                      >
                        {casosEnTramite}
                      </StatNumber>
                      <StatHelpText
                        fontSize="xs"
                        color={colorMode === "dark" ? "gray.400" : "gray.500"}
                      >
                        En proceso
                      </StatHelpText>
                    </Stat>
                  </CardBody>
                </Card>

                <Card
                  bg={colorMode === "dark" ? "gray.800" : "white"}
                  borderRadius="xl"
                  boxShadow="sm"
                  transition="all 0.3s"
                  _hover={{
                    boxShadow: "md",
                    transform: "translateY(-4px)",
                  }}
                  borderLeft="4px solid"
                  borderLeftColor="green.500"
                >
                  <CardBody>
                    <Stat>
                      <HStack mb={2}>
                        <Box bg="green.50" p={2} borderRadius="lg">
                          <Icon
                            as={HiCheckCircle}
                            boxSize={5}
                            color="green.500"
                          />
                        </Box>
                        <StatLabel
                          fontSize="sm"
                          color={colorMode === "dark" ? "gray.300" : "gray.600"}
                          fontWeight="600"
                        >
                          Atendidos
                        </StatLabel>
                      </HStack>
                      <StatNumber
                        fontSize="3xl"
                        color={colorMode === "dark" ? "white" : "gray.800"}
                        fontWeight="bold"
                      >
                        {casosAtendidos}
                      </StatNumber>
                      <StatHelpText
                        color="green.600"
                        fontWeight="500"
                        fontSize="xs"
                      >
                        {totalCasos > 0 && (
                          <>
                            <StatArrow type="increase" />
                            {((casosAtendidos / totalCasos) * 100).toFixed(1)}%
                            resueltos
                          </>
                        )}
                      </StatHelpText>
                    </Stat>
                  </CardBody>
                </Card>
              </SimpleGrid>

              <Divider
                borderColor={colorMode === "dark" ? "gray.700" : "gray.200"}
                borderWidth="1px"
                display={{ base: "block", lg: "none" }}
                my={2}
              />

              <Divider
                orientation="vertical"
                borderColor={colorMode === "dark" ? "gray.700" : "gray.300"}
                borderWidth="2px"
                display={{ base: "none", lg: "block" }}
              />

              <Box flex={{ base: 1, lg: 0.6 }} width="100%">
                <CasosCards
                  casos={casos}
                  onNuevoCaso={onOpen}
                  onEstadoChange={handleEstadoChange}
                  onEliminar={handleEliminar}
                />
              </Box>
            </Stack>
          </VStack>
        )}

        <CasoForm isOpen={isOpen} onClose={onClose} onCrear={crear} />
      </Container>
    </Box>
  );
}
