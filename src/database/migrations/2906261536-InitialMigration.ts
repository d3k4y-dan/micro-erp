import {
    MigrationInterface,
    QueryRunner,
    Table,
    TableForeignKey,
    TableIndex,
    TableUnique,
} from 'typeorm';

export class InitialMigration1720000000000
    implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {

        await queryRunner.query(`
  CREATE EXTENSION IF NOT EXISTS "pgcrypto";
`);
        // ------------------------------------------------------------------
        // Order Status Enum
        // ------------------------------------------------------------------

        await queryRunner.query(`
      CREATE TYPE "order_status_enum" AS ENUM (
        'PENDING',
        'CONFIRMED',
        'PROCESSING',
        'DELIVERED',
        'CANCELLED'
      )
    `);

        // ------------------------------------------------------------------
        // USERS
        // ------------------------------------------------------------------

        await queryRunner.createTable(
            new Table({
                name: 'users',

                columns: [
                    {
                        name: 'id',
                        type: 'uuid',
                        isPrimary: true,
                        generationStrategy: 'uuid',
                        default: 'gen_random_uuid()',
                    },

                    {
                        name: 'email',
                        type: 'varchar',
                        length: '255',
                        isUnique: true,
                    },

                    {
                        name: 'password_hash',
                        type: 'varchar',
                        length: '255',
                    },

                    {
                        name: 'business_name',
                        type: 'varchar',
                        length: '255',
                    },

                    {
                        name: 'created_at',
                        type: 'timestamp',
                        default: 'CURRENT_TIMESTAMP',
                    },

                    {
                        name: 'updated_at',
                        type: 'timestamp',
                        default: 'CURRENT_TIMESTAMP',
                    },
                ],
            }),
        );

        // ------------------------------------------------------------------
        // PRODUCTS
        // ------------------------------------------------------------------

        await queryRunner.createTable(
            new Table({
                name: 'products',

                columns: [
                    {
                        name: 'id',
                        type: 'uuid',
                        isPrimary: true,
                        generationStrategy: 'uuid',
                        default: 'gen_random_uuid()',
                    },

                    {
                        name: 'name',
                        type: 'varchar',
                        length: '150',
                    },

                    {
                        name: 'sku',
                        type: 'varchar',
                        length: '100',
                    },

                    {
                        name: 'description',
                        type: 'text',
                        isNullable: true,
                    },

                    {
                        name: 'current_stock',
                        type: 'integer',
                        default: 0,
                    },

                    {
                        name: 'unit_price',
                        type: 'numeric',
                        precision: 12,
                        scale: 2,
                    },

                    {
                        name: 'user_id',
                        type: 'uuid',
                    },

                    {
                        name: 'created_at',
                        type: 'timestamp',
                        default: 'CURRENT_TIMESTAMP',
                    },

                    {
                        name: 'updated_at',
                        type: 'timestamp',
                        default: 'CURRENT_TIMESTAMP',
                    },
                ],
            }),
        );

        // ------------------------------------------------------------------
        // ORDERS
        // ------------------------------------------------------------------

        await queryRunner.createTable(
            new Table({
                name: 'orders',

                columns: [
                    {
                        name: 'id',
                        type: 'uuid',
                        isPrimary: true,
                        generationStrategy: 'uuid',
                        default: 'gen_random_uuid()',
                    },

                    {
                        name: 'customer_name',
                        type: 'varchar',
                        length: '150',
                    },

                    {
                        name: 'customer_phone',
                        type: 'varchar',
                        length: '30',
                    },

                    {
                        name: 'status',
                        type: 'order_status_enum',
                        default: `'PENDING'`,
                    },

                    {
                        name: 'total_amount',
                        type: 'numeric',
                        precision: 12,
                        scale: 2,
                    },

                    {
                        name: 'user_id',
                        type: 'uuid',
                    },

                    {
                        name: 'created_at',
                        type: 'timestamp',
                        default: 'CURRENT_TIMESTAMP',
                    },

                    {
                        name: 'updated_at',
                        type: 'timestamp',
                        default: 'CURRENT_TIMESTAMP',
                    },
                ],
            }),
        );

        // ------------------------------------------------------------------
        // ORDER ITEMS
        // ------------------------------------------------------------------

        await queryRunner.createTable(
            new Table({
                name: 'order_items',

                columns: [
                    {
                        name: 'id',
                        type: 'uuid',
                        isPrimary: true,
                        generationStrategy: 'uuid',
                        default: 'gen_random_uuid()',
                    },

                    {
                        name: 'order_id',
                        type: 'uuid',
                    },

                    {
                        name: 'product_id',
                        type: 'uuid',
                    },

                    {
                        name: 'quantity',
                        type: 'integer',
                    },

                    {
                        name: 'unit_price_at_purchase',
                        type: 'numeric',
                        precision: 12,
                        scale: 2,
                    },

                    {
                        name: 'created_at',
                        type: 'timestamp',
                        default: 'CURRENT_TIMESTAMP',
                    },

                    {
                        name: 'updated_at',
                        type: 'timestamp',
                        default: 'CURRENT_TIMESTAMP',
                    },
                ],
            }),
        );

        // ------------------------------------------------------------------
        // INDEXES
        // ------------------------------------------------------------------

        await queryRunner.createIndex(
            'products',
            new TableIndex({
                name: 'IDX_PRODUCT_SKU',
                columnNames: ['sku'],
            }),
        );

        await queryRunner.createIndex(
            'orders',
            new TableIndex({
                name: 'IDX_ORDER_STATUS',
                columnNames: ['status'],
            }),
        );

        await queryRunner.createIndex(
            'orders',
            new TableIndex({
                name: 'IDX_ORDER_USER',
                columnNames: ['user_id'],
            }),
        );

        await queryRunner.createIndex(
            'orders',
            new TableIndex({
                name: 'IDX_ORDER_CREATED_AT',
                columnNames: ['created_at'],
            }),
        );

        await queryRunner.createIndex(
            'order_items',
            new TableIndex({
                name: 'IDX_ORDER_ITEM_ORDER',
                columnNames: ['order_id'],
            }),
        );

        await queryRunner.createIndex(
            'order_items',
            new TableIndex({
                name: 'IDX_ORDER_ITEM_PRODUCT',
                columnNames: ['product_id'],
            }),
        );

        // ------------------------------------------------------------------
        // UNIQUE CONSTRAINT
        // ------------------------------------------------------------------

        await queryRunner.createUniqueConstraint(
            'products',
            new TableUnique({
                name: 'UQ_USER_SKU',
                columnNames: ['user_id', 'sku'],
            }),
        );

        // ------------------------------------------------------------------
        // FOREIGN KEYS
        // ------------------------------------------------------------------

        await queryRunner.createForeignKey(
            'products',
            new TableForeignKey({
                columnNames: ['user_id'],
                referencedTableName: 'users',
                referencedColumnNames: ['id'],
                onDelete: 'CASCADE',
            }),
        );

        await queryRunner.createForeignKey(
            'orders',
            new TableForeignKey({
                columnNames: ['user_id'],
                referencedTableName: 'users',
                referencedColumnNames: ['id'],
                onDelete: 'CASCADE',
            }),
        );

        await queryRunner.createForeignKey(
            'order_items',
            new TableForeignKey({
                columnNames: ['order_id'],
                referencedTableName: 'orders',
                referencedColumnNames: ['id'],
                onDelete: 'CASCADE',
            }),
        );

        await queryRunner.createForeignKey(
            'order_items',
            new TableForeignKey({
                columnNames: ['product_id'],
                referencedTableName: 'products',
                referencedColumnNames: ['id'],
                onDelete: 'RESTRICT',
            }),
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('order_items', true);
        await queryRunner.dropTable('orders', true);
        await queryRunner.dropTable('products', true);
        await queryRunner.dropTable('users', true);

        await queryRunner.query(`
      DROP TYPE IF EXISTS "order_status_enum"
    `);
    }
}