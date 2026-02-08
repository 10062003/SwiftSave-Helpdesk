import { useRef } from "react";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  ModalFooter,
  Button,
  VStack,
  HStack,
  Text,
  Badge,
  Divider,
  Box,
  Icon,
  Heading,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  useColorModeValue,
  AlertDialog,
  AlertDialogBody,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogContent,
  AlertDialogOverlay,
  useDisclosure,
} from "@chakra-ui/react";

import {
  HiUser,
  HiMail,
  HiDocumentText,
  HiCash,
  HiCalendar,
  HiClock,
  HiTrash,
  HiExclamationCircle,
} from "react-icons/hi";

import type { Caso } from "../types/caso";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  caso: Caso | null;
  onEstadoChange: (id: string, nuevoEstado: string) => void;
  onEliminar?: (id: string) => void;
}

export default function CasoDetalle({
  isOpen,
  onClose,
  caso,
  onEstadoChange,
  onEliminar,
}: Props) {
  // Hook para el AlertDialog de confirmación
  const {
    isOpen: isAlertOpen,
    onOpen: onAlertOpen,
    onClose: onAlertClose,
  } = useDisclosure();
  const cancelRef = useRef<HTMLButtonElement>(null);

  // Color mode values - Modal principal
  const modalBg = useColorModeValue("white", "gray.800");
  const headerColor = useColorModeValue("gray.700", "white");
  const subHeaderColor = useColorModeValue("gray.500", "gray.400");
  const sectionBg = useColorModeValue("gray.50", "gray.700");
  const labelColor = useColorModeValue("gray.500", "gray.400");
  const textColor = useColorModeValue("gray.800", "white");
  const emailColor = useColorModeValue("blue.600", "blue.300");
  const menuBg = useColorModeValue("white", "gray.700");
  const menuHoverBg = useColorModeValue("blue.50", "blue.900");
  const dividerColor = useColorModeValue("gray.200", "gray.600");

  // Color mode values - AlertDialog
  const alertBg = useColorModeValue("white", "gray.800");
  const alertHeaderBg = useColorModeValue("white", "gray.800");
  const alertTextColor = useColorModeValue("gray.800", "white");
  const alertSubtextColor = useColorModeValue("gray.600", "gray.400");
  const alertInfoBoxBg = useColorModeValue("red.50", "red.900");
  const alertInfoBoxBorder = useColorModeValue("red.100", "red.800");
  const alertWarningColor = useColorModeValue("red.600", "red.300");

  if (!caso) return null;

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

  const handleEstadoChange = (nuevoEstado: string) => {
    onEstadoChange(caso._id!, nuevoEstado);
  };

  const handleEliminarClick = () => {
    onAlertOpen();
  };

  const handleEliminarConfirm = () => {
    if (onEliminar) {
      onEliminar(caso._id!);
      onAlertClose();
      onClose();
    }
  };

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        size={{ base: "full", md: "xl" }}
        isCentered
      >
        <ModalOverlay backdropFilter="blur(4px)" />
        <ModalContent bg={modalBg} mx={{ base: 0, md: 4 }}>
          <ModalHeader pb={2}>
            <Box>
              <Heading size={{ base: "md", md: "lg" }} color={headerColor}>
                Detalles del Caso
              </Heading>
              <Text
                fontSize="sm"
                color={subHeaderColor}
                fontWeight="normal"
                mt={1}
              >
                ID: {caso._id?.slice(-8) || "N/A"}
              </Text>
            </Box>
          </ModalHeader>

          <ModalCloseButton />

          <ModalBody pt={0} pb={6} px={{ base: 4, md: 6 }}>
            <VStack align="stretch" spacing={6}>
              <HStack flexWrap="wrap" gap={2}>
                <Text fontSize="sm" color={subHeaderColor} fontWeight="600">
                  Estado actual:
                </Text>
                <Menu>
                  <MenuButton
                    as={Badge}
                    colorScheme={getEstadoColor(caso.estado)}
                    cursor="pointer"
                    borderRadius="full"
                    px={4}
                    py={2}
                    fontSize="sm"
                    _hover={{ opacity: 0.8 }}
                    transition="all 0.2s"
                  >
                    {caso.estado}
                  </MenuButton>
                  <MenuList bg={menuBg}>
                    {estados.map((estado) => (
                      <MenuItem
                        key={estado}
                        onClick={() => handleEstadoChange(estado)}
                        bg={caso.estado === estado ? menuHoverBg : menuBg}
                        fontWeight={caso.estado === estado ? "bold" : "normal"}
                        _hover={{ bg: menuHoverBg }}
                      >
                        <Badge
                          colorScheme={getEstadoColor(estado)}
                          borderRadius="full"
                          px={3}
                          py={1}
                          fontSize="xs"
                        >
                          {estado}
                        </Badge>
                      </MenuItem>
                    ))}
                  </MenuList>
                </Menu>
              </HStack>

              <Divider borderColor={dividerColor} />

              <Box>
                <Text
                  fontSize="xs"
                  fontWeight="bold"
                  color={labelColor}
                  textTransform="uppercase"
                  mb={3}
                >
                  Información del Cliente
                </Text>

                <VStack
                  align="stretch"
                  spacing={3}
                  bg={sectionBg}
                  p={{ base: 3, md: 4 }}
                  borderRadius="lg"
                >
                  <HStack flexWrap="wrap" gap={2}>
                    <Icon as={HiUser} color="blue.500" boxSize={5} />
                    <Text fontSize="sm" color={subHeaderColor} fontWeight="600">
                      Nombre:
                    </Text>
                    <Text fontSize="sm" color={textColor} fontWeight="bold">
                      {caso.cliente}
                    </Text>
                  </HStack>

                  <Divider borderColor={dividerColor} />

                  <HStack flexWrap="wrap" gap={2}>
                    <Icon as={HiDocumentText} color="purple.500" boxSize={5} />
                    <Text fontSize="sm" color={subHeaderColor} fontWeight="600">
                      Documento:
                    </Text>
                    <Text fontSize="sm" color={textColor}>
                      {caso.documento}
                    </Text>
                  </HStack>

                  <Divider borderColor={dividerColor} />

                  <HStack flexWrap="wrap" gap={2}>
                    <Icon as={HiMail} color="red.500" boxSize={5} />
                    <Text fontSize="sm" color={subHeaderColor} fontWeight="600">
                      Email:
                    </Text>
                    <Text
                      fontSize="sm"
                      color={emailColor}
                      as="a"
                      href={`mailto:${caso.email}`}
                      wordBreak="break-all"
                    >
                      {caso.email}
                    </Text>
                  </HStack>
                </VStack>
              </Box>

              <Box>
                <Text
                  fontSize="xs"
                  fontWeight="bold"
                  color={labelColor}
                  textTransform="uppercase"
                  mb={3}
                >
                  Detalles del Caso
                </Text>

                <VStack
                  align="stretch"
                  spacing={3}
                  bg={sectionBg}
                  p={{ base: 3, md: 4 }}
                  borderRadius="lg"
                >
                  <HStack justify="space-between" flexWrap="wrap" gap={2}>
                    <HStack>
                      <Icon as={HiCash} color="green.500" boxSize={5} />
                      <Text
                        fontSize="sm"
                        color={subHeaderColor}
                        fontWeight="600"
                      >
                        Monto inicial:
                      </Text>
                    </HStack>
                    <Text
                      fontSize={{ base: "md", md: "lg" }}
                      color="green.600"
                      fontWeight="bold"
                    >
                      ${caso.monto_inicial.toLocaleString()}
                    </Text>
                  </HStack>

                  <Divider borderColor={dividerColor} />

                  <VStack align="stretch" spacing={2}>
                    <HStack>
                      <Icon as={HiCalendar} color="orange.500" boxSize={5} />
                      <Text
                        fontSize="sm"
                        color={subHeaderColor}
                        fontWeight="600"
                      >
                        Fecha de creación:
                      </Text>
                    </HStack>
                    <Text fontSize="sm" color={textColor} ml={7}>
                      {new Date(caso.fecha_creacion).toLocaleDateString(
                        "es-ES",
                        {
                          day: "2-digit",
                          month: "long",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        },
                      )}
                    </Text>
                  </VStack>

                  <Divider borderColor={dividerColor} />

                  <HStack justify="space-between" flexWrap="wrap" gap={2}>
                    <HStack>
                      <Icon as={HiClock} color="teal.500" boxSize={5} />
                      <Text
                        fontSize="sm"
                        color={subHeaderColor}
                        fontWeight="600"
                      >
                        Tiempo transcurrido:
                      </Text>
                    </HStack>
                    <Text fontSize="sm" color={textColor} fontWeight="500">
                      {Math.floor(
                        (new Date().getTime() -
                          new Date(caso.fecha_creacion).getTime()) /
                          (1000 * 60 * 60 * 24),
                      )}{" "}
                      días
                    </Text>
                  </HStack>
                </VStack>
              </Box>
            </VStack>
          </ModalBody>

          <ModalFooter
            flexDirection={{ base: "column", sm: "row" }}
            gap={3}
            px={{ base: 4, md: 6 }}
          >
            {onEliminar && (
              <Button
                leftIcon={<Icon as={HiTrash} />}
                colorScheme="red"
                variant="ghost"
                onClick={handleEliminarClick}
                w={{ base: "100%", sm: "auto" }}
                flex={{ base: "1", sm: "initial" }}
              >
                Eliminar
              </Button>
            )}
            <Button
              colorScheme="blue"
              onClick={onClose}
              w={{ base: "100%", sm: "auto" }}
              flex={{ base: "1", sm: "initial" }}
            >
              Cerrar
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* AlertDialog para confirmar eliminación - Adaptado para dark mode */}
      <AlertDialog
        isOpen={isAlertOpen}
        leastDestructiveRef={cancelRef}
        onClose={onAlertClose}
        isCentered
      >
        <AlertDialogOverlay backdropFilter="blur(4px)" bg="blackAlpha.600">
          <AlertDialogContent
            mx={4}
            bg={alertBg}
            borderRadius="xl"
            boxShadow="2xl"
          >
            <AlertDialogHeader
              fontSize="lg"
              fontWeight="bold"
              pb={3}
              bg={alertHeaderBg}
            >
              <HStack spacing={2}>
                <Icon
                  as={HiExclamationCircle}
                  color={useColorModeValue("red.500", "red.400")}
                  boxSize={6}
                />
                <Text color={alertTextColor}>Confirmar eliminación</Text>
              </HStack>
            </AlertDialogHeader>

            <AlertDialogBody py={4}>
              <VStack align="start" spacing={4}>
                <Text color={alertTextColor} fontSize="md">
                  ¿Estás seguro de que deseas eliminar este caso?
                </Text>

                <Box
                  bg={alertInfoBoxBg}
                  borderWidth="1px"
                  borderColor={alertInfoBoxBorder}
                  p={4}
                  borderRadius="lg"
                  w="100%"
                  boxShadow="sm"
                >
                  <VStack align="start" spacing={2}>
                    <HStack>
                      <Icon
                        as={HiUser}
                        color={useColorModeValue("red.600", "red.300")}
                        boxSize={4}
                      />
                      <Text
                        fontSize="sm"
                        fontWeight="bold"
                        color={alertTextColor}
                      >
                        Cliente: {caso.cliente}
                      </Text>
                    </HStack>
                    <HStack>
                      <Icon
                        as={HiDocumentText}
                        color={useColorModeValue("red.600", "red.300")}
                        boxSize={4}
                      />
                      <Text fontSize="sm" color={alertSubtextColor}>
                        Documento: {caso.documento}
                      </Text>
                    </HStack>
                  </VStack>
                </Box>

                <HStack spacing={2}>
                  <Icon
                    as={HiExclamationCircle}
                    color={alertWarningColor}
                    boxSize={4}
                  />
                  <Text
                    fontSize="sm"
                    color={alertWarningColor}
                    fontWeight="semibold"
                  >
                    Esta acción no se puede deshacer.
                  </Text>
                </HStack>
              </VStack>
            </AlertDialogBody>

            <AlertDialogFooter gap={3} pt={4}>
              <Button
                ref={cancelRef}
                onClick={onAlertClose}
                variant="ghost"
                size="md"
                _hover={{
                  bg: useColorModeValue("gray.100", "gray.700"),
                }}
              >
                Cancelar
              </Button>
              <Button
                colorScheme="red"
                onClick={handleEliminarConfirm}
                leftIcon={<Icon as={HiTrash} />}
                size="md"
                _hover={{
                  transform: "translateY(-1px)",
                  boxShadow: "lg",
                }}
                transition="all 0.2s"
              >
                Eliminar caso
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>
    </>
  );
}
