import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreatePostsTable20250804110000 implements MigrationInterface {
  name = 'CreatePostsTable20250804110000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "transaction_two"."posts" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "title" VARCHAR NOT NULL,
        "content" TEXT NOT NULL,
        "author_id" uuid NOT NULL,
        "created_at" TIMESTAMP WITHOUT TIME ZONE DEFAULT now(),
        CONSTRAINT "PK_posts_id" PRIMARY KEY ("id")
      );
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TABLE "transaction_two"."posts";
    `);
  }
}
