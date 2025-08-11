import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialMigration1754867939670 implements MigrationInterface {
    name = 'InitialMigration1754867939670'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."product_apparel_enum" AS ENUM('shirt', 'pants', 'jacket', 'shoes')`);
        await queryRunner.query(`CREATE TABLE "product" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "deleted_at" TIMESTAMP, "name" character varying(60) NOT NULL, "price" numeric(2) NOT NULL, "description" text NOT NULL, "apparel" "public"."product_apparel_enum" NOT NULL, CONSTRAINT "PK_bebc9158e480b949565b4dc7a82" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "product"`);
        await queryRunner.query(`DROP TYPE "public"."product_apparel_enum"`);
    }

}
