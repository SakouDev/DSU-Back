import { Router } from 'express'

import { bookingItemHandler } from "../core/initialisation";

export const bookingItemController = Router();

/**
 * @swagger
 * tags:
 *      name: ItemService
 *      description: Manage items
 */

/**
 * @openapi
 * /api/bookingitems/check:
 *  post:
 *      tags: [ItemService]
 *      description: Check items in cart.
 *      consumes:
 *       - application/json
 *      parameters:
 *       - name: JSON
 *         in: body
 *         required: true
 *         type: object
 *         default: { "itemList": [{"id":"6447d1b1e516a23ca5921741", "condition": 4},{"id":"6447c63be516a23ca592147d", "condition": 3},{"id":"6447d189e516a23ca5921711", "condition": 2}] }
 *      responses:
 *        200:
 *          description: Check cart.
 */
bookingItemController.post('/check', bookingItemHandler.cartValidation)

/**
 * @openapi
 * /api/bookingitems/table:
 *   post:
 *      tags: [ItemService]
 *      description: Get list of items for the home table.
 *      consumes:
 *       - application/json
 *      parameters:
 *       - name: JSON
 *         in: body
 *         required: true
 *         type: object
 *         default: { "startDate" : "2023-05-06", "endDate": "2023-05-06" }
 *      responses:
 *        200:
 *          description: Get list of items for the home table.
 */
bookingItemController.post('/table', bookingItemHandler.getItemsTable)

/**
 * @openapi
 * /api/bookingitems/today:
 *   get:
 *      tags: [ItemService]
 *      description: Get today
 *      responses:
 *        200:
 *          description: Get today.
 */
bookingItemController.get('/today', bookingItemHandler.getToday)

/**
 * @openapi
 * /api/bookingitems/book:
 *  post:
 *      tags: [ItemService]
 *      description: Book items.
 *      consumes:
 *       - application/json
 *      parameters:
 *       - name: JSON
 *         in: body
 *         required: true
 *         type: object
 *         default: { "itemList": [{"id":"64088cd92920e8521bbfa2b7", "condition": 4},{"id":"64088cde2920e8521bbfa2b9", "condition": 3},{"id":"64088ce22920e8521bbfa2bb", "condition": 2}], "userId": "6411df2f767715b30b11db74","associationId": "64005a682b7a129e3c80c5fd", "plannedBorrowDate": "2023-03-08", "plannedReturnDate" : "2023-03-15" }
 *      responses:
 *        200:
 *          description: Book.
 */
bookingItemController.post('/book', bookingItemHandler.book)

/**
 * @openapi
 * /api/bookingitems/borrow:
 *  post:
 *      tags: [ItemService]
 *      description: Borrow items.
 *      consumes:
 *       - application/json
 *      parameters:
 *       - name: JSON
 *         in: body
 *         required: true
 *         type: object
 *         default: { "itemList": [{"id":"64088cd92920e8521bbfa2b7", "condition": 3},{"id":"64088cde2920e8521bbfa2b9", "condition": 3},{"id":"64088ce22920e8521bbfa2bb", "condition": 3}], "userId": "6411df2f767715b30b11db74","associationId": "64005a682b7a129e3c80c5fd" }
 *      responses:
 *        200:
 *          description: Borrow.
 */
bookingItemController.post('/borrow', bookingItemHandler.borrow)

/**
 * @openapi
 * /api/bookingitems/cancel:
 *  post:
 *      tags: [ItemService]
 *      description: Cancel item bookings.
 *      consumes:
 *       - application/json
 *      parameters:
 *       - name: JSON
 *         in: body
 *         required: true
 *         type: object
 *         default: { "itemList": [{"id":"6409e982cd73118c308b6234"},{"id":"6409e989cd73118c308b623d"},{"id":"6409e98ecd73118c308b6246"}], "userId": "6411df2f767715b30b11db74","associationId": "64005a682b7a129e3c80c5fd" }
 *      responses:
 *        200:
 *          description: Cancel.
 */
bookingItemController.post('/cancel', bookingItemHandler.cancel)

/**
 * @openapi
 * /api/bookingitems/historyCancel:
 *  post:
 *      tags: [ItemService]
 *      description: Cancel item booking.
 *      consumes:
 *       - application/json
 *      parameters:
 *       - name: JSON
 *         in: body
 *         required: true
 *         type: object
 *         default: { "historyId": "", "userId": "6411df2f767715b30b11db74","associationId": "64005a682b7a129e3c80c5fd" }
 *      responses:
 *        200:
 *          description: Targetted cancel.
 */
bookingItemController.post('/historyCancel', bookingItemHandler.targettedHistoryCancel)

/**
 * @openapi
 * /api/bookingitems/return:
 *  post:
 *      tags: [ItemService]
 *      description: Return items.
 *      consumes:
 *       - application/json
 *      parameters:
 *       - name: JSON
 *         in: body
 *         required: true
 *         type: object
 *         default: { "itemList": [{"id":"6409e982cd73118c308b6234", "condition": 3},{"id":"6409e989cd73118c308b623d", "condition": 3},{"id":"6409e98ecd73118c308b6246", "condition": 3}], "userId": "6411df2f767715b30b11db74","associationId": "64005a682b7a129e3c80c5fd" }
 *      responses:
 *        200:
 *          description: Return.
 */
bookingItemController.post('/return', bookingItemHandler.return)