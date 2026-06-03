const express = require('express')

const router = express.Router()

const controller = require('../controllers/consultasController')

/**
 * @swagger
 * tags:
 *   name: Consultas
 *   description: Gerenciamento de consultas
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Consulta:
 *       type: object
 *       required:
 *         - dataConsulta
 *         - valor
 *         - pacienteId
 *         - medicoId
 *         - usuarioId
 *       properties:
 *         id:
 *           type: integer
 *         dataConsulta:
 *           type: string
 *           format: date-time
 *         observacao:
 *           type: string
 *         status:
 *           type: string
 *         valor:
 *           type: number
 *         pacienteId:
 *           type: integer
 *         medicoId:
 *           type: integer
 *         usuarioId:
 *           type: integer
 *         criadoEm:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /consultas:
 *   get:
 *     summary: Lista todas consultas
 *     tags: [Consultas]
 *     responses:
 *       200:
 *         description: Lista de consultas
 */
router.get('/', controller.listar)

/**
 * @swagger
 * /consultas/{id}:
 *   get:
 *     summary: Busca consulta por ID
 *     tags: [Consultas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 */
router.get('/:id', controller.buscarPorId)

/**
 * @swagger
 * /consultas:
 *   post:
 *     summary: Cria uma consulta
 *     tags: [Consultas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Consulta'
 *     responses:
 *       201:
 *         description: Consulta criada
 */
router.post('/', controller.criar)

/**
 * @swagger
 * /consultas/{id}:
 *   put:
 *     summary: Atualiza consulta
 *     tags: [Consultas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 */
router.put('/:id', controller.atualizar)

/**
 * @swagger
 * /consultas/{id}:
 *   delete:
 *     summary: Remove consulta
 *     tags: [Consultas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 */
router.delete('/:id', controller.deletar)

module.exports = router