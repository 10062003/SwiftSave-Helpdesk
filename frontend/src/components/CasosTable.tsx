import { useState, useEffect } from "react";
import {
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Text,
  Box,
  Button,
  HStack,
  IconButton,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Badge,
  ButtonGroup,
  useColorModeValue,
} from "@chakra-ui/react";
import { ChevronLeftIcon, ChevronRightIcon, AddIcon } from "@chakra-ui/icons";
import type { Caso } from "../types/caso";

interface Props {
  casos: Caso[];
  onNuevoCaso: () => void;
  onEstadoChange: (id: string, nuevoEstado: string) => void;
}

export default function CasosTable({
  casos,
  onNuevoCaso,
  onEstadoChange,
}: Props) {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [filtroActivo, setFiltroActivo] = useState<"todos" | "no-resueltos">(
    "todos",
  );

  // Color mode values
  const tableBg = useColorModeValue("white", "gray.800");
  const theadBg = useColorModeValue("gray.50", "gray.700");
  const textColor = useColorModeValue("gray.800", "white");
  const subtitleColor = useColorModeValue("gray.600", "gray.400");
  const emptyTextColor = useColorModeValue("gray.500", "gray.400");
  const borderColor = useColorModeValue("gray.200", "gray.600");
  const menuBg = useColorModeValue("white", "gray.700");
  const menuItemHoverBg = useColorModeValue("blue.50", "blue.900");

  const estados = ["Abierto", "En trámite", "Atendido"];

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case "Abierto":
        return "red";
      case "En trámite":
        return "yellow";
      case "Atendido":
        return "green";
      default:
        return "gray";
    }
  };

  // Filtrar casos
  const casosFiltrados =
    filtroActivo === "no-resueltos"
      ? casos.filter((caso) => caso.estado !== "Atendido")
      : casos;

  // Calcular paginación
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = casosFiltrados.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(casosFiltrados.length / itemsPerPage);

  // Resetear a la primera página cuando cambia el filtro
  useEffect(() => {
    setCurrentPage(1);
  }, [filtroActivo]);

  const cambiarFiltro = (nuevoFiltro: "todos" | "no-resueltos") => {
    setFiltroActivo(nuevoFiltro);
  };

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToPage = (page: number) => {
    setCurrentPage(page);
  };

  if (casos.length === 0) {
    return (
      <Box textAlign="center" py={10}>
        <Text fontSize="lg" color={emptyTextColor} mb={4}>
          No hay casos registrados
        </Text>
        <IconButton
          aria-label="Crear primer caso"
          icon={<AddIcon />}
          colorScheme="blue"
          onClick={onNuevoCaso}
          display={{ base: "inline-flex", md: "none" }}
        />
        <Button
          leftIcon={<AddIcon />}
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
      <HStack mb={4} justify="space-between" flexWrap="wrap" gap={3}>
        <ButtonGroup size="sm" isAttached variant="outline">
          <Button
            colorScheme={filtroActivo === "todos" ? "blue" : "gray"}
            onClick={() => cambiarFiltro("todos")}
            variant={filtroActivo === "todos" ? "solid" : "outline"}
          >
            Todos ({casos.length})
          </Button>
          <Button
            colorScheme={filtroActivo === "no-resueltos" ? "blue" : "gray"}
            onClick={() => cambiarFiltro("no-resueltos")}
            variant={filtroActivo === "no-resueltos" ? "solid" : "outline"}
          >
            No resueltos ({casos.filter((c) => c.estado !== "Atendido").length})
          </Button>
        </ButtonGroup>

        <HStack spacing={3}>
          {filtroActivo === "no-resueltos" && (
            <Badge
              colorScheme="orange"
              fontSize="sm"
              px={3}
              py={1}
              borderRadius="full"
              display={{ base: "none", sm: "inline-flex" }}
            >
              Filtro activo
            </Badge>
          )}

          <IconButton
            aria-label="Nuevo caso"
            icon={<AddIcon />}
            colorScheme="blue"
            size="sm"
            onClick={onNuevoCaso}
            display={{ base: "inline-flex", md: "none" }}
          />

          <Button
            leftIcon={<AddIcon />}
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
      </HStack>

      <TableContainer
        bg={tableBg}
        borderRadius="lg"
        boxShadow="md"
        maxH={{ base: "500px", md: "600px" }}
        overflowY="auto"
        borderWidth="1px"
        borderColor={borderColor}
      >
        <Table variant="simple" size={{ base: "sm", md: "md" }}>
          <Thead position="sticky" top={0} bg={theadBg} zIndex={1}>
            <Tr>
              <Th color={textColor}>Cliente</Th>
              <Th
                color={textColor}
                display={{ base: "none", md: "table-cell" }}
              >
                Documento
              </Th>
              <Th
                color={textColor}
                display={{ base: "none", lg: "table-cell" }}
              >
                Email
              </Th>
              <Th color={textColor}>Monto</Th>
              <Th color={textColor}>Estado</Th>
              <Th
                color={textColor}
                display={{ base: "none", xl: "table-cell" }}
              >
                Fecha
              </Th>
            </Tr>
          </Thead>

          <Tbody>
            {currentItems.length === 0 ? (
              <Tr>
                <Td colSpan={6} textAlign="center" py={8}>
                  <Text color={emptyTextColor}>
                    No hay casos{" "}
                    {filtroActivo === "no-resueltos" ? "no resueltos" : ""}
                  </Text>
                </Td>
              </Tr>
            ) : (
              currentItems.map((caso) => (
                <Tr
                  key={caso._id}
                  _hover={{ bg: useColorModeValue("gray.50", "gray.700") }}
                  transition="background 0.2s"
                >
                  <Td color={textColor} fontWeight="500">
                    {caso.cliente}
                  </Td>
                  <Td
                    color={textColor}
                    display={{ base: "none", md: "table-cell" }}
                  >
                    {caso.documento}
                  </Td>
                  <Td
                    color={textColor}
                    display={{ base: "none", lg: "table-cell" }}
                    maxW="200px"
                    isTruncated
                  >
                    {caso.email}
                  </Td>
                  <Td color={textColor} fontWeight="600">
                    ${caso.monto_inicial.toLocaleString()}
                  </Td>

                  <Td>
                    <Menu>
                      <MenuButton
                        as={Badge}
                        colorScheme={getEstadoColor(caso.estado)}
                        cursor="pointer"
                        borderRadius="full"
                        px={2}
                        py={0.5}
                        fontSize="xs"
                        _hover={{ opacity: 0.8 }}
                      >
                        {caso.estado}
                      </MenuButton>
                      <MenuList bg={menuBg} zIndex={10}>
                        {estados.map((estado) => (
                          <MenuItem
                            key={estado}
                            onClick={() => onEstadoChange(caso._id!, estado)}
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
                  </Td>

                  <Td
                    color={textColor}
                    display={{ base: "none", xl: "table-cell" }}
                    fontSize="sm"
                  >
                    {new Date(caso.fecha_creacion).toLocaleDateString("es-ES", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </Td>
                </Tr>
              ))
            )}
          </Tbody>
        </Table>
      </TableContainer>

      {casosFiltrados.length > 0 && (
        <HStack justify="space-between" mt={4} px={2} flexWrap="wrap" gap={3}>
          <Text fontSize="sm" color={subtitleColor}>
            Mostrando {indexOfFirstItem + 1} a{" "}
            {Math.min(indexOfLastItem, casosFiltrados.length)} de{" "}
            {casosFiltrados.length} casos
          </Text>

          <HStack
            spacing={2}
            flexWrap="wrap"
            justify={{ base: "center", md: "flex-end" }}
          >
            <IconButton
              aria-label="Página anterior"
              icon={<ChevronLeftIcon />}
              onClick={prevPage}
              isDisabled={currentPage === 1}
              size="sm"
            />

            <HStack spacing={1} display={{ base: "none", sm: "flex" }}>
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }

                return (
                  <Button
                    key={pageNum}
                    onClick={() => goToPage(pageNum)}
                    colorScheme={currentPage === pageNum ? "blue" : "gray"}
                    variant={currentPage === pageNum ? "solid" : "outline"}
                    size="sm"
                    minW="8"
                  >
                    {pageNum}
                  </Button>
                );
              })}
            </HStack>

            <IconButton
              aria-label="Página siguiente"
              icon={<ChevronRightIcon />}
              onClick={nextPage}
              isDisabled={currentPage === totalPages}
              size="sm"
            />
          </HStack>
        </HStack>
      )}
    </Box>
  );
}
