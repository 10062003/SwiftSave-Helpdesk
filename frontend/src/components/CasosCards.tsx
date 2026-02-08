import { useState, useEffect } from "react";
import {
  Box,
  SimpleGrid,
  Card,
  CardBody,
  CardHeader,
  Text,
  Badge,
  HStack,
  VStack,
  Button,
  IconButton,
  ButtonGroup,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Heading,
  Flex,
  Input,
  InputGroup,
  InputLeftElement,
  useDisclosure,
  useColorModeValue,
  Icon,
} from "@chakra-ui/react";

import {
  HiMail,
  HiCalendar,
  HiCash,
  HiPlus,
  HiSearch,
  HiChevronLeft,
  HiChevronRight,
} from "react-icons/hi";

import type { Caso } from "../types/caso";
import CasoDetalle from "./CasoDetalle";

interface Props {
  casos: Caso[];
  onNuevoCaso: () => void;
  onEstadoChange: (id: string, nuevoEstado: string) => void;
  onEliminar?: (id: string) => void;
}

export default function CasosCards({
  casos,
  onNuevoCaso,
  onEstadoChange,
  onEliminar,
}: Props) {
  const [filtroActivo, setFiltroActivo] = useState<"todos" | "no-resueltos">(
    "todos",
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const casosPerPage = 9;

  const { isOpen, onOpen, onClose } = useDisclosure();
  const [casoSeleccionado, setCasoSeleccionado] = useState<Caso | null>(null);

  const cardBg = useColorModeValue("white", "gray.800");
  const titleColor = useColorModeValue("gray.700", "white");
  const subtitleColor = useColorModeValue("gray.500", "gray.400");
  const textColor = useColorModeValue("gray.700", "gray.200");
  const inputBg = useColorModeValue("white", "gray.700");
  const inputText = useColorModeValue("black", "white");
  const inputBorder = useColorModeValue("gray.200", "gray.600");
  const iconColor = useColorModeValue("gray.400", "gray.500");
  const menuBg = useColorModeValue("white", "gray.700");
  const menuItemHoverBg = useColorModeValue("blue.50", "blue.900");
  const emptyTextColor = useColorModeValue("gray.500", "gray.400");

  const estados = ["Abierto", "En trámite", "Atendido"];

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case "Abierto":
        return "red";
      case "En trámite":
        return "orange";
      case "Atendido":
        return "green";
      default:
        return "gray";
    }
  };

  // Filtrar casos basados en el filtro activo y el término de búsqueda
  const casosFiltrados = casos
    .filter((caso) =>
      filtroActivo === "no-resueltos" ? caso.estado !== "Atendido" : true,
    )
    .filter(
      (caso) =>
        caso.cliente.toLowerCase().includes(searchTerm.toLowerCase()) ||
        caso.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        caso.documento.toString().includes(searchTerm),
    );

  // Calcular paginación
  const totalPages = Math.ceil(casosFiltrados.length / casosPerPage);
  const indexOfLastCaso = currentPage * casosPerPage;
  const indexOfFirstCaso = indexOfLastCaso - casosPerPage;
  const casosActuales = casosFiltrados.slice(indexOfFirstCaso, indexOfLastCaso);

  // Resetear a la primera página cuando cambian los filtros
  useEffect(() => {
    setCurrentPage(1);
  }, [filtroActivo, searchTerm]);

  // Actualizar el caso seleccionado cuando se actualiza la lista de casos
  useEffect(() => {
    if (casoSeleccionado) {
      const casoActualizado = casos.find((c) => c._id === casoSeleccionado._id);
      if (casoActualizado) {
        setCasoSeleccionado(casoActualizado);
      }
    }
  }, [casos, casoSeleccionado]);

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToPage = (page: number) => {
    setCurrentPage(page);
  };

  const handleCardClick = (caso: Caso) => {
    setCasoSeleccionado(caso);
    onOpen();
  };

  if (casos.length === 0) {
    return (
      <Box textAlign="center" py={20}>
        <Text fontSize="lg" color={emptyTextColor} mb={4}>
          No hay casos registrados
        </Text>
        <IconButton
          aria-label="Crear primer caso"
          icon={<Icon as={HiPlus} />}
          colorScheme="blue"
          onClick={onNuevoCaso}
          display={{ base: "inline-flex", md: "none" }}
        />
        <Button
          leftIcon={<Icon as={HiPlus} />}
          colorScheme="blue"
          onClick={onNuevoCaso}
          display={{ base: "none", md: "inline-flex" }}
          mt={{ base: 2, md: 0 }}
        >
          Crear primer caso
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      <Flex
        mb={6}
        gap={4}
        direction={{ base: "column", md: "row" }}
        justify="space-between"
        align={{ base: "stretch", md: "center" }}
      >
        <InputGroup maxW={{ base: "100%", md: "400px" }}>
          <InputLeftElement pointerEvents="none">
            <Icon as={HiSearch} color={iconColor} />
          </InputLeftElement>
          <Input
            placeholder="Buscar por cliente, email o documento..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            bg={inputBg}
            color={inputText}
            _placeholder={{ color: iconColor }}
            borderColor={inputBorder}
            _focus={{
              borderColor: "blue.500",
              boxShadow: "0 0 0 1px rgb(59, 130, 246)",
            }}
            borderRadius="lg"
          />
        </InputGroup>

        <HStack spacing={3} flexWrap="wrap">
          <ButtonGroup size="sm" isAttached variant="outline">
            <Button
              colorScheme={filtroActivo === "todos" ? "blue" : "gray"}
              onClick={() => setFiltroActivo("todos")}
              variant={filtroActivo === "todos" ? "solid" : "outline"}
            >
              Todos ({casos.length})
            </Button>
            <Button
              colorScheme={filtroActivo === "no-resueltos" ? "blue" : "gray"}
              onClick={() => setFiltroActivo("no-resueltos")}
              variant={filtroActivo === "no-resueltos" ? "solid" : "outline"}
            >
              No resueltos (
              {casos.filter((c) => c.estado !== "Atendido").length})
            </Button>
          </ButtonGroup>

          <IconButton
            aria-label="Nuevo caso"
            icon={<Icon as={HiPlus} />}
            colorScheme="blue"
            size="sm"
            onClick={onNuevoCaso}
            display={{ base: "inline-flex", md: "none" }}
          />

          <Button
            leftIcon={<Icon as={HiPlus} />}
            colorScheme="blue"
            size="sm"
            onClick={onNuevoCaso}
            _hover={{ transform: "translateY(-2px)", boxShadow: "md" }}
            transition="all 0.2s"
            display={{ base: "none", md: "inline-flex" }}
          >
            Nuevo caso
          </Button>
        </HStack>
      </Flex>

      <Text fontSize="sm" color={subtitleColor} mb={4}>
        {casosFiltrados.length} {casosFiltrados.length === 1 ? "caso" : "casos"}{" "}
        {searchTerm && "encontrados"}
      </Text>

      {casosFiltrados.length === 0 ? (
        <Box textAlign="center" py={10}>
          <Text color={emptyTextColor}>
            No se encontraron casos con esos criterios
          </Text>
        </Box>
      ) : (
        <>
          <SimpleGrid
            columns={{ base: 1, md: 2, lg: 3 }}
            spacing={4}
            width="100%"
            overflow="visible"
          >
            {casosActuales.map((caso) => (
              <Card
                key={caso._id}
                bg={cardBg}
                borderRadius="xl"
                boxShadow="md"
                transition="all 0.2s"
                _hover={{
                  boxShadow: "xl",
                  transform: "translateY(-4px)",
                  cursor: "pointer",
                }}
                borderLeft="4px solid"
                borderLeftColor={
                  caso.estado === "Abierto"
                    ? "red.400"
                    : caso.estado === "En trámite"
                      ? "orange.400"
                      : "green.400"
                }
                onClick={() => handleCardClick(caso)}
                display="flex"
                flexDirection="column"
                height="100%"
              >
                <CardHeader pb={2}>
                  <Flex justify="space-between" align="start" gap={2}>
                    <VStack align="start" spacing={1} flex={1} minW={0}>
                      <Heading size="sm" color={titleColor} noOfLines={1}>
                        {caso.cliente}
                      </Heading>
                      <Text fontSize="xs" color={subtitleColor}>
                        Doc: {caso.documento}
                      </Text>
                    </VStack>

                    <Menu>
                      <MenuButton
                        as={Badge}
                        colorScheme={getEstadoColor(caso.estado)}
                        cursor="pointer"
                        borderRadius="full"
                        px={3}
                        py={1}
                        fontSize="xs"
                        flexShrink={0}
                        _hover={{ opacity: 0.8 }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {caso.estado}
                      </MenuButton>
                      <MenuList
                        onClick={(e) => e.stopPropagation()}
                        bg={menuBg}
                      >
                        {estados.map((estado) => (
                          <MenuItem
                            key={estado}
                            onClick={(e) => {
                              e.stopPropagation();
                              onEstadoChange(caso._id!, estado);
                            }}
                            bg={
                              caso.estado === estado ? menuItemHoverBg : menuBg
                            }
                            _hover={{ bg: menuItemHoverBg }}
                            fontWeight={
                              caso.estado === estado ? "bold" : "normal"
                            }
                          >
                            <Badge
                              colorScheme={getEstadoColor(estado)}
                              borderRadius="full"
                              px={2}
                              py={0.5}
                              fontSize="xs"
                            >
                              {estado}
                            </Badge>
                          </MenuItem>
                        ))}
                      </MenuList>
                    </Menu>
                  </Flex>
                </CardHeader>

                <CardBody pt={2} flex={1} overflow="hidden">
                  <VStack align="start" spacing={2} width="100%">
                    <HStack fontSize="sm" color={textColor} width="100%">
                      <Icon
                        as={HiMail}
                        boxSize={4}
                        color="red.500"
                        flexShrink={0}
                      />
                      <Text isTruncated maxW="100%">
                        {caso.email}
                      </Text>
                    </HStack>

                    <HStack fontSize="sm" color={textColor} width="100%">
                      <Icon
                        as={HiCash}
                        boxSize={4}
                        color="green.500"
                        flexShrink={0}
                      />
                      <Text fontWeight="600" flexShrink={0}>
                        Monto:
                      </Text>
                      <Text color="green.600" fontWeight="bold" isTruncated>
                        ${caso.monto_inicial.toLocaleString()}
                      </Text>
                    </HStack>

                    <HStack fontSize="xs" color={subtitleColor} width="100%">
                      <Icon
                        as={HiCalendar}
                        boxSize={4}
                        color="orange.500"
                        flexShrink={0}
                      />
                      <Text>
                        {new Date(caso.fecha_creacion).toLocaleDateString(
                          "es-ES",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          },
                        )}
                      </Text>
                    </HStack>
                  </VStack>
                </CardBody>
              </Card>
            ))}
          </SimpleGrid>

          {/* Controles de paginación */}
          {totalPages > 1 && (
            <VStack spacing={4} mt={6} align="stretch">
              <Flex
                justify="space-between"
                align="center"
                flexWrap="wrap"
                gap={4}
              >
                <Text fontSize="sm" color={subtitleColor}>
                  Mostrando {indexOfFirstCaso + 1} a{" "}
                  {Math.min(indexOfLastCaso, casosFiltrados.length)} de{" "}
                  {casosFiltrados.length} casos
                </Text>

                <HStack
                  spacing={2}
                  flexWrap="wrap"
                  justify={{ base: "center", md: "flex-end" }}
                >
                  <Button
                    leftIcon={<Icon as={HiChevronLeft} />}
                    onClick={goToPrevPage}
                    isDisabled={currentPage === 1}
                    size="sm"
                  >
                    Anterior
                  </Button>

                  <HStack spacing={1} display={{ base: "none", sm: "flex" }}>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (page) => (
                        <Button
                          key={page}
                          onClick={() => goToPage(page)}
                          colorScheme={currentPage === page ? "blue" : "gray"}
                          variant={currentPage === page ? "solid" : "outline"}
                          size="sm"
                          minW="10"
                        >
                          {page}
                        </Button>
                      ),
                    )}
                  </HStack>

                  <Button
                    rightIcon={<Icon as={HiChevronRight} />}
                    onClick={goToNextPage}
                    isDisabled={currentPage === totalPages}
                    size="sm"
                  >
                    Siguiente
                  </Button>
                </HStack>
              </Flex>
            </VStack>
          )}
        </>
      )}

      <CasoDetalle
        isOpen={isOpen}
        onClose={onClose}
        caso={casoSeleccionado}
        onEstadoChange={onEstadoChange}
        onEliminar={onEliminar}
      />
    </Box>
  );
}
