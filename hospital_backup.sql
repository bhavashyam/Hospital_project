-- MySQL dump 10.13  Distrib 8.0.45, for Win64 (x86_64)
--
-- Host: localhost    Database: hospital
-- ------------------------------------------------------
-- Server version	9.6.0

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
-- GTID state at the beginning of the backup 
--


--
-- Table structure for table `appointment_details`
--

DROP TABLE IF EXISTS `appointment_details`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `appointment_details` (
  `appointment_id` int NOT NULL AUTO_INCREMENT,
  `patient_id` int DEFAULT NULL,
  `doctor_id` int DEFAULT NULL,
  `appointment_date` date DEFAULT NULL,
  `bill_amount` decimal(10,2) DEFAULT NULL,
  PRIMARY KEY (`appointment_id`),
  KEY `patient_id` (`patient_id`),
  KEY `doctor_id` (`doctor_id`),
  CONSTRAINT `appointment_details_ibfk_1` FOREIGN KEY (`patient_id`) REFERENCES `patient` (`patient_id`),
  CONSTRAINT `appointment_details_ibfk_2` FOREIGN KEY (`doctor_id`) REFERENCES `doctor` (`doctor_id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `appointment_details`
--

LOCK TABLES `appointment_details` WRITE;
/*!40000 ALTER TABLE `appointment_details` DISABLE KEYS */;
INSERT INTO `appointment_details` VALUES (3,1,16,'2003-09-08',123456.00),(8,2,10,'2015-04-29',12000.00),(9,3,9,'2016-06-05',245000.00);
/*!40000 ALTER TABLE `appointment_details` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `doctor`
--

DROP TABLE IF EXISTS `doctor`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `doctor` (
  `doctor_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `specialization` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `availability_from` time DEFAULT NULL,
  `availability_to` time DEFAULT NULL,
  `room_no` varchar(10) DEFAULT NULL,
  PRIMARY KEY (`doctor_id`)
) ENGINE=InnoDB AUTO_INCREMENT=41 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `doctor`
--

LOCK TABLES `doctor` WRITE;
/*!40000 ALTER TABLE `doctor` DISABLE KEYS */;
INSERT INTO `doctor` VALUES (1,'Dr. Sharma','Cardiology','sharma@gmail.com','09:00:00','13:00:00','101'),(2,'Dr. Mehta','Neurology','mehta@gmail.com','10:00:00','14:00:00','102'),(3,'Dr. Khan','Orthopedic','khan@gmail.com','11:00:00','15:00:00','103'),(4,'Dr. Patel','ENT','patel@gmail.com','09:30:00','12:30:00','104'),(5,'Dr. Gupta','Dermatology','gupta@gmail.com','12:00:00','16:00:00','105'),(6,'Dr. Singh','General','singh@gmail.com','08:00:00','12:00:00','106'),(7,'Dr. Roy','Pediatrics','roy@gmail.com','10:00:00','14:00:00','107'),(8,'Dr. Das','Cardiology','das@gmail.com','13:00:00','17:00:00','108'),(9,'Dr. Verma','Neurology','verma@gmail.com','09:00:00','13:00:00','109'),(10,'Dr. Bose','Orthopedic','bose@gmail.com','11:00:00','15:00:00','110'),(11,'Dr. Sen','ENT','sen@gmail.com','10:00:00','14:00:00','111'),(12,'Dr. Ali','Dermatology','ali@gmail.com','09:00:00','13:00:00','112'),(13,'Dr. Nair','Cardiology','nair@gmail.com','12:00:00','16:00:00','113'),(14,'Dr. Iyer','Neurology','iyer@gmail.com','10:00:00','14:00:00','114'),(15,'Dr. Jain','Orthopedic','jain@gmail.com','09:30:00','13:30:00','115'),(16,'Dr. Kapoor','ENT','kapoor@gmail.com','11:00:00','15:00:00','116'),(17,'Dr. Reddy','Dermatology','reddy@gmail.com','12:00:00','16:00:00','117'),(18,'Dr. Malik','General','malik@gmail.com','08:00:00','12:00:00','118'),(19,'Dr. Yadav','Pediatrics','yadav@gmail.com','10:00:00','14:00:00','119'),(20,'Dr. Kumar','Cardiology','kumar@gmail.com','09:00:00','13:00:00','120'),(21,'Dr. Saha','Neurology','saha@gmail.com','11:00:00','15:00:00','121'),(22,'Dr. Paul','ENT','paul@gmail.com','09:30:00','13:30:00','122'),(23,'Dr. Thomas','Dermatology','thomas@gmail.com','12:00:00','16:00:00','123'),(24,'Dr. Rao','Orthopedic','rao@gmail.com','10:00:00','14:00:00','124'),(25,'Dr. Das2','General','das2@gmail.com','08:00:00','12:00:00','125'),(26,'Dr. Arjun Mehta','Cardiologist','arjun@hospital.com','09:00:00','17:00:00','A-101'),(27,'Dr. Priya Sharma','Dermatologist','priya@hospital.com','10:00:00','16:00:00','B-202'),(28,'Dr. Rahul Verma','Neurologist','rahul@hospital.com','08:00:00','14:00:00','C-303'),(29,'Dr. Sneha Patel','Orthopedic','sneha@hospital.com','11:00:00','18:00:00','D-404'),(30,'Dr. Vikram Singh','General Physician','vikram@hospital.com','07:00:00','15:00:00','E-505'),(31,'Dr. Smita Kulkarni','Ophthalmology','smita.k@hospital.com','12:00:00','16:00:00','131'),(32,'Dr. Gaurav Dubey','Rheumatology','gaurav.d@hospital.com','08:00:00','12:00:00','132'),(33,'Dr. Divya Menon','Psychiatry','divya.m@hospital.com','10:00:00','14:00:00','133'),(34,'Dr. Ashish Trivedi','General Surgery','ashish.t@hospital.com','11:00:00','15:00:00','134'),(35,'Dr. Bina Chawla','Pathology','bina.c@hospital.com','09:00:00','13:00:00','135'),(36,'Dr. Suresh Ranganathan','Cardiology','suresh.r@hospital.com','12:00:00','16:00:00','136'),(37,'Dr. Payal Sengupta','Dermatology','payal.s@hospital.com','10:00:00','14:00:00','137'),(38,'Dr. Mohit Chauhan','Orthopedic','mohit.c@hospital.com','08:30:00','12:30:00','138'),(39,'Dr. Kiran Deshpande','Gynecology','kiran.d@hospital.com','13:00:00','17:00:00','139'),(40,'Dr. Chetan Bhagat','Neurology','chetan.b@hospital.com','09:00:00','13:00:00','140');
/*!40000 ALTER TABLE `doctor` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `patient`
--

DROP TABLE IF EXISTS `patient`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `patient` (
  `patient_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `gender` varchar(10) DEFAULT NULL,
  `age` int DEFAULT NULL,
  `disease` varchar(100) DEFAULT NULL,
  `join_date` date DEFAULT NULL,
  `blood_group` varchar(5) DEFAULT NULL,
  PRIMARY KEY (`patient_id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `patient`
--

LOCK TABLES `patient` WRITE;
/*!40000 ALTER TABLE `patient` DISABLE KEYS */;
INSERT INTO `patient` VALUES (1,'ryan','Male',10,'leg','2026-04-17','o-'),(2,'jos','Male',26,'stomach','2026-04-17','b+'),(3,'sudharshan','Male',27,'wrist injuiry','2026-04-17','ab+'),(4,'dinesh','Male',20,'stomach','2026-04-17','o+');
/*!40000 ALTER TABLE `patient` ENABLE KEYS */;
UNLOCK TABLES;

/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-05 21:53:04
