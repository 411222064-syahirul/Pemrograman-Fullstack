-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Waktu pembuatan: 08 Nov 2025 pada 14.24
-- Versi server: 10.4.32-MariaDB
-- Versi PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";

START TRANSACTION;

SET time_zone = "+00:00";

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;

/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;

/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;

/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `book_manager`
--

-- --------------------------------------------------------

--
-- Struktur dari tabel `media`
--

CREATE TABLE `MEDIA` (
  `ID_MEDIA` INT(11) NOT NULL,
  `JUDUL` VARCHAR(255) NOT NULL,
  `TAHUN_RILIS` YEAR(4) DEFAULT NULL,
  `GENRE` VARCHAR(100) DEFAULT NULL
) ENGINE=INNODB DEFAULT CHARSET=UTF8MB4 COLLATE=UTF8MB4_GENERAL_CI;

--
-- Dumping data untuk tabel `media`
--

INSERT INTO `MEDIA` (
  `ID_MEDIA`,
  `JUDUL`,
  `TAHUN_RILIS`,
  `GENRE`
) VALUES (
  1,
  'The Matrix',
  '1999',
  'Sci-Fi'
),
(
  2,
  'Inception',
  '2010',
  'Action'
),
(
  3,
  'Interstellar',
  '2014',
  'Adventure'
),
(
  4,
  'Parasite',
  '2019',
  'Thriller'
),
(
  5,
  'Avengers: Endgame',
  '2019',
  'Superhero'
),
(
  6,
  'Spirited Away',
  '2001',
  'Animation'
),
(
  7,
  'Joker',
  '2019',
  'Drama'
),
(
  8,
  'The Godfather',
  '1972',
  'Crime'
),
(
  9,
  'Titanic',
  '1997',
  'Romance'
),
(
  10,
  'Oppenheimer',
  '2023',
  'Biography'
);

--
-- Indexes for dumped tables
--

--
-- Indeks untuk tabel `media`
--
ALTER TABLE `MEDIA`
  ADD PRIMARY KEY (
    `ID_MEDIA`
  );

--
-- AUTO_INCREMENT untuk tabel yang dibuang
--

--
-- AUTO_INCREMENT untuk tabel `media`
--
ALTER TABLE `MEDIA` MODIFY `ID_MEDIA` INT(
  11
) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;

/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;

/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;