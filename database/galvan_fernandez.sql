-- MySQL dump 10.13  Distrib 8.0.43, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: restaurante_sanjose
-- ------------------------------------------------------
-- Server version	8.0.43

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `mesa`
--

DROP TABLE IF EXISTS `mesa`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `mesa` (
  `id` int NOT NULL AUTO_INCREMENT,
  `numero` int NOT NULL,
  `zona` enum('salon','terraza','barra') COLLATE utf8mb4_unicode_ci NOT NULL,
  `estado` enum('libre','ocupada','pagando') COLLATE utf8mb4_unicode_ci DEFAULT 'libre',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=47 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `mesa`
--

LOCK TABLES `mesa` WRITE;
/*!40000 ALTER TABLE `mesa` DISABLE KEYS */;
INSERT INTO `mesa` VALUES (1,1,'salon','libre'),(2,2,'salon','libre'),(3,3,'salon','libre'),(4,4,'salon','libre'),(5,5,'salon','libre'),(6,6,'salon','libre'),(7,7,'salon','libre'),(8,8,'salon','libre'),(9,9,'salon','libre'),(10,10,'salon','libre'),(11,11,'salon','libre'),(12,12,'salon','libre'),(13,13,'salon','libre'),(14,14,'salon','libre'),(15,15,'salon','libre'),(16,1,'terraza','libre'),(17,2,'terraza','libre'),(18,3,'terraza','libre'),(19,4,'terraza','libre'),(20,5,'terraza','libre'),(21,6,'terraza','libre'),(22,7,'terraza','libre'),(23,8,'terraza','libre'),(24,9,'terraza','libre'),(25,10,'terraza','libre'),(26,11,'terraza','libre'),(27,12,'terraza','libre'),(28,13,'terraza','libre'),(29,14,'terraza','libre'),(30,15,'terraza','libre'),(31,16,'terraza','libre'),(32,17,'terraza','libre'),(33,18,'terraza','libre'),(34,19,'terraza','libre'),(35,20,'terraza','libre'),(36,21,'terraza','libre'),(37,1,'barra','libre'),(38,2,'barra','libre'),(39,3,'barra','libre'),(40,4,'barra','libre'),(41,5,'barra','libre'),(42,6,'barra','libre'),(43,7,'barra','libre'),(44,8,'barra','libre'),(45,9,'barra','libre'),(46,10,'barra','libre');
/*!40000 ALTER TABLE `mesa` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pedido`
--

DROP TABLE IF EXISTS `pedido`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `pedido` (
  `id` int NOT NULL AUTO_INCREMENT,
  `id_mesa` int DEFAULT NULL,
  `cliente` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tipo` enum('mesa','llevar') COLLATE utf8mb4_unicode_ci DEFAULT 'mesa',
  `estado` enum('pendiente','preparando','listo') COLLATE utf8mb4_unicode_ci DEFAULT 'pendiente',
  `hora` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `total` decimal(10,2) DEFAULT '0.00',
  PRIMARY KEY (`id`),
  KEY `id_mesa` (`id_mesa`),
  CONSTRAINT `pedido_ibfk_1` FOREIGN KEY (`id_mesa`) REFERENCES `mesa` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pedido`
--

LOCK TABLES `pedido` WRITE;
/*!40000 ALTER TABLE `pedido` DISABLE KEYS */;
INSERT INTO `pedido` VALUES (1,5,'eee','llevar','pendiente','2025-12-03 19:47:00',134.00),(2,15,'dfgnbfgn','llevar','pendiente','2025-12-03 19:47:11',43.00),(3,4,'eeee','llevar','pendiente','2025-12-03 19:47:40',53.00),(4,5,'Alex','llevar','pendiente','2025-12-04 20:51:50',65.50),(5,10,NULL,'mesa','pendiente','2025-12-04 21:01:58',168.50),(6,5,'dfwdciwqjfv','llevar','pendiente','2025-12-04 21:10:17',68.50),(7,5,'skvjnfsdfav','llevar','pendiente','2025-12-05 20:21:52',31.00),(8,8,'njkjbhjv','llevar','pendiente','2025-12-05 20:22:31',43.50),(9,10,'eoo','llevar','pendiente','2025-12-05 20:25:05',70.50),(10,10,'ñknxghndfxnhgi','llevar','pendiente','2025-12-05 20:53:59',65.00),(11,37,'Javier','llevar','pendiente','2025-12-07 10:02:24',22.50),(12,5,'alex','llevar','pendiente','2025-12-09 09:23:19',92.50),(13,5,'rafa','llevar','pendiente','2025-12-09 15:18:55',34.00),(14,10,'eoo','llevar','pendiente','2025-12-09 15:24:39',17.00),(15,5,'alex','llevar','pendiente','2025-12-09 16:36:03',17.00),(16,10,'eoo','llevar','pendiente','2025-12-09 16:36:55',14.00);
/*!40000 ALTER TABLE `pedido` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pedido_detalle`
--

DROP TABLE IF EXISTS `pedido_detalle`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `pedido_detalle` (
  `id` int NOT NULL AUTO_INCREMENT,
  `id_pedido` int NOT NULL,
  `id_producto` int NOT NULL,
  `cantidad` int NOT NULL,
  `subtotal` decimal(10,2) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `id_pedido` (`id_pedido`),
  KEY `id_producto` (`id_producto`),
  CONSTRAINT `pedido_detalle_ibfk_1` FOREIGN KEY (`id_pedido`) REFERENCES `pedido` (`id`),
  CONSTRAINT `pedido_detalle_ibfk_2` FOREIGN KEY (`id_producto`) REFERENCES `producto` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=67 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pedido_detalle`
--

LOCK TABLES `pedido_detalle` WRITE;
/*!40000 ALTER TABLE `pedido_detalle` DISABLE KEYS */;
INSERT INTO `pedido_detalle` VALUES (1,1,15,1,13.00),(2,1,12,1,17.00),(3,2,6,1,18.00),(4,2,4,1,12.50),(5,2,5,1,12.50),(6,3,7,1,10.00),(7,3,9,1,14.00),(8,3,8,1,16.50),(9,3,4,1,12.50),(10,1,5,1,12.50),(11,1,1,1,17.00),(12,1,4,1,12.50),(13,1,1,1,17.00),(14,1,2,1,14.00),(15,1,2,1,14.00),(16,1,1,1,17.00),(17,4,7,1,10.00),(18,4,8,1,16.50),(19,4,5,1,12.50),(20,4,8,1,16.50),(21,4,7,1,10.00),(22,5,1,1,17.00),(23,5,2,1,14.00),(24,5,2,1,14.00),(25,5,3,1,14.00),(26,6,5,1,12.50),(27,6,4,1,12.50),(28,5,2,1,14.00),(29,5,1,1,17.00),(30,5,3,1,14.00),(31,5,7,1,10.00),(32,5,1,1,17.00),(33,5,10,1,12.50),(34,6,5,1,12.50),(35,6,2,1,14.00),(36,6,1,1,17.00),(37,5,5,1,12.50),(38,5,4,1,12.50),(39,7,1,1,17.00),(40,7,2,1,14.00),(41,8,1,1,17.00),(42,8,2,1,14.00),(43,8,5,1,12.50),(44,9,1,1,17.00),(45,9,5,1,12.50),(46,9,7,1,10.00),(47,9,1,1,17.00),(48,9,2,1,14.00),(49,10,2,1,14.00),(50,10,1,1,17.00),(51,11,7,1,10.00),(52,11,4,1,12.50),(53,12,2,1,14.00),(54,12,1,1,17.00),(55,10,1,1,17.00),(56,12,1,1,17.00),(57,12,10,1,12.50),(58,12,7,1,10.00),(59,10,1,1,17.00),(60,12,1,1,17.00),(61,12,64,1,5.00),(62,13,1,1,17.00),(63,14,1,1,17.00),(64,13,1,1,17.00),(65,15,1,1,17.00),(66,16,3,1,14.00);
/*!40000 ALTER TABLE `pedido_detalle` ENABLE KEYS */;
UNLOCK TABLES;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_calcular_subtotal` BEFORE INSERT ON `pedido_detalle` FOR EACH ROW BEGIN
  DECLARE precio_unitario DECIMAL(10,2);
  SELECT precio INTO precio_unitario
  FROM producto
  WHERE id = NEW.id_producto;

  SET NEW.subtotal = NEW.cantidad * precio_unitario;
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;
/*!50003 SET @saved_cs_client      = @@character_set_client */ ;
/*!50003 SET @saved_cs_results     = @@character_set_results */ ;
/*!50003 SET @saved_col_connection = @@collation_connection */ ;
/*!50003 SET character_set_client  = utf8mb4 */ ;
/*!50003 SET character_set_results = utf8mb4 */ ;
/*!50003 SET collation_connection  = utf8mb4_0900_ai_ci */ ;
/*!50003 SET @saved_sql_mode       = @@sql_mode */ ;
/*!50003 SET sql_mode              = 'ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION' */ ;
DELIMITER ;;
/*!50003 CREATE*/ /*!50017 DEFINER=`root`@`localhost`*/ /*!50003 TRIGGER `trg_actualizar_subtotal` BEFORE UPDATE ON `pedido_detalle` FOR EACH ROW BEGIN
  DECLARE precio_unitario DECIMAL(10,2);
  SELECT precio INTO precio_unitario
  FROM producto
  WHERE id = NEW.id_producto;

  SET NEW.subtotal = NEW.cantidad * precio_unitario;
END */;;
DELIMITER ;
/*!50003 SET sql_mode              = @saved_sql_mode */ ;
/*!50003 SET character_set_client  = @saved_cs_client */ ;
/*!50003 SET character_set_results = @saved_cs_results */ ;
/*!50003 SET collation_connection  = @saved_col_connection */ ;

--
-- Table structure for table `producto`
--

DROP TABLE IF EXISTS `producto`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `producto` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `descripcion` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `categoria` varchar(30) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `precio` decimal(10,2) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=67 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `producto`
--

LOCK TABLES `producto` WRITE;
/*!40000 ALTER TABLE `producto` DISABLE KEYS */;
INSERT INTO `producto` VALUES (1,'Fritura de Pescado','Pescado variado frito','racion_pescado',17.00),(2,'Calamares a la Romana','Anillas de calamar rebozadas y fritas','racion_pescado',14.00),(3,'Chipirones Fritos','Chipirones rebozados y fritos','racion_pescado',14.00),(4,'Bacalao Dorado','Bacalao desmenuzado con huevo y patata','racion_pescado',12.50),(5,'Sepia a la Plancha','Sepia a la plancha','racion_pescado',12.50),(6,'Pulpo a la Gallega','Pulpo cocido con patata y pimentón','racion_pescado',18.00),(7,'Croquetas','Croquetas caseras variadas','racion_pescado',10.00),(8,'Langostinos Plancha','Langostinos a la plancha','racion_pescado',16.50),(9,'Rejos','Trozos de pota rebozados y fritos','racion_pescado',14.00),(10,'Gambas al Ajillo','Gambas salteadas con ajo','racion_pescado',12.50),(11,'Chuletón de Ternera','Chuletón de ternera a la brasa','racion_carne',19.00),(12,'Presa Ibérica','Presa ibérica a la plancha','racion_carne',17.00),(13,'Carne a la Plancha','Carne de cerdo a la plancha','racion_carne',13.00),(14,'Carne al Ajillo','Carne de cerdo al ajillo','racion_carne',13.00),(15,'Carne con Tomate','Carne con salsa de tomate','racion_carne',13.00),(16,'Solomillo al Chef','Solomillo con salsa del chef','racion_carne',15.00),(17,'Solomillo al Roquefort','Solomillo con salsa roquefort','racion_carne',15.00),(18,'Solomillo a la Pimienta','Solomillo con salsa a la pimienta','racion_carne',15.00),(19,'Solomillo al Ajillo','Solomillo con ajo y perejil','racion_carne',15.00),(20,'Carrillada','Carrillada de cerdo en salsa','racion_carne',15.00),(21,'Cochinillo','Cochinillo asado','racion_carne',14.00),(22,'Montado de Lomo','Montado de lomo con pan','bocadillo',3.50),(23,'Sandwich','Sándwich mixto con pan de molde','bocadillo',3.50),(24,'Tapa Jamón/Lomo/Queso','Tapa de jamón, lomo y queso','racion_entrante',3.50),(25,'Surtido Ibérico','Surtido de productos ibéricos','racion_entrante',18.00),(26,'Jamón Ibérico','Jamón ibérico cortado a cuchillo','racion_entrante',18.00),(27,'Lomo Ibérico','Lomo ibérico curado','racion_entrante',18.00),(28,'Queso Oveja','Queso curado de oveja','racion_entrante',18.00),(29,'Torta del Casar','Torta del Casar fundida para untar','racion_entrante',15.00),(30,'Alcachofas con Jamón','Alcachofas salteadas con jamón','racion_variado',12.00),(31,'Champiñones con Jamón','Champiñones salteados con jamón','racion_variado',12.00),(32,'Revuelto de la Casa','Revuelto con huevo, jamón y verduras','racion_variado',12.00),(33,'Ensalada Mixta','Lechuga, tomate, cebolla, atún y huevo','racion_variado',9.00),(34,'Combinado Lomo Huevo Patatas','Lomo, huevo frito y patatas','racion_variado',8.50),(35,'Gazpacho','Sopa fría de tomate','racion_variado',3.50),(36,'Francés','Lomo o pollo, rulo de cabra y cebolla caramelizada','bocadillo',5.00),(37,'Italiano','Lomo o pollo, bacon y queso','bocadillo',5.00),(38,'San José','Lomo o bacon, cebolla crujiente y salsa miel y mostaza','bocadillo',5.00),(39,'Americano',NULL,'bocadillo',5.00),(40,'Vegetal','Tomate, cebolla, lechuga, huevo y atún','bocadillo',5.00),(41,'Manchego','Bacon y queso','bocadillo',5.00),(42,'Serranito','Lomo o pollo, pimiento y mayonesa','bocadillo',5.00),(43,'Serranito Especial','Lomo o pollo, jamón, pimiento y queso curado','bocadillo',5.00),(44,'Extremeño','Jamón ibérico, tomate y aceite','bocadillo',5.00),(45,'Taxio','Pollo, cebolla frita, lechuga, roquefort y tomate','bocadillo',5.00),(46,'Calamares','Calamares','bocadillo',5.00),(47,'Coca-Cola',NULL,'bebida',2.50),(48,'Fanta de Naranja',NULL,'bebida',2.50),(49,'Fanta de Limón',NULL,'bebida',2.50),(50,'7up',NULL,'bebida',2.50),(51,'Nestea',NULL,'bebida',2.70),(52,'Aquarius',NULL,'bebida',2.70),(53,'Trina de Naranja',NULL,'bebida',2.50),(54,'Trina de Limón',NULL,'bebida',2.50),(55,'Caña de Cerveza',NULL,'bebida',1.80),(56,'Tubo de Cerveza',NULL,'bebida',2.00),(57,'Tercio de Cerveza',NULL,'bebida',2.50),(58,'Tinto de Verano',NULL,'bebida',2.50),(59,'Agua',NULL,'bebida',1.50),(60,'Café',NULL,'bebida',1.40),(61,'Menú del Día',NULL,'menu',12.00),(62,'Menú Festivo',NULL,'menu',15.00),(63,'Cubata Nacional',NULL,'bebida',4.00),(64,'Cubata Especial',NULL,'bebida',5.00),(65,'Salobreña',NULL,'bebida',2.50),(66,'Batido de Chocolate',NULL,'bebida',2.50);
/*!40000 ALTER TABLE `producto` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `usuario`
--

DROP TABLE IF EXISTS `usuario`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuario` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nombre` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `usuario` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `contrasena` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `rol` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fecha_registro` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `usuario` (`usuario`)
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuario`
--

LOCK TABLES `usuario` WRITE;
/*!40000 ALTER TABLE `usuario` DISABLE KEYS */;
INSERT INTO `usuario` VALUES (1,'Administrador','admin','1234','jefe','2025-11-12 10:18:03'),(2,'alex','alexx','alex','cliente','2025-12-05 19:09:28'),(3,'Blas','blas','1234','jefe','2025-12-05 19:36:10'),(4,'Alfonso','alfonso','1234','jefe','2025-12-05 19:36:10'),(5,'Paco','paco','1234','jefe','2025-12-05 19:36:10'),(6,'Juan Luís','juanluis','1234','jefe','2025-12-05 19:36:10'),(7,'Mari Carmen','maricarmen','1234','camarero','2025-12-05 19:36:10'),(8,'Juli','juli','1234','camarero','2025-12-05 19:36:10'),(9,'Raña','rana','1234','camarero','2025-12-05 19:36:10'),(10,'Fátima','fatima','1234','camarero','2025-12-05 19:36:10'),(11,'blas2','blas2','blas2','cliente','2025-12-05 20:08:51'),(12,'Javier','javier24','123','cliente','2025-12-07 09:57:09'),(13,'alex','alex','123','cliente','2025-12-07 14:26:06');
/*!40000 ALTER TABLE `usuario` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping events for database 'restaurante_sanjose'
--

--
-- Dumping routines for database 'restaurante_sanjose'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-12-09 17:57:03
