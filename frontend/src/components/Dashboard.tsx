import {
  Box,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  StatArrow,
  Card,
  CardBody,
  Heading,
  HStack,
  Icon,
  useColorModeValue,
} from "@chakra-ui/react";
import { HiCheckCircle, HiExclamation, HiClock } from "react-icons/hi";
import { RiMoneyDollarCircleLine } from "react-icons/ri";
import type { Caso } from "../types/caso";

interface Props {
  casos: Caso[];
}

export default function Dashboard({ casos }: Props) {
  const totalCasos = casos.length;
  const casosAbiertos = casos.filter((c) => c.estado === "Abierto").length;
  const casosEnTramite = casos.filter((c) => c.estado === "En trámite").length;
  const casosAtendidos = casos.filter((c) => c.estado === "Atendido").length;
  const montoTotal = casos.reduce((sum, c) => sum + c.monto_inicial, 0);

  // Color mode values
  const cardBg = useColorModeValue("white", "gray.800");
  const headingColor = useColorModeValue("gray.700", "white");
  const labelColor = useColorModeValue("gray.600", "gray.300");
  const numberColor = useColorModeValue("gray.800", "white");
  const helpTextColor = useColorModeValue("gray.500", "gray.400");
  const iconBoxBg1 = useColorModeValue("brand.50", "brand.900");
  const iconBoxBg2 = useColorModeValue("red.50", "red.900");
  const iconBoxBg3 = useColorModeValue("orange.50", "orange.900");
  const iconBoxBg4 = useColorModeValue("green.50", "green.900");
  const iconColor1 = useColorModeValue("brand.500", "brand.200");
  const iconColor2 = useColorModeValue("red.500", "red.300");
  const iconColor3 = useColorModeValue("orange.500", "orange.300");
  const iconColor4 = useColorModeValue("green.500", "green.300");
  const successTextColor = useColorModeValue("green.600", "green.400");
  const gradientCardBg = useColorModeValue(
    "linear(135deg, brand.500 0%, brand.600 100%)",
    "linear(135deg, brand.600 0%, brand.700 100%)",
  );

  return (
    <Box>
      <Heading
        size={{ base: "sm", md: "md" }}
        mb={4}
        color={headingColor}
        fontWeight="bold"
      >
        Panel de Control
      </Heading>

      <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} spacing={4}>
        <Card
          bg={cardBg}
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
          <CardBody p={{ base: 4, md: 6 }}>
            <Stat>
              <HStack mb={2}>
                <Box bg={iconBoxBg1} p={2} borderRadius="lg">
                  <Icon
                    as={HiCheckCircle}
                    boxSize={{ base: 4, md: 5 }}
                    color={iconColor1}
                  />
                </Box>
                <StatLabel
                  fontSize={{ base: "xs", md: "sm" }}
                  color={labelColor}
                  fontWeight="600"
                >
                  Total de casos
                </StatLabel>
              </HStack>
              <StatNumber
                fontSize={{ base: "2xl", md: "3xl" }}
                color={numberColor}
                fontWeight="bold"
              >
                {totalCasos}
              </StatNumber>
              <StatHelpText fontSize="xs" color={helpTextColor}>
                Todos los registros
              </StatHelpText>
            </Stat>
          </CardBody>
        </Card>

        <Card
          bg={cardBg}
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
          <CardBody p={{ base: 4, md: 6 }}>
            <Stat>
              <HStack mb={2}>
                <Box bg={iconBoxBg2} p={2} borderRadius="lg">
                  <Icon
                    as={HiExclamation}
                    boxSize={{ base: 4, md: 5 }}
                    color={iconColor2}
                  />
                </Box>
                <StatLabel
                  fontSize={{ base: "xs", md: "sm" }}
                  color={labelColor}
                  fontWeight="600"
                >
                  Casos abiertos
                </StatLabel>
              </HStack>
              <StatNumber
                fontSize={{ base: "2xl", md: "3xl" }}
                color={numberColor}
                fontWeight="bold"
              >
                {casosAbiertos}
              </StatNumber>
              <StatHelpText fontSize="xs" color={helpTextColor}>
                {totalCasos > 0
                  ? `${((casosAbiertos / totalCasos) * 100).toFixed(1)}% del total`
                  : "0%"}
              </StatHelpText>
            </Stat>
          </CardBody>
        </Card>

        <Card
          bg={cardBg}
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
          <CardBody p={{ base: 4, md: 6 }}>
            <Stat>
              <HStack mb={2}>
                <Box bg={iconBoxBg3} p={2} borderRadius="lg">
                  <Icon
                    as={HiClock}
                    boxSize={{ base: 4, md: 5 }}
                    color={iconColor3}
                  />
                </Box>
                <StatLabel
                  fontSize={{ base: "xs", md: "sm" }}
                  color={labelColor}
                  fontWeight="600"
                >
                  En trámite
                </StatLabel>
              </HStack>
              <StatNumber
                fontSize={{ base: "2xl", md: "3xl" }}
                color={numberColor}
                fontWeight="bold"
              >
                {casosEnTramite}
              </StatNumber>
              <StatHelpText fontSize="xs" color={helpTextColor}>
                En proceso
              </StatHelpText>
            </Stat>
          </CardBody>
        </Card>

        <Card
          bg={cardBg}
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
          <CardBody p={{ base: 4, md: 6 }}>
            <Stat>
              <HStack mb={2}>
                <Box bg={iconBoxBg4} p={2} borderRadius="lg">
                  <Icon
                    as={HiCheckCircle}
                    boxSize={{ base: 4, md: 5 }}
                    color={iconColor4}
                  />
                </Box>
                <StatLabel
                  fontSize={{ base: "xs", md: "sm" }}
                  color={labelColor}
                  fontWeight="600"
                >
                  Atendidos
                </StatLabel>
              </HStack>
              <StatNumber
                fontSize={{ base: "2xl", md: "3xl" }}
                color={numberColor}
                fontWeight="bold"
              >
                {casosAtendidos}
              </StatNumber>
              <StatHelpText
                fontSize="xs"
                color={successTextColor}
                fontWeight="500"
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

      <Card
        mt={4}
        bgGradient={gradientCardBg}
        borderRadius="xl"
        boxShadow="lg"
        transition="all 0.3s"
        _hover={{
          transform: "translateY(-4px)",
          boxShadow: "xl",
        }}
        position="relative"
        overflow="hidden"
      >
        <Box
          position="absolute"
          top="-20%"
          right="-10%"
          width="300px"
          height="300px"
          bg="whiteAlpha.100"
          borderRadius="full"
          filter="blur(60px)"
          display={{ base: "none", md: "block" }}
        />

        <CardBody position="relative" zIndex={1} p={{ base: 4, md: 6 }}>
          <Stat>
            <HStack mb={1} flexWrap="wrap">
              <Box bg="whiteAlpha.200" p={2} borderRadius="lg">
                <Icon
                  as={RiMoneyDollarCircleLine}
                  boxSize={{ base: 5, md: 6 }}
                  color="white"
                />
              </Box>
              <StatLabel
                color="whiteAlpha.900"
                fontSize={{ base: "xs", md: "sm" }}
                fontWeight="600"
              >
                Monto total en casos
              </StatLabel>
            </HStack>
            <StatNumber
              fontSize={{ base: "3xl", md: "4xl" }}
              color="white"
              fontWeight="bold"
            >
              ${montoTotal.toLocaleString()}
            </StatNumber>
            <StatHelpText color="whiteAlpha.800" fontSize="xs">
              Suma de todos los montos iniciales
            </StatHelpText>
          </Stat>
        </CardBody>
      </Card>
    </Box>
  );
}
