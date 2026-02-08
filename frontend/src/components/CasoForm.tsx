import { useState } from "react";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  Button,
  Input,
  FormControl,
  FormLabel,
  FormErrorMessage,
  VStack,
  HStack,
  InputGroup,
  InputLeftElement,
  Text,
  Icon,
  Box,
  useColorModeValue,
} from "@chakra-ui/react";
import {
  HiOutlineUser,
  HiOutlineIdentification,
  HiOutlineMail,
  HiOutlineCurrencyDollar,
  HiPlus,
} from "react-icons/hi";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onCrear: (data: {
    cliente: string;
    documento: number;
    email: string;
    monto_inicial: number;
    estado: string;
    _id: "";
    fecha_creacion: string;
  }) => Promise<void>;
}

export default function CasoForm({ isOpen, onClose, onCrear }: Props) {
  const State: string[] = ["Abierto", "En trámite", "Atendido"];

  const [cliente, setCliente] = useState("");
  const [documento, setDocumento] = useState("");
  const [email, setEmail] = useState("");
  const [monto, setMonto] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [touched, setTouched] = useState({
    cliente: false,
    documento: false,
    email: false,
    monto: false,
  });

  const inputBg = useColorModeValue("white", "gray.700");
  const inputText = useColorModeValue("gray.800", "white");
  const labelColor = useColorModeValue("brand.700", "gray.200");
  const modalBg = useColorModeValue("white", "gray.800");
  const titleColor = useColorModeValue("brand.900", "white");
  const subtitleColor = useColorModeValue("gray.500", "gray.400");
  const iconBoxBg = useColorModeValue("brand.50", "brand.900");
  const iconColor = useColorModeValue("brand.600", "brand.200");

  const isClienteInvalid = touched.cliente && cliente.trim().length < 3;

  const isDocumentoInvalid =
    touched.documento &&
    (documento.trim() === "" ||
      documento.length < 8 ||
      documento.length > 10 ||
      Number(documento) <= 0);

  const isEmailInvalid =
    touched.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const isMontoInvalid =
    touched.monto && (monto.trim() === "" || Number(monto) < 1000);

  const handleBlur = (field: keyof typeof touched) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const limpiarFormulario = () => {
    setCliente("");
    setDocumento("");
    setEmail("");
    setMonto("");
    setError(null);
    setTouched({
      cliente: false,
      documento: false,
      email: false,
      monto: false,
    });
  };

  const handleClose = () => {
    limpiarFormulario();
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ cliente: true, documento: true, email: true, monto: true });
    setError(null);

    if (
      isClienteInvalid ||
      isDocumentoInvalid ||
      isEmailInvalid ||
      isMontoInvalid ||
      !cliente ||
      !documento ||
      !email ||
      !monto
    ) {
      setError("Por favor, completa todos los campos correctamente");
      return;
    }

    setLoading(true);
    try {
      await onCrear({
        cliente: cliente.trim(),
        documento: Number(documento),
        email: email.trim(),
        monto_inicial: Number(monto),
        estado: State[0],
        _id: "",
        fecha_creacion: new Date().toISOString(),
      });
      limpiarFormulario();
      onClose();
    } catch (error) {
      // El error ya se maneja en Home.tsx con toast
      // Solo mostramos mensaje local en el formulario
      setError("Error al crear el caso. Por favor, intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      size="lg"
      isCentered
      motionPreset="slideInBottom"
    >
      <ModalOverlay
        backdropFilter="blur(8px) grayscale(20%)"
        bg="blackAlpha.600"
      />
      <ModalContent
        borderRadius="2xl"
        shadow="2xl"
        overflow="hidden"
        bg={modalBg}
      >
        <Box bg="brand.700" p={1} />
        <ModalHeader pt={8} px={8}>
          <HStack spacing={3}>
            <Box p={2} bg={iconBoxBg} borderRadius="lg">
              <Icon as={HiPlus} color={iconColor} boxSize={6} />
            </Box>
            <VStack align="start" spacing={0}>
              <Text fontSize="xl" fontWeight="800" color={titleColor}>
                Nuevo Registro de Caso
              </Text>
              <Text fontSize="xs" color={subtitleColor} fontWeight="medium">
                Ingrese los parámetros para la apertura del expediente
              </Text>
            </VStack>
          </HStack>
        </ModalHeader>
        <ModalCloseButton top={6} right={6} borderRadius="full" />

        <ModalBody px={8} pb={8} pt={4}>
          <form onSubmit={handleSubmit}>
            <VStack spacing={6} align="stretch">
              {error && (
                <Box
                  bg="red.50"
                  border="1px solid"
                  borderColor="red.200"
                  borderRadius="md"
                  p={3}
                >
                  <Text fontSize="sm" color="red.600">
                    {error}
                  </Text>
                </Box>
              )}

              <FormControl isInvalid={isClienteInvalid}>
                <FormLabel
                  fontSize="xs"
                  fontWeight="bold"
                  color={labelColor}
                  textTransform="uppercase"
                  letterSpacing="wider"
                >
                  Titular del Caso
                </FormLabel>
                <InputGroup>
                  <InputLeftElement pointerEvents="none">
                    <Icon
                      as={HiOutlineUser}
                      color={isClienteInvalid ? "red.400" : "gray.400"}
                    />
                  </InputLeftElement>
                  <Input
                    variant="filled"
                    placeholder="Nombre completo"
                    value={cliente}
                    onChange={(e) => setCliente(e.target.value)}
                    onBlur={() => handleBlur("cliente")}
                    bg={inputBg}
                    color={inputText}
                    _focus={{
                      bg: inputBg,
                      borderColor: "brand.500",
                      shadow: "sm",
                    }}
                  />
                </InputGroup>
                <FormErrorMessage fontSize="xs">
                  Mínimo 3 caracteres requeridos
                </FormErrorMessage>
              </FormControl>

              <HStack spacing={4} align="start">
                <FormControl isInvalid={isDocumentoInvalid}>
                  <FormLabel
                    fontSize="xs"
                    fontWeight="bold"
                    color={labelColor}
                    textTransform="uppercase"
                  >
                    Documento
                  </FormLabel>
                  <InputGroup>
                    <InputLeftElement pointerEvents="none">
                      <Icon
                        as={HiOutlineIdentification}
                        color={isDocumentoInvalid ? "red.400" : "gray.400"}
                      />
                    </InputLeftElement>
                    <Input
                      variant="filled"
                      type="number"
                      placeholder="Cédula (8-10 dígitos)"
                      value={documento}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (value.length <= 10) {
                          setDocumento(value);
                        }
                      }}
                      onBlur={() => handleBlur("documento")}
                      bg={inputBg}
                      color={inputText}
                      _focus={{ bg: inputBg, borderColor: "brand.500" }}
                    />
                  </InputGroup>
                  <FormErrorMessage fontSize="xs">
                    Debe tener entre 8 y 10 dígitos
                  </FormErrorMessage>
                </FormControl>

                <FormControl isInvalid={isMontoInvalid}>
                  <FormLabel
                    fontSize="xs"
                    fontWeight="bold"
                    color={labelColor}
                    textTransform="uppercase"
                  >
                    Monto Base
                  </FormLabel>
                  <InputGroup>
                    <InputLeftElement pointerEvents="none">
                      <Icon
                        as={HiOutlineCurrencyDollar}
                        color={isMontoInvalid ? "red.400" : "green.500"}
                      />
                    </InputLeftElement>
                    <Input
                      variant="filled"
                      type="number"
                      placeholder="Mínimo 1000"
                      value={monto}
                      onChange={(e) => setMonto(e.target.value)}
                      onBlur={() => handleBlur("monto")}
                      bg={inputBg}
                      color={inputText}
                      _focus={{ bg: inputBg, borderColor: "brand.500" }}
                    />
                  </InputGroup>
                  <FormErrorMessage fontSize="xs">
                    El monto mínimo es 1000
                  </FormErrorMessage>
                </FormControl>
              </HStack>

              <FormControl isInvalid={isEmailInvalid}>
                <FormLabel
                  fontSize="xs"
                  fontWeight="bold"
                  color={labelColor}
                  textTransform="uppercase"
                >
                  Contacto Electrónico
                </FormLabel>
                <InputGroup>
                  <InputLeftElement pointerEvents="none">
                    <Icon
                      as={HiOutlineMail}
                      color={isEmailInvalid ? "red.400" : "gray.400"}
                    />
                  </InputLeftElement>
                  <Input
                    variant="filled"
                    type="email"
                    placeholder="usuario@dominio.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={() => handleBlur("email")}
                    bg={inputBg}
                    color={inputText}
                    _focus={{ bg: inputBg, borderColor: "brand.500" }}
                  />
                </InputGroup>
                <FormErrorMessage fontSize="xs">
                  Debe contener @ y un dominio válido
                </FormErrorMessage>
              </FormControl>

              <HStack spacing={4} pt={6}>
                <Button
                  onClick={handleClose}
                  variant="ghost"
                  color={subtitleColor}
                  fontWeight="bold"
                  flex={1}
                >
                  Descartar
                </Button>
                <Button
                  type="submit"
                  colorScheme="brand"
                  bg="brand.800"
                  color="white"
                  flex={2}
                  isLoading={loading}
                  _hover={{
                    bg: "brand.900",
                    transform: "translateY(-1px)",
                    shadow: "md",
                  }}
                  _active={{ transform: "translateY(0)" }}
                  leftIcon={<Icon as={HiPlus} />}
                >
                  Confirmar Apertura
                </Button>
              </HStack>
            </VStack>
          </form>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
