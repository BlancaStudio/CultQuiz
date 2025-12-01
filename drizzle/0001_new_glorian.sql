CREATE TABLE `consents` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sessionId` varchar(64) NOT NULL,
	`privacyAccepted` int NOT NULL DEFAULT 0,
	`termsAccepted` int NOT NULL DEFAULT 0,
	`dataRetention` varchar(50) NOT NULL DEFAULT 'temporary',
	`ipAddress` varchar(45),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `consents_id` PRIMARY KEY(`id`),
	CONSTRAINT `consents_sessionId_unique` UNIQUE(`sessionId`)
);
--> statement-breakpoint
CREATE TABLE `languagePreferences` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sessionId` varchar(64) NOT NULL,
	`language` varchar(10) NOT NULL DEFAULT 'es',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `languagePreferences_id` PRIMARY KEY(`id`),
	CONSTRAINT `languagePreferences_sessionId_unique` UNIQUE(`sessionId`)
);
--> statement-breakpoint
CREATE TABLE `responses` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sessionId` varchar(64) NOT NULL,
	`userEmail` varchar(320),
	`consentGiven` int NOT NULL DEFAULT 0,
	`responseData` text NOT NULL,
	`personalityResults` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `responses_id` PRIMARY KEY(`id`),
	CONSTRAINT `responses_sessionId_unique` UNIQUE(`sessionId`)
);
