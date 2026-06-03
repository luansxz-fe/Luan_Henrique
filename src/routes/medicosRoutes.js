const express = require('express')

const router = express.Router()

const controller = require('../controllers/medicosController')

/**
 * @swagger
 * tags:
 *   name: Medicos
 *   description: Gerenciamento de médicos
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Medico:
 *       type: object
 *       required:
 *         - nome
 *         - crm
 *         - valorConsulta
 *         - especialidadeId
 *       properties:
 *         id:
 *           type: integer
 *         nome:
 *           type: string
 *         crm:
 *           type: string
 *         telefone:
 *           type: string
 *         email:
 *           type: string
 *         valorConsulta:
 *           type: number
 *         especialidadeId:
 *           type: integer
 *         criadoEm:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /medicos:
 *   get:
 *     summary: Lista todos os médicos
 *     tags: [Medicos]
 *     responses:
 *       200:
 *         description: Lista de médicos
 */
router.get('/', controller.listar)

/**
 * @swagger
 * /medicos/{id}:
 *   get:
 *     summary: Busca médico por ID
 *     tags: [Medicos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Médico encontrado
 */
router.get('/:id', controller.buscarPorId)

/**
 * @swagger
 * /medicos:
 *   post:
 *     summary: Cria um médico
 *     tags: [Medicos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Medico'
 *     responses:
 *       201:
 *         description: Médico criado
 */
router.post('/', controller.criar)

/**
 * @swagger
 * /medicos/{id}:
 *   put:
 *     summary: Atualiza médico
 *     tags: [Medicos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Medico'
 *     responses:
 *       200:
 *         description: Médico atualizado
 */
router.put('/:id', controller.atualizar)

/**
 * @swagger
 * /medicos/{id}:
 *   delete:
 *     summary: Remove médico
 *     tags: [Medicos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Médico removido
 */
router.delete('/:id', controller.deletar)

module.exports = router