-- CreateTable
CREATE TABLE `gatherings` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `host_user_id` BIGINT NOT NULL,
    `title` VARCHAR(100) NOT NULL,
    `description` TEXT NULL,
    `meeting_at` DATETIME(0) NOT NULL,
    `max_members` TINYINT NOT NULL DEFAULT 2,
    `status` TINYINT NOT NULL DEFAULT 1,
    `place_id` VARCHAR(255) NULL,
    `place_name` VARCHAR(100) NULL,
    `place_address` VARCHAR(255) NULL,
    `place_lat` DOUBLE NULL,
    `place_lng` DOUBLE NULL,
    `place_photo_url` TEXT NULL,
    `created_at` DATETIME(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `updated_at` DATETIME(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    INDEX `gatherings_place_id_idx`(`place_id`),
    INDEX `gatherings_host_user_id_idx`(`host_user_id`),
    INDEX `gatherings_meeting_at_idx`(`meeting_at`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `gathering_members` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `gathering_id` BIGINT NOT NULL,
    `user_id` BIGINT NOT NULL,
    `role` TINYINT NOT NULL DEFAULT 2,
    `status` TINYINT NOT NULL DEFAULT 1,
    `created_at` DATETIME(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `updated_at` DATETIME(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),

    UNIQUE INDEX `gathering_members_gathering_id_user_id_key`(`gathering_id`, `user_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `gatherings` ADD CONSTRAINT `gatherings_host_user_id_fkey` FOREIGN KEY (`host_user_id`) REFERENCES `users`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `gathering_members` ADD CONSTRAINT `gathering_members_gathering_id_fkey` FOREIGN KEY (`gathering_id`) REFERENCES `gatherings`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `gathering_members` ADD CONSTRAINT `gathering_members_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
